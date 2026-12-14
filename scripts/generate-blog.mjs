import fs from 'node:fs/promises'
import path from 'node:path'
import { createServer } from 'vite'
import { JSDOM } from 'jsdom'
import { generateSitemap, generateRss } from './generate-sitemap.mjs'

const server = await createServer({ mode: 'production', server: { middlewareMode: true }, appType: 'custom' })
try {
  const { loadBlog, blogRoutes, renderBlog } = await server.ssrLoadModule('/src/blog-build.tsx')
  const { posts, categories } = await loadBlog()
  const routes = blogRoutes(posts, categories)
  const template = await fs.readFile('dist/index.html', 'utf8')
  const manifest = JSON.parse(await fs.readFile('dist/.vite/manifest.json', 'utf8'))
  const appCss = manifest['index.html'].dynamicImports.flatMap((key) => manifest[key].css || [])
  const { renderService, services } = await server.ssrLoadModule('/src/service-build.tsx')
  const serviceRoutes = Object.values(services).map((service) => '/' + service.slug)
  for (const route of [...routes, ...serviceRoutes]) {
    const service = services[route.slice(1)]
    const { html, snapshot, meta } = service ? renderService(service) : renderBlog(route, posts, categories)
    const dom = new JSDOM(template)
    const doc = dom.window.document
    doc.title = meta.title
    doc.querySelector('link[rel="canonical"]').href = meta.canonical
    const values = {
      'meta[name="description"]': meta.description,
      'meta[property="og:title"]': meta.title,
      'meta[property="og:description"]': meta.description,
      'meta[property="og:url"]': meta.canonical,
      'meta[property="og:image"]': meta.image,
      'meta[property="og:type"]': meta.type,
      'meta[name="twitter:title"]': meta.title,
      'meta[name="twitter:description"]': meta.description,
      'meta[name="twitter:image"]': meta.image,
    }
    for (const [selector, value] of Object.entries(values)) doc.querySelector(selector)?.setAttribute('content', value)
    doc.getElementById('root').innerHTML = html
    if (service) {
      doc.getElementById('root').dataset.service = service.slug
      // The picture element is in the initial HTML; let it select one image for this viewport.
      doc.querySelector('link[rel="preload"][as="image"]')?.remove()
    } else {
      for (const file of appCss) {
        const stylesheet = doc.createElement('link')
        stylesheet.rel = 'stylesheet'
        stylesheet.href = '/' + file
        doc.head.appendChild(stylesheet)
      }
      const data = doc.createElement('script')
      data.type = 'application/json'
      data.id = 'blog-snapshot'
      data.textContent = JSON.stringify(snapshot).replace(/</g, '\\u003c')
      doc.body.appendChild(data)
    }
    const filename = path.join('dist', `${route}.html`)
    await fs.mkdir(path.dirname(filename), { recursive: true })
    await fs.writeFile(filename, dom.serialize())
    dom.window.close()
  }
  await fs.writeFile('dist/sitemap.xml', generateSitemap(posts, ['/', ...serviceRoutes, ...routes]))
  await fs.writeFile('dist/rss.xml', generateRss(posts))
  // Public metadata for the same published routes; no reader or tracking data.
  await fs.writeFile('dist/boletim.json', JSON.stringify({
    version: 1,
    enabled: process.env.VITE_NEWSLETTER_ENABLED === 'true',
    posts: posts.map(({ _id, slug, title, publishedAt }) => ({ id: _id, slug, title, publishedAt })),
  }))
  console.log(`Blog: ${posts.length} articles, ${routes.length} HTML pages, sitemap and RSS generated.`)
} finally {
  await server.close()
}
