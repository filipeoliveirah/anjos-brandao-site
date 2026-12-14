import { createHash } from 'node:crypto'
import { setTimeout as sleep } from 'node:timers/promises'

const SITE = 'https://www.anjosbrandao.eco.br'
const API = 'https://api.resend.com'
// The only permitted production audience. Never infer it from the account's default.
const SEGMENT = '8e98ce1f-b822-47ff-afe3-dabceea14147'
const PREFIX = 'AB-Blog-'
const DAY = 86400000
const UNSUBSCRIBE = '{{{RESEND_UNSUBSCRIBE_URL}}}'
const ADDRESS = 'Av. Áurea Seixas, 646 · Dias d’Ávila, BA · 42850-000'
const FROM = 'Anjos Brandão Soluções Ambientais <contato@anjosbrandao.eco.br>'
const UUID = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

export function scheduled(env) {
  return env.GITHUB_EVENT_NAME === 'schedule' && env.GITHUB_RUN_ATTEMPT === '1' &&
    env.GITHUB_ACTIONS === 'true' && env.GITHUB_REF === 'refs/heads/main' &&
    env.GITHUB_REPOSITORY === 'filipeoliveirah/anjos-brandao-site'
}

function timestamp(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{3})?Z$/.test(value) ||
      !Number.isFinite(Date.parse(value)) || new Date(value).toISOString() !== value.replace(/(\d\d:\d\d:\d\d)Z$/, '$1.000Z')) {
    throw Error('Data inválida. Use UTC em formato ISO.')
  }
  return Date.parse(value)
}

function candidates(posts, start, now) {
  const ids = new Set(), slugs = new Set()
  return posts.map(({ id, slug, title, publishedAt }) => {
    if (typeof id !== 'string' || !/^[a-zA-Z0-9_-][a-zA-Z0-9._-]{0,150}$/.test(id) ||
        typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 240 ||
        ids.has(id) || slugs.has(slug)) throw Error('Identificador ou URL de artigo inválido.')
    ids.add(id)
    slugs.add(slug)
    return { id, slug, title, published: timestamp(publishedAt) }
  }).filter(p => !/^post-(?:[1-9]|[1-3]\d|4[0-8])$/.test(p.id) &&
      p.published > start && p.published > now - 28 * DAY && p.published <= now)
    .map(p => {
      if (typeof p.title !== 'string' || !p.title.trim() || p.title.length > 400 || /[{}\u0000-\u001f]/.test(p.title)) {
        throw Error('Título inválido para o boletim.')
      }
      return { ...p, key: createHash('sha256').update(p.id).digest('hex').slice(0, 16) }
    }).sort((a, b) => a.published - b.published || a.id.localeCompare(b.id))
}

// The broadcast name is an internal receipt. Article IDs survive title, slug
// and date edits. Read receipts from Resend instead of relying on a runner cache.
function compose(posts, issue) {
  const name = PREFIX + issue + '-' + posts.map(p => p.key).join('-')
  const articles = posts.map(p => ({
    title: p.title.trim(),
    url: SITE + '/blog/' + p.slug + '?utm_source=boletim&utm_medium=email&utm_campaign=ambiental_' +
      issue.replaceAll('-', '') + '&utm_content=' + p.key,
  }))
  const date = issue.split('-').reverse().join('/')
  const subject = 'Novidades ambientais na Bahia · ' + date
  const intro = articles.length === 1 ? 'Confira o novo artigo da Anjos Brandão.' : 'Confira os novos artigos da Anjos Brandão.'
  const contact = 'Tem uma dúvida sobre a sua empresa? Responda a este e-mail com a atividade, o município e o prazo que precisa cumprir.'
  const why = 'Você recebe este boletim porque confirmou a inscrição no blog da Anjos Brandão.'
  const text = [subject, intro, ...articles.map(a => a.title + '\n' + a.url), contact, why,
    'Cancelar inscrição: ' + UNSUBSCRIBE, 'Anjos Brandão Soluções Ambientais · ' + ADDRESS].join('\n\n')
  const html = '<!doctype html><html lang="pt-BR"><body style="margin:0;background:#f5f4ed">' +
    '<table role="presentation" width="100%"><tr><td align="center" style="padding:20px 10px">' +
    '<div style="text-align:left;max-width:560px;background:white;padding:24px;font:16px/1.6 Arial,sans-serif;color:#173426">' +
    '<strong>ANJOS BRANDÃO</strong><br>Boletim ambiental · ' + date +
    '<h1 style="font-size:24px">Novidades ambientais na Bahia</h1><p>' + intro + '</p>' +
    articles.map(a => '<p style="border-top:1px solid #ddd;padding-top:14px"><a style="color:#17573f;font-weight:bold" href="' +
      escape(a.url) + '">' + escape(a.title) + '</a></p>').join('') +
    '<p style="padding:16px;background:#eff6ef">' + contact + '</p><p style="font-size:14px">' + why + '</p>' +
    '<p><a href="' + UNSUBSCRIBE + '" style="color:#17573f">Cancelar inscrição</a></p>' +
    '<p style="font-size:13px">Anjos Brandão Soluções Ambientais<br>' + ADDRESS + '</p></div></td></tr></table></body></html>'
  return { name, segment_id: SEGMENT, from: FROM, reply_to: 'contato@anjosbrandao.eco.br', subject, html, text, send: false }
}

async function read(fetchImpl, url, options = {}) {
  const response = await fetchImpl(url, { ...options, signal: AbortSignal.timeout(12000), redirect: 'error' })
  if (!response.ok) throw Error('Falha HTTP ' + response.status)
  return response.json()
}

async function* pages(api, path) {
  const visited = new Set()
  let cursor = ''
  do {
    const page = await api(path + '?limit=100' + (cursor ? '&after=' + cursor : ''))
    if (!Array.isArray(page?.data) || typeof page.has_more !== 'boolean') throw Error('Paginação inválida.')
    yield* page.data
    if (!page.has_more) return
    cursor = page.data.at(-1)?.id
    if (!UUID.test(cursor) || visited.has(cursor)) throw Error('Cursor inválido.')
    visited.add(cursor)
  } while (true)
}

function correctSegment(item) {
  return (item.segment_id ?? item.audience_id) === SEGMENT && (!item.audience_id || item.audience_id === SEGMENT)
}

async function history(api, issue, draftId) {
  const keys = new Set()
  const weeks = new Set()
  let found = false
  for await (const item of pages(api, '/broadcasts')) {
    if (!item.name?.startsWith(PREFIX)) continue
    const match = /^AB-Blog-(\d{4}-\d\d-\d\d)((?:-[a-f0-9]{16}){1,10})$/.exec(item.name)
    if (!match || !correctSegment(item) || weeks.has(match[1])) throw Error('Histórico inconsistente.')
    const [, week, suffix] = match
    weeks.add(week)
    if (draftId && item.id === draftId && week === issue && item.status === 'draft') {
      found = true
      continue
    }
    if (item.status !== 'sent' || week > issue || (draftId && week === issue)) throw Error('Edição pendente. Revisar no Resend.')
    for (const key of suffix.slice(1).split('-')) keys.add(key)
  }
  if (draftId && !found) throw Error('Rascunho ausente no histórico.')
  return { keys, issued: weeks.has(issue) }
}

export async function runDigest({ now = Date.now(), startAt, apiKey, send = false, fetchImpl = fetch, delay = 160 } = {}) {
  if (!startAt || timestamp(startAt) >= now) return { status: 'aguardando ativação' }
  if (!apiKey) throw Error('Chave do boletim ausente.')
  const manifest = await read(fetchImpl, SITE + '/boletim.json', { cache: 'no-store' })
  if (manifest?.version !== 1 || !Array.isArray(manifest.posts) || typeof manifest.enabled !== 'boolean') throw Error('Manifesto inválido.')
  if (!manifest.enabled) return { status: 'site desabilitado' }
  const posts = candidates(manifest.posts, timestamp(startAt), now)
  // Tuesday of this cycle, using the local date in Bahia (UTC−3).
  const local = new Date(now - 3 * 3600000)
  local.setUTCDate(local.getUTCDate() - (local.getUTCDay() + 5) % 7)
  const issue = local.toISOString().slice(0, 10)
  const api = async (path, payload) => {
    if (payload && !send) throw Error('Simulação não pode gravar.')
    if (delay) await sleep(delay)
    return read(fetchImpl, API + path, {
      method: payload ? 'POST' : 'GET',
      headers: { Authorization: 'Bearer ' + apiKey, ...(payload && { 'Content-Type': 'application/json' }) },
      body: payload ? JSON.stringify(payload) : undefined,
    })
  }
  // Also check access in a dry run with no posts or subscribers.
  if (!posts.length && send) return { status: 'sem novidades' }
  const previous = await history(api, issue)
  if (previous.issued) return { status: 'edição já enviada' }
  const fresh = posts.filter(p => !previous.keys.has(p.key)).slice(0, 10)
  if (!fresh.length && send) return { status: 'sem novidades' }
  let active = false
  for await (const contact of pages(api, '/segments/' + SEGMENT + '/contacts')) {
    if (contact.unsubscribed === false) { active = true; break }
  }
  if (!send) return { status: 'simulação', artigos: fresh.length, haAssinantes: active }
  if (!active) return { status: 'sem assinantes ativos' }

  const edition = compose(fresh, issue)
  const created = await api('/broadcasts', edition)
  if (!UUID.test(created?.id)) throw Error('Rascunho não confirmado.')
  const path = '/broadcasts/' + created.id
  const draft = await api(path)
  const replies = Array.isArray(draft?.reply_to) ? draft.reply_to : [draft?.reply_to]
  if (draft?.id !== created.id || !correctSegment(draft) || draft.status !== 'draft' || draft.scheduled_at ||
      replies.length !== 1 || replies[0] !== edition.reply_to ||
      draft.name !== edition.name || draft.subject !== edition.subject || draft.from !== edition.from ||
      draft.html !== edition.html || draft.text !== edition.text || !draft.html.includes('href="' + UNSUBSCRIBE + '"') ||
      !draft.text.includes(UNSUBSCRIBE)) throw Error('Edição divergente. Revisar no Resend.')
  // Recheck after creation, never reuse or automatically retry a draft.
  const checked = await history(api, issue, created.id)
  if (fresh.some(p => checked.keys.has(p.key))) throw Error('Edição simultânea.')
  const sent = await api(path + '/send', {})
  if (sent?.id !== created.id) throw Error('Envio sem confirmação. Revisar no Resend.')
  return { status: 'envio aceito pelo Resend', artigos: fresh.length }
}

if (import.meta.main) {
  try {
    const result = await runDigest({
      startAt: process.env.NEWSLETTER_START_AT?.trim(),
      apiKey: process.env.NEWSLETTER_RESEND_API_KEY?.trim(),
      send: scheduled(process.env),
    })
    console.log(result)
  } catch {
    // Never log provider data, secrets, addresses or response bodies.
    console.error('Boletim interrompido. Verifique a configuração, o site e o histórico no Resend antes de qualquer ação.')
    process.exitCode = 1
  }
}
