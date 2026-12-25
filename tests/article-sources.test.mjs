import test from 'node:test'
import assert from 'node:assert/strict'
import { LEGAL_SOURCES, EXTRA_SOURCES, sourcesFor, withSources } from '../scripts/article-sources.mjs'

const OFFICIAL = /^https:\/\/(www\.planalto\.gov\.br|conama\.mma\.gov\.br|pesquisa\.in\.gov\.br|bvsms\.saude\.gov\.br|www\.gov\.br|conteudo\.cvm\.gov\.br|portal\.stf\.jus\.br|www\.legislabahia\.ba\.gov\.br|gestor\.meioambiente\.ba\.gov\.br|www\.ba\.gov\.br|sedur\.salvador\.ba\.gov\.br|www\.bcb\.gov\.br|www\.mpba\.mp\.br|noticias\.portaldaindustria\.com\.br|scon\.stj\.jus\.br|www\.mpf\.mp\.br|www\.infoteca\.cnptia\.embrapa\.br|brasil\.mapbiomas\.org|fpisaofrancisco\.inf\.br|noticias\.stf\.jus\.br|doem\.org\.br|cidadeonline\.portoseguro\.ba\.gov\.br|agenciadenoticias\.ibge\.gov\.br|ftp\.ibge\.gov\.br|www\.epe\.gov\.br)\//
const block = (text) => ({ _type: 'block', style: 'normal', children: [{ _type: 'span', text }] })
const { RICH_POSTS } = await import('../scripts/generate-rich-blog-posts.mjs')

test('every source points to an official https page and has a unique label', () => {
  const all = [...LEGAL_SOURCES, ...Object.values(EXTRA_SOURCES).flat()]
  for (const source of all) {
    assert.match(source.url, OFFICIAL, source.label)
    assert.ok(source.publisher && !source.label.includes('\u2014'), source.label)
  }
  const labels = LEGAL_SOURCES.map((s) => s.label)
  assert.equal(new Set(labels).size, labels.length)
})

test('citations are recognised in the usual spellings and listed in reading order', () => {
  const post = { _id: 'x', body: [
    block('Conforme a Resolução CONAMA nº 430/2011 e a Lei Federal nº 12.651/2012 (Código Florestal).'),
    block('Na Bahia, a Lei Estadual 10.431/2006 e o Decreto nº 14024/2012; ver também a CONAMA 001/1986.'),
  ] }
  assert.deepEqual(sourcesFor(post).map((s) => s.label.split(',')[0]), [
    'Resolução CONAMA nº 430/2011', 'Lei nº 12.651/2012', 'Lei Estadual nº 10.431/2006',
    'Decreto Estadual nº 14.024/2012', 'Resolução CONAMA nº 1/1986',
  ])
})

test('similar numbers do not match the wrong act', () => {
  const post = { _id: 'x', body: [block('Lei nº 6.9380/1981, Resolução CONAMA nº 1/1987 e Decreto nº 6.5140/2008.')] }
  assert.deepEqual(sourcesFor(post), [])
})

test('the generated articles end with a linked sources section', () => {
  let links = 0
  for (const post of RICH_POSTS) {
    const at = post.body.findIndex((b) => b.style === 'h2' && b.children?.[0]?.text === 'Fontes consultadas')
    assert.ok(at > 0, `${post._id} sem fontes`)
    const items = post.body.slice(at + 2)
    assert.ok(items.length > 0 && items.every((b) => b.style === 'bullet' && OFFICIAL.test(b.markDefs[0].href)), post._id)
    links += items.length
  }
  assert.ok(links >= 150)
})

test('an article without citations is left unchanged', () => {
  const post = { _id: 'x', body: [block('Texto sem norma citada.')] }
  assert.equal(withSources(post), post)
})

test('a source note changes the label only in the article it names', () => {
  const body = [block('Resolução CONAMA nº 430/2011.')]
  assert.match(sourcesFor({ _id: 'post-52', body })[0].label, /revogada pela Resolução CONAMA nº 520\/2026/)
  assert.doesNotMatch(sourcesFor({ _id: 'post-32', body })[0].label, /revogada/)
})
