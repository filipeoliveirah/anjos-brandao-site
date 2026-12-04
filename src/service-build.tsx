import { renderToString } from 'react-dom/server'
import ServiceLanding from './ServiceLanding'
import { detailedServices, type ServiceDetail } from './data/services'

export { detailedServices as services }

export function renderService(service: ServiceDetail) {
  const base = 'https://www.anjosbrandao.eco.br'
  return {
    html: renderToString(<ServiceLanding service={service} />),
    snapshot: null,
    meta: {
      title: service.title + ' | Anjos Brandão Soluções Ambientais',
      description: service.description,
      canonical: base + '/' + service.slug,
      image: base + service.heroImage.replace(/\.jpg$/, '.webp'),
      type: 'website',
    },
  }
}
