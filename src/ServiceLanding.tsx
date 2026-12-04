import type { ServiceDetail } from './data/services'
import ServicePageTemplate from './components/templates/ServicePageTemplate'
import WhatsAppButton from './components/ui/WhatsAppButton/WhatsAppButton'

export default function ServiceLanding({ service }: { service: ServiceDetail }) {
  return (
    <>
      <ServicePageTemplate service={service} />
      <WhatsAppButton pathname={'/' + service.slug} />
    </>
  )
}
