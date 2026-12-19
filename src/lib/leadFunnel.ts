// Diagnostic events only. Production success is still recorded once via GTM.
type Step = 'lead_cta_click' | 'lead_form_view' | 'lead_form_start' |
  'lead_form_blocked' | 'lead_form_attempt' | 'lead_form_error' | 'lead_whatsapp_click'
type Details = {
  placement?: 'header' | 'hero' | 'float' | 'form'
  field?: 'nome' | 'telefone'
  reason?: 'missing' | 'invalid' | 'rejected' | 'server' | 'network' | 'timeout' | 'unconfirmed'
}

export function measurementTest() {
  return new URLSearchParams(window.location.search).get('measurement_test') === '1'
}

function send(name: string, { placement, field, reason }: Details, test: boolean) {
  try {
    const tag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag
    tag?.('event', test ? 'qa_' + name : name, {
      send_to: 'G-PQ41WY0E8D',
      form_id: 'licenciamento',
      ...(placement && { placement }),
      ...(field && { field }),
      ...(reason && { reason }),
      ...(test && { debug_mode: true }),
    })
  } catch {
    // Blocked analytics must not prevent contact or report an accepted request as failed.
  }
}

export function trackLeadStep(step: Step, details: Details = {}) {
  send(step, details, measurementTest())
}

export function trackTestReceipt() {
  send('lead_form_received', {}, true)
}
