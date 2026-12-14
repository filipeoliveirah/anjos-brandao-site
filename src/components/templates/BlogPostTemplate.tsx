import Newsletter, { NewsletterInvite, newsletterEnabled } from '../blog/Newsletter/Newsletter'
import { useState, useMemo } from 'react'
import Header from '../layout/Header/Header'
import LeadForm from '../ui/LeadForm/LeadForm'
import PortableTextRenderer from '../blog/PortableTextRenderer/PortableTextRenderer'
import TableOfContents from '../blog/TableOfContents/TableOfContents'
import AuthorBio from '../blog/AuthorBio/AuthorBio'
import { authorPagePath } from '../../data/authors'
import PostCard from '../blog/PostCard/PostCard'
import { PostDetail } from '../../types/blog'
import { urlForImage } from '../../lib/sanity'
import { extractHeadingsFromPortableText } from '../../utils/toc'
import styles from './BlogPostTemplate.module.css'
import { isNewsArticle } from '../../data/newsArticles'

interface BlogPostTemplateProps {
  post: PostDetail
}

const BASE_URL = 'https://www.anjosbrandao.eco.br'

export default function BlogPostTemplate({ post }: BlogPostTemplateProps) {
  const [copied, setCopied] = useState(false)

  const formattedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('pt-BR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : ''

  const modifiedAt = post.modifiedAt && Date.parse(post.modifiedAt) > Date.parse(post.publishedAt) && Date.parse(post.modifiedAt) <= Date.now() ? post.modifiedAt : undefined

  const canonicalUrl = post.seo?.canonicalUrl || `${BASE_URL}/blog/${post.slug}`
  const primaryCategory = post.categories?.[0]
  const readTime = post.estimatedReadTime || 5

  const tocItems = useMemo(() => extractHeadingsFromPortableText(post.body), [post.body])

  // Place the invitation between sections, never over text or inside a list.
  const split = newsletterEnabled && post.body.length >= 8
    ? post.body.findIndex((block, index) => index >= Math.floor(post.body.length * 0.55)
      && index < post.body.length - 2 && block._type === 'block' && !block.listItem
      && ['normal', 'h2', 'h3'].includes(block.style))
    : -1

  let imageUrl = post.mainImageUrl || '/images/hero-bg-3000.webp'
  if (post.mainImage && !post.mainImageUrl) {
    const built = urlForImage(post.mainImage)
    if (built) imageUrl = built.width(1400).height(700).auto('format').url()
  }

  const authorPath = authorPagePath(post.author?.slug)

  // Schema.org: notícia datada vira NewsArticle; guia permanente continua BlogPosting
  const schemaArticle = {
    '@context': 'https://schema.org',
    '@type': isNewsArticle(post._id) ? 'NewsArticle' : 'BlogPosting',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    headline: post.title,
    description: post.excerpt,
    image: [imageUrl.startsWith('http') ? imageUrl : `${BASE_URL}${imageUrl}`],
    datePublished: post.publishedAt,
    dateModified: modifiedAt || post.publishedAt,
    author: {
      '@type': 'Person',
      name: post.author?.name || 'Anjos Brandão',
      jobTitle: post.author?.role,
      url: authorPath ? `${BASE_URL}${authorPath}` : post.author?.linkedin || BASE_URL,
      ...(post.author?.linkedin ? { sameAs: [post.author.linkedin] } : {}),
    },
    publisher: {
      '@type': 'Organization',
      name: 'Anjos Brandão Soluções Ambientais',
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/images/logo.svg`,
      },
    },
  }

  const schemaBreadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: canonicalUrl },
    ],
  }

  const handleCopyLink = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(canonicalUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  const shareText = encodeURIComponent(`${post.title} — Anjos Brandão`)
  const shareUrl = encodeURIComponent(canonicalUrl)

  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaArticle).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaBreadcrumbs).replace(/</g, '\\u003c') }} />

      <Header />

      <header id="hero" className={`${styles.hero} h-dark-bg target-section`}>
        <div className="row">
          <div className="column large-full">
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <a href="/">Home</a> / <a href="/blog">Blog</a> /{' '}
              {primaryCategory ? (
                <a href={`/blog/categoria/${primaryCategory.slug}`}>{primaryCategory.title}</a>
              ) : (
                <span>Artigo</span>
              )}
            </nav>

            {primaryCategory && (
              <a
                href={`/blog/categoria/${primaryCategory.slug}`}
                className={styles.categoryBadge}
                title={`Ver todos os artigos em ${primaryCategory.title}`}
              >
                {primaryCategory.title}
              </a>
            )}

            <h1 className={styles.title}>{post.title}</h1>
            <p className={styles.excerpt}>{post.excerpt}</p>

            <div className={styles.metaRow}>
              <div className={styles.authorMeta}>
                {post.author?.avatarUrl && (
                  <img
                    src={post.author.avatarUrl}
                    alt={post.author.name}
                    className={styles.authorAvatar}
                  />
                )}
                {authorPath ? (
                  <a href={authorPath} rel="author">{post.author?.name}</a>
                ) : (
                  <span>{post.author?.name}</span>
                )}
              </div>
              <span className={styles.metaDot}>•</span>
              <time dateTime={post.publishedAt} className={styles.metaItem}>
                {formattedDate}
              </time>
              {modifiedAt && (
                <span className={styles.metaItem}>Atualizado em <time dateTime={modifiedAt}>{new Date(modifiedAt).toLocaleDateString('pt-BR')}</time></span>
              )}
              <span className={styles.metaDot}>•</span>
              <span className={styles.metaItem}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                {readTime} min de leitura
              </span>
            </div>
          </div>
        </div>
      </header>

      {imageUrl && (
        <div className={styles.featuredImageSection}>
          <div className="row">
            <div className="column large-full">
              <div className={styles.imageWrapper}>
                <img
                  src={imageUrl}
                  alt={post.mainImageAlt || post.title}
                  className={styles.featuredImage}
                  fetchPriority="high"
                />
              </div>
              {post.mainImageCaption && (
                <p className={styles.imageCaption}>{post.mainImageCaption}</p>
              )}
            </div>
          </div>
        </div>
      )}

      <main className={styles.articleBody}>
        <div className="row">
          <div className="column large-full">
            <div className={styles.articleContainer}>
              <TableOfContents items={tocItems} />

              {split > 0 ? (
                <>
                  <PortableTextRenderer value={post.body.slice(0, split)} />
                  <NewsletterInvite />
                  <PortableTextRenderer value={post.body.slice(split)} />
                </>
              ) : <PortableTextRenderer value={post.body} />}

              <div className={styles.shareBar}>
                <span className={styles.shareLabel}>Compartilhar artigo:</span>
                <div className={styles.shareButtons}>
                  <a
                    href={`https://api.whatsapp.com/send?text=${shareText}%20${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.shareBtn} ${styles.shareBtnWhatsapp}`}
                    aria-label="Compartilhar no WhatsApp"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.shareBtn} ${styles.shareBtnLinkedin}`}
                    aria-label="Compartilhar no LinkedIn"
                  >
                    LinkedIn
                  </a>
                  <button
                    onClick={handleCopyLink}
                    className={styles.shareBtn}
                    aria-label="Copiar link do artigo"
                  >
                    {copied ? '✓ Link copiado!' : 'Copiar link'}
                  </button>
                </div>
              </div>

              <Newsletter />

              {post.author && <AuthorBio author={post.author} />}
            </div>
          </div>
        </div>
      </main>

      {post.relatedPosts && post.relatedPosts.length > 0 && (
        <section className={styles.relatedSection}>
          <div className="row">
            <div className="column large-full">
              <h3 className={styles.relatedHeading}>Artigos Relacionados</h3>
              <div className={styles.relatedGrid}>
                {post.relatedPosts.map((related) => (
                  <PostCard key={related._id || related.slug} post={related} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <footer id="formulario" className={styles.formSection}>
        <div className="row">
          <div className="column large-full">
            <div className={styles.formInner}>
              <p className="subhead">Atuação Integrada</p>
              <h2 className={styles.formTitle}>Precisa de suporte técnico ambiental na sua obra?</h2>
              <LeadForm defaultDemanda="Outra demanda" ctaText="Solicitar consultoria técnica" />
            </div>
            <div className={styles.bottom}>
              <p>© {new Date().getFullYear()} Anjos Brandão · Coordenação Ambiental Integrada</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
