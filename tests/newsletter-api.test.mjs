import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../api/newsletter.ts'

const origin = 'https://www.anjosbrandao.eco.br'
const segment = '8e98ce1f-b822-47ff-afe3-dabceea14147'
const contact = '8717f92a-55dd-4db6-9308-122033eb6368'
const email = 'leitor+blog@example.com'
const signup = { email, consent: true, website: '' }
const lookupPath = '/contacts/' + encodeURIComponent(email)
const membershipsPath = '/contacts/' + contact + '/segments'
const response = (status, body) => new Response(JSON.stringify(body), { status })
let sequence = 0

function fixture(t) {
  const config = {
    RESEND_API_KEY: 'stub-never-sent',
    NEWSLETTER_RESEND_API_KEY: '',
    VITE_NEWSLETTER_ENABLED: 'true',
    NEWSLETTER_SECRET: 'only-for-tests-key-32-characters-long',
    NEWSLETTER_SEGMENT_ID: segment,
    VERCEL_ENV: 'production',
    VERCEL_URL: 'preview.example.com',
  }
  const previous = {}
  for (const name in config) {
    previous[name] = process.env[name]
    process.env[name] = config[name]
  }
  t.after(() => {
    for (const [name, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[name]
      else process.env[name] = value
    }
  })
  const ip = '192.0.2.' + (++sequence)
  const calls = []
  const api = { respond: () => response(200, { id: 'email-id' }) }
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    const u = new URL(url)
    const call = {
      host: u.origin, path: u.pathname, method: options.method,
      payload: options.body ? JSON.parse(options.body) : undefined,
      idempotency: options.headers['Idempotency-Key'],
    }
    calls.push(call)
    return api.respond(call)
  })
  async function invoke(body, headers = {}, method = 'POST') {
    const result = { headers: {} }
    const res = {
      setHeader(name, value) { result.headers[name] = value },
      status(value) { result.status = value; return this },
      json(value) { result.body = value; return this },
    }
    await handler({ method, body, headers: { origin, 'content-type': 'application/json', 'x-real-ip': ip, ...headers } }, res)
    return result
  }
  async function request() {
    const result = await invoke(signup)
    assert.equal(result.status, 202)
    return calls.at(-1).payload.text.match(/#confirmar-newsletter=([A-Za-z0-9_-]+)/)[1]
  }
  return { api, calls, invoke, request }
}

test('only same-site JSON POSTs may request confirmation, and consent is required', async t => {
  const { invoke, calls } = fixture(t)
  assert.equal((await invoke(signup, {}, 'GET')).status, 405)
  assert.equal((await invoke(signup, { origin: 'https://www.anjosbrandao.eco.br.fake.net' })).status, 403)
  assert.equal((await invoke(signup, { origin: 'https://preview.example.com' })).status, 403)
  assert.equal((await invoke(signup, { 'content-type': 'text/plain' })).status, 415)
  assert.equal((await invoke({ ...signup, website: 'bot' })).status, 202)
  assert.equal((await invoke({ ...signup, consent: 'true' })).status, 400)
  for (const invalid of ['x@', 'me..x@example.com', 'x@a.com\r\nCc: other@example.com', 'x@-wrong.com', 'a@example.com,b@example.com']) {
    assert.equal((await invoke({ ...signup, email: invalid }, { 'x-real-ip': '198.51.100.1' })).status, 400)
  }
  assert.equal((await invoke({ email: 'x'.repeat(2049) })).status, 413)
  assert.equal(calls.length, 0)
})

test('requests send only a confirmation email, never a lead or signup, including repeated requests', async t => {
  const { invoke, api, calls } = fixture(t)
  t.mock.method(Date, 'now', () => 1800000000000)
  const first = await invoke({ ...signup, email: ' LEITOR+Blog@Example.com ' })
  assert.equal(first.status, 202)
  assert.equal(first.headers['Cache-Control'], 'no-store')
  assert.deepEqual(first.body, { success: true })
  const call = calls[0]
  assert.equal(call.host, 'https://api.resend.com')
  assert.equal(call.path, '/emails')
  assert.equal(call.method, 'POST')
  assert.deepEqual(call.payload.to, [email])
  assert.match(call.idempotency, /^[0-9a-f]{64}$/)
  const link = call.payload.text.match(/https:\/\/\S+/)[0]
  assert.ok(link.startsWith(origin + '/confirmar-inscricao#confirmar-newsletter='))
  assert.ok(call.payload.html.includes(link))
  assert.ok(!Buffer.from(link.split('=')[1], 'base64url').includes(email))
  api.respond = () => response(409, { name: 'invalid_idempotent_request' })
  assert.deepEqual(await invoke(signup), first)
  assert.equal(calls.at(-1).idempotency, call.idempotency)
  assert.ok(calls.every(item => item.path === '/emails'))
})

test('only a valid token posted by the reader creates a contact in the chosen segment', async t => {
  const { invoke, request, api, calls } = fixture(t)
  const token = await request()
  assert.equal((await invoke({ token }, {}, 'GET')).status, 405)
  assert.equal(calls.length, 1)
  api.respond = call => call.path === lookupPath ? response(404, { name: 'not_found' }) : response(200, { id: contact })
  assert.equal((await invoke({ token })).status, 200)
  assert.deepEqual(calls.map(c => [c.path, c.method]), [['/emails', 'POST'], [lookupPath, 'GET'], ['/contacts', 'POST']])
  assert.deepEqual(calls.at(-1).payload, { email, segments: [{ id: segment }] })
})

test('malformed, modified, expired and cross-segment tokens have no effect', async t => {
  const { invoke, request, calls } = fixture(t)
  const token = await request()
  for (const bad of [null, 'abc', token.slice(0, 8) + (token[8] === 'a' ? 'b' : 'a') + token.slice(9)]) {
    assert.equal((await invoke({ token: bad })).status, 400)
  }
  process.env.NEWSLETTER_SEGMENT_ID = contact
  process.env.VERCEL_ENV = 'preview'
  assert.equal((await invoke({ token })).status, 400)
  process.env.VERCEL_ENV = 'production'
  process.env.NEWSLETTER_SEGMENT_ID = segment
  const tomorrow = Date.now() + 86_400_001
  t.mock.method(Date, 'now', () => tomorrow)
  assert.equal((await invoke({ token })).status, 410)
  assert.equal(calls.length, 1)
})

test('existing contacts join only the designated segment, duplicate clicks do not rewrite preferences', async t => {
  const { invoke, request, api, calls } = fixture(t)
  const token = await request()
  const segments = []
  api.respond = call => {
    if (call.path === lookupPath) return response(200, { id: contact, email, unsubscribed: false })
    if (call.path === membershipsPath) return response(200, { data: segments, has_more: false })
    if (call.path === membershipsPath + '/' + segment) {
      segments.push({ id: segment })
      return response(200, { id: segment })
    }
    return response(500, {})
  }
  assert.equal((await invoke({ token })).status, 200)
  assert.equal((await invoke({ token })).status, 200)
  assert.deepEqual(calls.filter(c => c.method !== 'GET').map(c => c.path), ['/emails', membershipsPath + '/' + segment])
})

test('global unsubscription cannot be undone by a confirmation or replay', async t => {
  const { invoke, request, api, calls } = fixture(t)
  const token = await request()
  api.respond = () => response(200, { id: contact, email, unsubscribed: true })
  assert.equal((await invoke({ token })).status, 409)
  assert.deepEqual(calls.map(c => c.method), ['POST', 'GET'])
})

test('missing configuration, provider errors and malformed responses fail closed without details', async t => {
  const { invoke, request, api, calls } = fixture(t)
  const token = await request()
  api.respond = () => response(401, { error: email })
  assert.equal((await invoke({ token })).status, 503)
  assert.equal((await invoke(signup)).status, 503)
  api.respond = () => response(200, {})
  assert.equal((await invoke({ token })).status, 503)
  assert.equal((await invoke(signup)).status, 503)
  api.respond = () => { throw new Error(email) }
  const failed = await invoke(signup)
  assert.equal(failed.status, 503)
  assert.deepEqual(failed.body, { success: false })
  const total = calls.length
  for (const name of ['NEWSLETTER_SECRET', 'NEWSLETTER_SEGMENT_ID', 'RESEND_API_KEY']) {
    const previous = process.env[name]
    delete process.env[name]
    assert.equal((await invoke(signup)).status, 503)
    process.env[name] = previous
  }
  assert.equal(calls.length, total)
})

test('excess requests are blocked before reaching the provider', async t => {
  const { invoke, calls } = fixture(t)
  for (let i = 0; i < 6; i++) assert.equal((await invoke(signup)).status, 202)
  const result = await invoke(signup)
  assert.equal(result.status, 429)
  assert.equal(result.headers['Retry-After'], '600')
  assert.equal(calls.length, 6)
})

test('disabled signups do not contact Resend and preview links stay on the trusted preview', async t => {
  const { calls, invoke } = fixture(t)
  process.env.VITE_NEWSLETTER_ENABLED = 'false'
  assert.equal((await invoke(signup)).status, 503)
  assert.equal(calls.length, 0)
  process.env.VITE_NEWSLETTER_ENABLED = 'true'
  process.env.VERCEL_ENV = 'preview'
  const preview = 'https://' + process.env.VERCEL_URL
  assert.equal((await invoke(signup, { origin: preview })).status, 503)
  process.env.NEWSLETTER_SEGMENT_ID = 'a123bbf1-ca35-498f-b9b6-5907cf80ba76'
  assert.equal((await invoke(signup, { origin: preview })).status, 202)
  assert.ok(calls.at(-1).payload.text.includes(preview + '/confirmar-inscricao#confirmar-newsletter='))
  process.env.VERCEL_ENV = 'production'
  assert.equal((await invoke(signup)).status, 503)
  assert.equal(calls.length, 1)
})
