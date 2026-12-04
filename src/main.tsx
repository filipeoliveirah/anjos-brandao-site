import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import ServiceLanding from './ServiceLanding'
import { detailedServices } from './data/services'
import { captureLeadAttribution } from './lib/leadAttribution'
import './styles/tokens.css'
import './styles/global.css'
import 'aos/dist/aos.css'
import 'photoswipe/style.css'

captureLeadAttribution()

const root = document.getElementById('root')!
const slug = window.location.pathname.replace(/^\/|\/$/g, '')
const service = Object.prototype.hasOwnProperty.call(detailedServices, slug) ? detailedServices[slug] : undefined
if (service) {
  const landing = <React.StrictMode><ServiceLanding service={service} /></React.StrictMode>
  if (root.dataset.service === slug) hydrateRoot(root, landing)
  else createRoot(root).render(landing)
} else {
  const snapshotElement = document.getElementById('blog-snapshot')
  const initialData = snapshotElement?.textContent ? JSON.parse(snapshotElement.textContent) : undefined
  snapshotElement?.remove()
  import('./App').then(({ default: App }) => {
    createRoot(root).render(<React.StrictMode><App initialData={initialData} /></React.StrictMode>)
  })
}
