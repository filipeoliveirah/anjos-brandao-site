// Confere se os links da seção "Fontes consultadas" respondem. Rodar antes de publicar:
//   node scripts/check-article-sources.mjs
// Alguns portais do governo recusam robôs sem User-Agent de navegador; por isso o cabeçalho abaixo.
import { LEGAL_SOURCES, EXTRA_SOURCES } from './article-sources.mjs'

const headers = {
  'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36',
  Accept: 'text/html,application/pdf;q=0.9,*/*;q=0.8',
}
const sources = [...LEGAL_SOURCES, ...Object.values(EXTRA_SOURCES).flat()]
const unique = [...new Map(sources.map((s) => [s.url, s])).values()]

const results = await Promise.all(unique.map(async (source) => {
  try {
    const response = await fetch(source.url, { headers, redirect: 'follow', signal: AbortSignal.timeout(30000) })
    const size = (await response.arrayBuffer()).byteLength
    return { source, ok: response.ok && size > 1000, detail: `${response.status}, ${size} bytes` }
  } catch (error) {
    return { source, ok: false, detail: error.cause?.code || error.name }
  }
}))

const failed = results.filter((r) => !r.ok)
for (const r of failed) console.log(`FALHOU  ${r.source.label}\n        ${r.source.url}\n        ${r.detail}`)
console.log(`${unique.length - failed.length} de ${unique.length} links responderam.`)
process.exitCode = failed.length ? 1 : 0
