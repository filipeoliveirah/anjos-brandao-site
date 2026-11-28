import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { NEWS_ARTICLE_IDS, NEWS_PUBLICATION_NAME, newsSitemapXml, recentNewsPosts, isNewsArticle } from '../src/data/newsArticles.ts'

const now = Date.parse('2026-12-10T12:00:00Z')
const post = (id, hoursAgo, extra = {}) => ({
  _id: id, slug: `artigo-${id}`, title: `Título ${id} & cia`, publishedAt: new Date(now - hoursAgo * 3600000).toISOString(), ...extra,
})

test('only news articles from the last two days enter the news sitemap', () => {
  const [newsId] = NEWS_ARTICLE_IDS
  const posts = [post(newsId, 3), post('post-guia', 3), post(NEWS_ARTICLE_IDS[1], 49), post(NEWS_ARTICLE_IDS[2], -1)]
  assert.deepEqual(recentNewsPosts(posts, now).map((p) => p._id), [newsId])
})

test('news sitemap has the required Google News tags and escapes text', () => {
  const xml = newsSitemapXml([post(NEWS_ARTICLE_IDS[0], 1)], now)
  assert.match(xml, /xmlns:news="http:\/\/www\.google\.com\/schemas\/sitemap-news\/0\.9"/)
  assert.match(xml, new RegExp(`<loc>https://www\\.anjosbrandao\\.eco\\.br/blog/artigo-${NEWS_ARTICLE_IDS[0]}</loc>`))
  assert.match(xml, new RegExp(`<news:name>${NEWS_PUBLICATION_NAME}</news:name><news:language>pt</news:language>`))
  assert.match(xml, /<news:publication_date>2026-12-10T11:00:00\.000Z<\/news:publication_date>/)
  assert.match(xml, /<news:title>Título post-\d+ &amp; cia<\/news:title>/)
})

test('an empty news sitemap is still a valid urlset', () => {
  const xml = newsSitemapXml([post('post-guia', 1)], now)
  assert.match(xml, /<urlset[^>]*>\n<\/urlset>/)
})

test('publication name matches the site name and the sitemap is announced', () => {
  const html = fs.readFileSync('index.html', 'utf-8')
  assert.ok(html.includes(`"name": "${NEWS_PUBLICATION_NAME}"`))
  assert.match(fs.readFileSync('public/robots.txt', 'utf-8'), /Sitemap: https:\/\/www\.anjosbrandao\.eco\.br\/news-sitemap\.xml/)
  const vercel = JSON.parse(fs.readFileSync('vercel.json', 'utf-8'))
  assert.deepEqual(vercel.rewrites[0], { source: '/news-sitemap.xml', destination: '/api/news-sitemap' })
  assert.equal(isNewsArticle('post-1'), false)
})
