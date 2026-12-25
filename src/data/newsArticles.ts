// Artigos que noticiam um fato datado (ato publicado, decisão judicial, evento) e por isso entram no
// sitemap do Google Notícias nos dois dias seguintes à publicação. Guias permanentes ficam fora.
// Artigo de notícia novo: acrescentar o _id aqui no mesmo commit em que o artigo entra no blog.
export const NEWS_ARTICLE_IDS: readonly string[] = [
  'post-34', // COP31 e Portaria SEMC/MF 3.199/2026
  'post-35', // Portaria INEMA 35.277/2026, queima controlada suspensa
  'post-36', // Lei 15.190/2025 e as ADIs no STF
  'post-37', // protocolo de emergências climáticas lançado na COP31
  'post-38', // loteamento sem licença na Chapada Diamantina
  'post-40', // suspensão do SEIA e novo sistema do INEMA
  'post-41', // pesquisa mineral suspensa em Itarantim
  'post-43', // acordos de São Tomé de Paripe (MPF, MPBA, DPU, DPE e INEMA)
  'post-44', // levantamento do MapBiomas sobre eólicas e solares na Caatinga
  'post-45', // 2º FIBA e 54ª FPI do São Francisco no Oeste baiano
  'post-46', // STF, ADI 6.528, dispensa de alvará para baixo risco
  'post-47', // Portaria SEMAC 006/2026, LAC em Porto Seguro
  'post-48', // PNSB 2024 do IBGE, lixões
  'post-49', // CONAMA, 152ª reunião, grandes geradores e RETP
  'post-50', // Operação em Vitória da Conquista, produtos perigosos
  'post-52', // Resolução CONAMA 520/2026, lançamento de efluentes
  'post-53', // Lei 15.587/2026 e Operação Fauna III do INEMA
]

// O Google Notícias pede só artigos publicados nos últimos dois dias.
export const NEWS_WINDOW_MS = 2 * 24 * 60 * 60 * 1000

// Precisa ser igual ao nome do site informado ao Google (WebSite.name em index.html).
export const NEWS_PUBLICATION_NAME = 'Anjos Brandão Soluções Ambientais'

const BASE_URL = 'https://www.anjosbrandao.eco.br'

export interface NewsSitemapPost {
  _id: string
  slug: string
  title: string
  publishedAt: string
}

const xmlEscape = (value: string) =>
  value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char] as string)

export function isNewsArticle(id: string | undefined): boolean {
  return Boolean(id && NEWS_ARTICLE_IDS.includes(id))
}

export function recentNewsPosts<T extends NewsSitemapPost>(posts: T[], now = Date.now()): T[] {
  return posts
    .filter((post) => {
      const published = Date.parse(post.publishedAt)
      return isNewsArticle(post._id) && Number.isFinite(published) && published <= now && now - published <= NEWS_WINDOW_MS
    })
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
}

export function newsSitemapXml(posts: NewsSitemapPost[], now = Date.now()): string {
  const urls = recentNewsPosts(posts, now).map((post) => [
    '  <url>',
    `    <loc>${xmlEscape(`${BASE_URL}/blog/${post.slug}`)}</loc>`,
    '    <news:news>',
    `      <news:publication><news:name>${xmlEscape(NEWS_PUBLICATION_NAME)}</news:name><news:language>pt</news:language></news:publication>`,
    `      <news:publication_date>${xmlEscape(new Date(post.publishedAt).toISOString())}</news:publication_date>`,
    `      <news:title>${xmlEscape(post.title)}</news:title>`,
    '    </news:news>',
    '  </url>',
  ].join('\n'))
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}
