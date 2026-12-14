import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { runDigest, scheduled } from '../scripts/boletim.mjs'

const SEGMENT = '8e98ce1f-b822-47ff-afe3-dabceea14147'
const START = '2026-12-14T10:00:00Z'
const NOW = Date.parse('2026-12-15T12:17:00Z')
const WEEK = 604800000
const post = (id = 49) => ({ id: 'post-' + id, title: 'Licença & prazo <BA>', slug: 'artigo-' + id, publishedAt: '2026-12-14T12:00:00.000Z' })

function fixture() {
  const f = {
    manifest: { version: 1, enabled: true, posts: [post()] },
    broadcasts: [], contacts: [{ id: randomUUID(), unsubscribed: false }], requests: [], writes: [],
    changeDraft: x => x, failSend: false, race: false,
  }
  const json = value => Response.json(value)
  const fetchImpl = async (url, options) => {
    const u = new URL(url)
    f.requests.push(u.pathname)
    assert.equal(options.redirect, 'error')
    if (u.origin === 'https://www.anjosbrandao.eco.br') {
      assert.equal(u.pathname, '/boletim.json')
      assert.equal(options.headers, undefined)
      return json(f.manifest)
    }
    assert.equal(u.origin, 'https://api.resend.com')
    assert.equal(options.headers.Authorization, 'Bearer fake')
    if (options.method === 'POST') f.writes.push(u.pathname)
    if (options.method === 'GET' && ['/broadcasts', '/segments/' + SEGMENT + '/contacts'].includes(u.pathname)) {
      const rows = u.pathname === '/broadcasts' ? f.broadcasts : f.contacts
      assert.equal(u.searchParams.get('limit'), '100')
      const start = rows.findIndex(r => r.id === u.searchParams.get('after')) + 1
      return json({ data: rows.slice(start, start + 1), has_more: start + 1 < rows.length })
    }
    if (options.method === 'POST' && u.pathname === '/broadcasts') {
      const broadcast = { ...JSON.parse(options.body), id: randomUUID(), status: 'draft' }
      assert.equal(broadcast.segment_id, SEGMENT)
      assert.equal(broadcast.send, false)
      f.broadcasts.push(broadcast)
      if (f.race) f.broadcasts.push({ ...broadcast, id: randomUUID() })
      return json({ id: broadcast.id })
    }
    const item = f.broadcasts.find(b => u.pathname === '/broadcasts/' + b.id || u.pathname === '/broadcasts/' + b.id + '/send')
    assert.ok(item)
    if (options.method === 'GET') return json(f.changeDraft({ ...item }))
    assert.equal(u.pathname, '/broadcasts/' + item.id + '/send')
    if (f.failSend) return new Response('uncertain', { status: 503 })
    item.status = 'sent'
    return json({ id: item.id })
  }
  f.run = overrides => runDigest({ now: NOW, startAt: START, apiKey: 'fake', send: true, delay: 0, fetchImpl, ...overrides })
  return f
}

test('only the first scheduled main run in the right repository may send', () => {
  const env = { GITHUB_ACTIONS: 'true', GITHUB_EVENT_NAME: 'schedule', GITHUB_RUN_ATTEMPT: '1', GITHUB_REF: 'refs/heads/main', GITHUB_REPOSITORY: 'filipeoliveirah/anjos-brandao-site' }
  assert.ok(scheduled(env))
  for (const change of [{ GITHUB_EVENT_NAME: 'workflow_dispatch' }, { GITHUB_RUN_ATTEMPT: '2' }, { GITHUB_ACTIONS: '' }, { GITHUB_REF: 'refs/heads/dev' }, { GITHUB_REPOSITORY: 'fork/site' }]) assert.equal(scheduled({ ...env, ...change }), false)
})

test('disabled, invalid or future activation never calls Resend', async () => {
  const f = fixture()
  for (const startAt of ['', undefined, '2026-12-20T10:00:00Z']) await f.run({ startAt })
  await assert.rejects(f.run({ startAt: '2026-02-31T01:01:01Z' }))
  await assert.rejects(f.run({ apiKey: '' }))
  assert.deepEqual(f.requests, [])
  f.manifest.enabled = false
  await f.run()
  assert.deepEqual(f.requests, ['/boletim.json'])
})

test('manual simulation checks the real paths read-only, with and without articles', async () => {
  const f = fixture()
  assert.deepEqual(await f.run({ send: false }), { status: 'simulação', artigos: 1, haAssinantes: true })
  f.manifest.posts = []
  assert.equal((await f.run({ send: false })).artigos, 0)
  assert.deepEqual(f.writes, [])
})

test('archive, pre-activation, expired catch-up and future posts never trigger an issue', async () => {
  const f = fixture()
  f.manifest.posts = [post(1), post(23), post(48), { ...post(49), publishedAt: START }, { ...post(50), publishedAt: '2026-12-16T00:00:00Z' }]
  assert.equal((await f.run()).status, 'sem novidades')
  assert.equal((await f.run({ now: NOW + WEEK * 6 })).status, 'sem novidades')
  assert.deepEqual(f.writes, [])
})

test('empty segment or only unsubscribed readers never generates a broadcast', async () => {
  const f = fixture()
  f.contacts = []
  assert.equal((await f.run()).status, 'sem assinantes ativos')
  f.contacts = [{ id: randomUUID(), unsubscribed: true }, { id: randomUUID(), unsubscribed: true }]
  assert.equal((await f.run()).status, 'sem assinantes ativos')
  assert.deepEqual(f.writes, [])
})

test('one issue per cycle for confirmed segment only, using both formats and cancellation links', async () => {
  const f = fixture()
  f.contacts.unshift({ id: randomUUID(), unsubscribed: true })
  f.broadcasts.push({ name: 'Edição manual anterior', id: randomUUID(), status: 'draft' })
  f.manifest.posts.push(post(50))
  assert.equal((await f.run()).artigos, 2)
  const issue = f.broadcasts[1]
  assert.deepEqual(f.writes, ['/broadcasts', '/broadcasts/' + issue.id + '/send'])
  assert.match(issue.name, /^AB-Blog-2026-12-15-/)
  assert.match(issue.html, /Licença &amp; prazo &lt;BA&gt;/)
  assert.match(issue.html, /href="{{{RESEND_UNSUBSCRIBE_URL}}}".*Cancelar inscrição/)
  assert.ok(issue.text.includes('Cancelar inscrição: {{{RESEND_UNSUBSCRIBE_URL}}}'))
  assert.ok(issue.text.includes('https://www.anjosbrandao.eco.br/blog/artigo-50?utm_source=boletim&utm_medium=email'))
  assert.equal(issue.to, undefined)
  f.manifest.posts.push(post(51))
  assert.equal((await f.run({ now: NOW + 86400000 })).status, 'edição já enviada')
  assert.equal(f.writes.length, 2)
  f.manifest.posts[0] = { ...post(), title: 'Editado', slug: 'alterado', publishedAt: '2026-12-20T12:00:00Z' }
  assert.equal((await f.run({ now: NOW + WEEK })).artigos, 1)
  assert.ok(!f.broadcasts[2].text.includes('Editado'))
  assert.equal((await f.run({ now: NOW + 2 * WEEK })).status, 'sem novidades')
})

test('unsubscribed before next issue gets no further broadcasts when last reader leaves', async () => {
  const f = fixture()
  await f.run()
  f.contacts[0].unsubscribed = true
  f.manifest.posts.push(post(54))
  assert.equal((await f.run({ now: NOW + WEEK })).status, 'sem assinantes ativos')
  assert.equal(f.writes.length, 2)
})

test('malformed or ambiguous articles stop before creating an issue', async () => {
  for (const p of [{ slug: '../x' }, { slug: 'x?url=elsewhere' }, { title: '{{{contact.email}}}' }, { publishedAt: 'yesterday' }, { id: 'post-49' }]) {
    const f = fixture()
    f.manifest.posts.push({ ...post(50), ...p })
    await assert.rejects(f.run())
    assert.deepEqual(f.writes, [])
  }
})

test('changed audience, HTML, unsubscribe URL, state or parallel creation block sending', async () => {
  for (const change of [{ segment_id: randomUUID() }, { html: '' }, { text: 'sem link' }, { status: 'scheduled' },
    { reply_to: 'outro@example.com' }, { reply_to: ['contato@anjosbrandao.eco.br', 'outro@example.com'] },
    { scheduled_at: START }, { race: true }]) {
    const f = fixture()
    f.changeDraft = entry => ({ ...entry, ...change })
    f.race = change.race
    await assert.rejects(f.run())
    assert.deepEqual(f.writes, ['/broadcasts'])
  }
})

test('accepts the verified reply address returned as a single-element list', async () => {
  const f = fixture()
  f.changeDraft = entry => ({ ...entry, reply_to: [entry.reply_to] })
  assert.equal((await f.run()).artigos, 1)
})

test('unknown provider result leaves draft for review and never retries a write', async () => {
  const f = fixture()
  f.failSend = true
  await assert.rejects(f.run())
  await assert.rejects(f.run({ now: NOW + WEEK }))
  assert.equal(f.writes.length, 2)
})
