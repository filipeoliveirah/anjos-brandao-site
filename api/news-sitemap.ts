import { NEWS_ARTICLE_IDS, NEWS_WINDOW_MS, newsSitemapXml, type NewsSitemapPost } from '../src/data/newsArticles.js'

// Sitemap do Google Notícias montado a cada pedido: só os artigos de notícia dos últimos dois dias,
// lidos do Sanity. Um arquivo estático gerado no build ficaria com artigos velhos até o próximo deploy.
const PROJECT_ID = process.env.VITE_SANITY_PROJECT_ID || 'jk5fx7sr'
const DATASET = process.env.VITE_SANITY_DATASET || 'production'
const QUERY = '*[_type == "post" && _id in $ids && defined(slug.current) && publishedAt > $since && publishedAt <= now()]{_id, title, "slug": slug.current, publishedAt}'

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD')
    return res.status(405).end()
  }
  const now = Date.now()
  const params = new URLSearchParams({
    query: QUERY,
    $ids: JSON.stringify(NEWS_ARTICLE_IDS),
    $since: JSON.stringify(new Date(now - NEWS_WINDOW_MS).toISOString()),
  })
  try {
    const response = await fetch(`https://${PROJECT_ID}.api.sanity.io/v2024-03-01/data/query/${DATASET}?${params}`)
    if (!response.ok) throw new Error(`Sanity respondeu ${response.status}`)
    const { result } = (await response.json()) as { result: NewsSitemapPost[] }
    res.setHeader('Content-Type', 'application/xml; charset=utf-8')
    res.setHeader('Cache-Control', 'public, s-maxage=900, stale-while-revalidate=900')
    return res.status(200).send(newsSitemapXml(result || [], now))
  } catch (error) {
    console.error('news-sitemap:', error)
    res.setHeader('Cache-Control', 'no-store')
    return res.status(503).send('Sitemap de notícias indisponível no momento.')
  }
}
