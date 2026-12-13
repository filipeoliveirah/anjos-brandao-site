import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'

const html = readFileSync('public/confirmar-inscricao.html', 'utf8')
for (const status of [200, 409, 410, 503]) {
  test('explicit confirmation, no automatic subscription and no marketing tags, HTTP ' + status, async t => {
    const requests = []
    const token = 'a'.repeat(100)
    const dom = new JSDOM(html, {
      url: 'https://www.anjosbrandao.eco.br/confirmar-inscricao#confirmar-newsletter=' + token,
      runScripts: 'dangerously',
      beforeParse(window) {
        window.fetch = async (path, options) => {
          requests.push([path, options.method, JSON.parse(options.body)])
          return { status, json: async () => ({ success: status === 200 }) }
        }
      },
    })
    t.after(() => dom.window.close())
    const { document, location } = dom.window
    assert.equal(location.hash, '')
    assert.equal(document.querySelectorAll('script[src], iframe, img').length, 0)
    assert.equal(requests.length, 0)
    const button = document.querySelector('button')
    button.click()
    button.click()
    await new Promise(resolve => setImmediate(resolve))
    assert.deepEqual(requests, [['/api/newsletter','POST',{token}]])
    assert.equal(document.querySelector('h1').textContent === 'Inscrição confirmada', status === 200)
    assert.equal(button.hidden, status !== 503)
    assert.equal(document.getElementById('again').hidden, status !== 410)
  })
}
