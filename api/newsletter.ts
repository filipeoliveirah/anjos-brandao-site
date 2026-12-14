import { createCipheriv, createDecipheriv, createHmac, randomBytes } from 'node:crypto'

const SITE = 'https://www.anjosbrandao.eco.br'
const PRODUCTION_SEGMENT = '8e98ce1f-b822-47ff-afe3-dabceea14147'
const CONFIRM_PATH = '/confirmar-inscricao#confirmar-newsletter='
const TTL = 24 * 60 * 60 * 1000
const RESEND_WINDOW = 30 * 60 * 1000
const UUID = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i

// Best-effort, bounded per-instance limits. Also rate-limit this path at the edge.
// No cleartext email, token or IP is stored in this map.
let windowId = -1
const attempts = new Map<string, number>()
function allow(secret: string, ip: string, confirm: boolean) {
  const current = Math.floor(Date.now() / 600_000)
  if (current !== windowId) {
    attempts.clear()
    windowId = current
  }
  const scope = confirm ? 'confirm' : 'request'
  const key = scope + ':' + createHmac('sha256', secret).update('ip:' + ip).digest('hex')
  const all = attempts.get(scope) || 0
  const count = attempts.get(key) || 0
  if (all >= (confirm ? 300 : 60) || count >= (confirm ? 30 : 6)) return false
  attempts.set(scope, all + 1)
  attempts.set(key, count + 1)
  return true
}

function validEmail(value: unknown): value is string {
  if (typeof value !== 'string' || value.length > 254 || value.includes('..')) return false
  return /^[a-z0-9!#$%&'*+/=?^_`{|}~-][a-z0-9.!#$%&'*+/=?^_`{|}~-]{0,63}(?<!\.)@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(value)
}

function issueToken(email: string, key: Buffer) {
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', key, iv)
  const body = cipher.update(JSON.stringify({ email, expires: Date.now() + TTL }), 'utf8')
  return Buffer.concat([iv, body, cipher.final(), cipher.getAuthTag()]).toString('base64url')
}

function readToken(token: unknown, key: Buffer): { email: string, expires: number } | null {
  if (typeof token !== 'string' || !/^[A-Za-z0-9_-]{60,512}$/.test(token)) return null
  try {
    const bytes = Buffer.from(token, 'base64url')
    if (bytes.toString('base64url') !== token) return null
    const decipher = createDecipheriv('aes-256-gcm', key, bytes.subarray(0, 12))
    decipher.setAuthTag(bytes.subarray(-16))
    const data = JSON.parse(Buffer.concat([decipher.update(bytes.subarray(12, -16)), decipher.final()]).toString('utf8'))
    return validEmail(data.email) && Number.isSafeInteger(data.expires) ? data : null
  } catch {
    return null
  }
}

async function resend(apiKey: string, path: string, payload?: object, idempotencyKey?: string) {
  const response = await fetch('https://api.resend.com' + path, {
    method: payload ? 'POST' : 'GET',
    headers: {
      Authorization: 'Bearer ' + apiKey,
      ...(payload && { 'Content-Type': 'application/json' }),
      ...(idempotencyKey && { 'Idempotency-Key': idempotencyKey }),
    },
    body: payload ? JSON.stringify(payload) : undefined,
    signal: AbortSignal.timeout(5000),
    redirect: 'error',
  })
  return { status: response.status, ok: response.ok, data: await response.json() }
}

// Only this second, user-initiated POST can change subscription records.
// Never PATCH a contact's global unsubscribe preference.
async function subscribe(apiKey: string, email: string, segment: string) {
  const lookup = await resend(apiKey, '/contacts/' + encodeURIComponent(email))
  if (lookup.status === 404) {
    const created = await resend(apiKey, '/contacts', { email, segments: [{ id: segment }] })
    return created.ok && created.data?.id ? 200 : 503
  }
  if (!lookup.ok || !UUID.test(lookup.data?.id) || lookup.data.email?.toLowerCase() !== email) return 503
  if (lookup.data.unsubscribed === true) return 409
  if (lookup.data.unsubscribed !== false) return 503
  const path = '/contacts/' + lookup.data.id + '/segments'
  const memberships = await resend(apiKey, path + '?limit=100')
  if (!memberships.ok || !Array.isArray(memberships.data?.data)) return 503
  if (memberships.data.data.some((entry: { id: string }) => entry.id === segment)) return 200
  const added = await resend(apiKey, path + '/' + segment, {})
  return added.ok && added.data?.id === segment ? 200 : 503
}

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store')
  const reply = (status: number) => res.status(status).json({ success: status === 200 || status === 202 })
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return reply(405)
  }

  const origin = req.headers?.origin
  const preview = process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL
  if (origin !== SITE && origin !== 'https://anjosbrandao.eco.br' && !(preview && origin === 'https://' + preview)) return reply(403)
  if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] || '')) return reply(415)
  const body = req.body
  if (!body || typeof body !== 'object' || Array.isArray(body)) return reply(400)
  if (Number(req.headers['content-length']) > 2048 || JSON.stringify(body).length > 2048) return reply(413)
  const confirming = Object.hasOwn(body, 'token')
  if (!confirming && body.website) return reply(202)

  const apiKey = process.env.NEWSLETTER_RESEND_API_KEY?.trim() || process.env.RESEND_API_KEY?.trim()
  const secret = process.env.NEWSLETTER_SECRET?.trim()
  const segment = process.env.NEWSLETTER_SEGMENT_ID?.trim()
  if (process.env.VITE_NEWSLETTER_ENABLED !== 'true' || !apiKey || !secret || secret.length < 32 || !segment || !UUID.test(segment)) return reply(503)
  // Fail closed if the preview and live lists are accidentally swapped.
  if ((process.env.VERCEL_ENV === 'production') !== (segment === PRODUCTION_SEGMENT)) return reply(503)
  const ip = req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown'
  if (!allow(secret, String(ip), confirming)) {
    res.setHeader('Retry-After', '600')
    return reply(429)
  }
  const key = createHmac('sha256', secret).update('newsletter-v1:' + segment).digest()
  try {
    if (confirming) {
      const data = readToken(body.token, key)
      if (!data) return reply(400)
      if (data.expires <= Date.now()) return reply(410)
      return reply(await subscribe(apiKey, data.email, segment))
    }

    if (body.consent !== true || typeof body.email !== 'string') return reply(400)
    const email = body.email.trim().toLowerCase()
    if (!validEmail(email)) return reply(400)
    const link = (preview ? 'https://' + preview : SITE) + CONFIRM_PATH + issueToken(email, key)
    const bucket = Math.floor(Date.now() / RESEND_WINDOW)
    const idempotencyKey = createHmac('sha256', secret).update('request:' + segment + ':' + bucket + ':' + email).digest('hex')
    const sent = await resend(apiKey, '/emails', {
      from: 'Anjos Brandão Soluções Ambientais <contato@anjosbrandao.eco.br>',
      to: [email],
      subject: 'Confirme sua inscrição nas novidades da Anjos Brandão',
      text: 'Para receber o resumo semanal quando houver novidades do blog ambiental, abra o link e confirme sua inscrição em até 24 horas.\n\n' + link +
        '\n\nVocê poderá cancelar a inscrição em cada edição. Se não fez este pedido, ignore esta mensagem.',
      html: '<p>Para receber o resumo semanal quando houver novidades do blog ambiental da Anjos Brandão, abra o link e confirme sua inscrição em até 24 horas.</p>' +
        '<p><a href="' + link + '">Revisar e confirmar inscrição</a></p>' +
        '<p>Você poderá cancelar a inscrição em cada edição. Se não fez este pedido, ignore esta mensagem.</p>',
    }, idempotencyKey)
    // Each encrypted token has a fresh IV. Resend rejects a second payload for the
    // same recipient/window key, including across separate serverless instances.
    if (sent.status === 409 && sent.data?.name === 'invalid_idempotent_request') return reply(202)
    return reply(sent.ok && sent.data?.id ? 202 : 503)
  } catch {
    // Do not expose provider responses or identifiers in logs or the response.
    return reply(503)
  }
}
