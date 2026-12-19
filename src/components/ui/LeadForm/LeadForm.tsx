import { useState, useEffect, useRef, FormEvent, ChangeEvent } from 'react'
import { captureLeadAttribution, recordLeadSuccess } from '../../../lib/leadAttribution'
import { measurementTest, trackLeadStep, trackTestReceipt } from '../../../lib/leadFunnel'
import Button from '../Button/Button'
import styles from './LeadForm.module.css'

const MESSAGE_PROMPTS: Record<string, string> = {
  PGRCC: 'Em qual município fica a obra? Em que etapa está? Quem pediu o PGRCC e até quando?',
  PGRS: 'Informe a atividade, o município, se já possui um PGRS e o prazo da exigência.',
  'Licenciamento Ambiental': 'Qual documento pediram, em qual município e até quando? Se já tem licença, informe a situação.',
}

interface LeadFormProps {
  compactLicensing?: boolean
  constructionPlan?: boolean
  defaultDemanda?: string
  ctaText?: string
}

// Keep the country prefix while editing; normalize it only for the existing API.
function splitBRPhone(value: string): { digits: string; international: boolean } | null {
  const text = value.trim()
  if (!/^\+?[\d\s().-]*$/.test(text)) return null
  const digits = text.replace(/\D/g, '')
  if (text.startsWith('+')) {
    if (!digits.startsWith('55')) return null
    return { digits: digits.slice(2), international: true }
  }
  if (digits.length > 11 && digits.startsWith('55')) {
    return { digits: digits.slice(2), international: true }
  }
  return { digits, international: false }
}

// No digit limit here: invalid or incomplete input must remain editable in full.
export function formatBRPhone(value: string): string {
  const parsed = splitBRPhone(value)
  if (!parsed || parsed.digits.length > 11) return value
  const { digits, international } = parsed
  const prefix = international ? '+55 ' : ''
  if (digits.length === 0) return prefix.trim()
  if (digits.length <= 2) return `${prefix}(${digits}`
  if (digits.length <= 6) return `${prefix}(${digits.slice(0, 2)}) ${digits.slice(2)}`
  if (digits.length <= 10) {
    return `${prefix}(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`
  }
  return `${prefix}(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}

// Higienização contra XSS e injeção de scripts / tags
export function sanitizeInput(input: string): string {
  return input
    .replace(/<[^>]*>?/gm, '') // Remove tags HTML
    .replace(/[<>'"&]/g, '')   // Remove caracteres de injeção
    .trim()
}

export function validateNomeCompleto(nome: string): string | null {
  const sanitized = sanitizeInput(nome)
  if (!sanitized) {
    return 'Por favor, informe seu nome completo.'
  }
  const parts = sanitized.split(/\s+/).filter((part) => part.length >= 2)
  if (parts.length < 2) {
    return 'Por favor, informe nome e sobrenome completo.'
  }
  const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s'-]+$/
  if (!nameRegex.test(sanitized)) {
    return 'O nome contém caracteres especiais inválidos.'
  }
  return null
}

export function validateEmpresa(empresa: string): string | null {
  const sanitized = sanitizeInput(empresa)
  if (!sanitized || sanitized.length < 2) {
    return 'Por favor, informe o nome da empresa ou empreendimento.'
  }
  return null
}

export function validatePhone(phone: string): string | null {
  if (!phone.trim()) {
    return 'Por favor, informe seu WhatsApp ou telefone.'
  }
  const parsed = splitBRPhone(phone)
  if (!parsed) {
    return 'Informe um telefone brasileiro com DDD, com ou sem +55.'
  }
  const { digits } = parsed
  if (digits.length < 10 || digits.length > 11) {
    return 'Informe um número com DDD completo (ex: (71) 99615-0067).'
  }
  const ddd = parseInt(digits.slice(0, 2), 10)
  if (ddd < 11 || ddd > 99) {
    return 'DDD inválido. Informe um DDD válido do Brasil.'
  }
  if (digits.length === 11 && digits[2] !== '9') {
    return 'Número de celular com 11 dígitos deve começar com 9 após o DDD.'
  }
  if (digits.length === 10 && !/^[2-6]$/.test(digits[2])) {
    return 'Confira o número: telefone fixo tem 8 dígitos e celular tem 9, além do DDD.'
  }
  return null
}

function validateShortName(value: string) {
  const name = value.trim()
  return name.length <= 150 && /^[\p{L}\p{M} .’'-]+$/u.test(name) && (name.match(/\p{L}/gu)?.length ?? 0) >= 2
    ? null : 'Informe seu nome com pelo menos duas letras.'
}

export default function LeadForm({ compactLicensing = false, constructionPlan = false, defaultDemanda = '', ctaText = 'Enviar Solicitação' }: LeadFormProps) {
  const validateName = compactLicensing ? validateShortName : validateNomeCompleto
  const formRef = useRef<HTMLFormElement>(null)
  const viewed = useRef(false)
  const started = useRef(false)
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const submitting = useRef(false)
  const pendingRequest = useRef<{ fingerprint: string; body: Record<string, unknown> } | null>(null)
  const [interactive, setInteractive] = useState(false)
  useEffect(() => { setInteractive(true) }, [])
  const [formData, setFormData] = useState({
    nome: '',
    empresa: '',
    telefone: '',
    demanda: defaultDemanda || 'Licenciamento Ambiental',
    mensagem: '',
  })

  const [touched, setTouched] = useState<{ [key: string]: boolean }>({})
  const [errors, setErrors] = useState<{ [key: string]: string | null }>({})

  const markView = () => {
    if (!compactLicensing || viewed.current) return
    viewed.current = true
    trackLeadStep('lead_form_view')
  }
  const markStart = () => {
    if (!compactLicensing || started.current) return
    markView()
    started.current = true
    trackLeadStep('lead_form_start')
  }

  useEffect(() => {
    if (!compactLicensing || submitted || !formRef.current || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= 0.2)) {
        markView()
        observer.disconnect()
      }
    }, { threshold: 0.2 })
    observer.observe(formRef.current)
    return () => observer.disconnect()
  }, [compactLicensing, submitted])

  useEffect(() => {
    if (defaultDemanda) {
      setFormData((prev) => ({ ...prev, demanda: defaultDemanda }))
    }
  }, [defaultDemanda])

  const promptKey = constructionPlan && formData.demanda === 'PGRS' ? 'PGRCC' : formData.demanda

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    validateField(field, formData[field as keyof typeof formData])
  }

  const validateField = (field: string, value: string) => {
    let error: string | null = null
    if (field === 'nome') error = validateName(value)
    if (field === 'empresa') error = validateEmpresa(value)
    if (field === 'telefone') error = validatePhone(value)

    setErrors((prev) => ({ ...prev, [field]: error }))
    return error
  }

  const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    markStart()
    const formatted = formatBRPhone(e.target.value)
    setFormData((prev) => ({ ...prev, telefone: formatted }))
    if (touched.telefone) {
      validateField('telefone', formatted)
    }
  }

  const handleChange = (field: string, value: string) => {
    markStart()
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (touched[field]) {
      validateField(field, value)
    }
  }

  const buildMessage = () => {
    const cleanNome = sanitizeInput(formData.nome)
    const cleanEmpresa = sanitizeInput(formData.empresa)
    const cleanTelefone = formData.telefone.trim()
    const cleanDemanda = formData.demanda
    const cleanMsg = formData.mensagem.replace(/<[^>]*>?/gm, '').trim()

    return [
      `*Solicitação de Avaliação Técnica — Anjos Brandão*`,
      `*Nome:* ${cleanNome}`,
      `*Empresa:* ${cleanEmpresa}`,
      `*WhatsApp/Telefone:* ${cleanTelefone}`,
      `*Tipo de Demanda:* ${cleanDemanda}`,
      cleanMsg ? `*Detalhes do Projeto:* ${cleanMsg}` : '',
    ].filter(Boolean).join('\n')
  }

  const getWhatsAppUrl = () => {
    const text = buildMessage()
    return `https://wa.me/5571996150067?text=${encodeURIComponent(text)}`
  }

  const getMailtoUrl = () => {
    const text = buildMessage().replace(/\*/g, '')
    const cleanDemanda = formData.demanda
    const cleanEmpresa = sanitizeInput(formData.empresa)
    const subject = `Solicitação de Avaliação Técnica — ${cleanDemanda} (${cleanEmpresa})`
    return `mailto:contato@anjosbrandao.eco.br?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (submitting.current || submitted) return

    const errNome = validateName(formData.nome)
    const errEmpresa = compactLicensing ? null : validateEmpresa(formData.empresa)
    const errPhone = validatePhone(formData.telefone)

    setTouched({ nome: true, empresa: true, telefone: true })
    setErrors({ nome: errNome, empresa: errEmpresa, telefone: errPhone })

    if (errNome || errEmpresa || errPhone) {
      if (compactLicensing) {
        const field = errNome ? 'nome' : 'telefone'
        trackLeadStep('lead_form_blocked', { field, reason: formData[field].trim() ? 'invalid' : 'missing' })
        formRef.current?.querySelector<HTMLInputElement>('#' + field)?.focus()
      }
      return
    }

    submitting.current = true
    setIsSubmitting(true)
    setSubmitError('')

    if (compactLicensing) {
      markStart()
      trackLeadStep('lead_form_attempt')
    }
    let failure: 'network' | 'rejected' | 'server' | 'unconfirmed' = 'network'
    try {
      const fingerprint = JSON.stringify(formData)
      if (!pendingRequest.current || pendingRequest.current.fingerprint !== fingerprint) {
        pendingRequest.current = {
          fingerprint,
          body: {
            ...formData,
            ...(compactLicensing && formData.mensagem.trim() ? { mensagem: 'Município: ' + formData.mensagem.trim() } : {}),
            // The API already expects DDD + number, without the optional country code.
            telefone: formatBRPhone(splitBRPhone(formData.telefone)!.digits),
            request_id: crypto.randomUUID(),
            submitted_at: new Date().toISOString(),
            attribution: captureLeadAttribution(),
            page_path: window.location.pathname,
            registroTeste: measurementTest(),
          },
        }
      }
      // Reuse the whole snapshot on retry: Resend checks both the key and payload.
      const request = pendingRequest.current.body
      const response = await fetch('/api/send-lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
        signal: AbortSignal.timeout(15000),
      })
      failure = response.ok ? 'unconfirmed' : response.status >= 500 ? 'server' : 'rejected'
      const result = await response.json()
      if (!response.ok || result.success !== true || typeof result.id !== 'string' || !result.id) {
        throw new Error('Solicitação não confirmada pelo servidor')
      }
      setSubmitted(true)
      // GTM owns the Ads/GA4/Meta tags; only this accepted-request event feeds them.
      const test = result.registroTeste === true || request.registroTeste === true
      try {
        recordLeadSuccess(result.id, String(request.demanda), String(request.page_path), test)
        if (compactLicensing && test) trackTestReceipt()
      } catch {
        // An unavailable tag must never invite a duplicate submission.
      }
    } catch (error) {
      if (compactLicensing) trackLeadStep('lead_form_error', { reason: error instanceof Error && error.name === 'TimeoutError' ? 'timeout' : failure })
      setSubmitError('Não conseguimos confirmar o envio. Tente novamente ou fale conosco pelo WhatsApp.')
    } finally {
      submitting.current = false
      setIsSubmitting(false)
    }
  }

  const shortWhatsApp = (
    <a className={styles.emailFallbackLink} target="_blank" rel="noopener noreferrer"
      href="https://wa.me/5571996150067?text=Ol%C3%A1%21%20Preciso%20de%20ajuda%20com%20licenciamento%20ambiental."
      onClick={() => trackLeadStep('lead_whatsapp_click', { placement: 'form' })}>
      Falar pelo WhatsApp
    </a>
  )

  if (submitted && compactLicensing) {
    return (
      <div className={styles.success} role="status">
        <h4>Pedido de avaliação recebido!</h4>
        <p>Nossa equipe entrará em contato pelo número informado. Não é preciso enviar outra mensagem.</p>
      </div>
    )
  }

  if (submitted) {
    const cleanEmpresa = sanitizeInput(formData.empresa)
    return (
      <div className={styles.success}>
        <h4>✓ Solicitação registrada com sucesso!</h4>
        <p>
          Sua solicitação de <strong>{formData.demanda}</strong> para a empresa <strong>{cleanEmpresa}</strong> foi encaminhada por e-mail à nossa equipe técnica. Para iniciar o atendimento direto com nossos consultores no WhatsApp, clique no botão abaixo:
        </p>

        <div className={styles.successActions}>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsappActionBtn}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" aria-hidden="true">
              <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3 18.7-68.1-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
            </svg>
            <span>Conversar pelo WhatsApp</span>
          </a>

          <a href={getMailtoUrl()} className={styles.emailFallbackLink}>
            Ou envie por e-mail para contato@anjosbrandao.eco.br →
          </a>
        </div>

        <button
          className={styles.resetBtn}
          onClick={() => {
            setSubmitted(false)
            setSubmitError('')
            pendingRequest.current = null
            setTouched({})
            setErrors({})
          }}
        >
          Enviar outra solicitação
        </button>
      </div>
    )
  }

  return (
    <form ref={formRef} className={`${styles.form} ${compactLicensing ? styles.compact : ''}`} onSubmit={handleSubmit} noValidate>
      <div className={`${styles.field} ${touched.nome && errors.nome ? styles.hasError : ''}`}>
        <label htmlFor="nome">{compactLicensing ? 'Nome' : 'Nome completo'}</label>
        <input
          type="text"
          id="nome"
          required
          autoComplete="name"
          maxLength={150}
          placeholder={compactLicensing ? 'Seu nome' : 'Ex: João da Silva'}
          aria-invalid={!!(touched.nome && errors.nome)}
          aria-describedby={touched.nome && errors.nome ? 'erro-nome' : undefined}
          value={formData.nome}
          onChange={(e) => handleChange('nome', e.target.value)}
          onBlur={() => handleBlur('nome')}
        />
        {touched.nome && errors.nome && (
          <span id="erro-nome" role="alert" className={styles.errorText}>{errors.nome}</span>
        )}
      </div>

      <div className={compactLicensing ? undefined : styles.fieldRow}>
        {!compactLicensing && (
          <div className={`${styles.field} ${touched.empresa && errors.empresa ? styles.hasError : ''}`}>
            <label htmlFor="empresa">Empresa / Empreendimento</label>
            <input
              type="text"
              id="empresa"
              required
              autoComplete="organization"
              maxLength={200}
              placeholder="Ex: Construtora Exemplo"
              value={formData.empresa}
              onChange={(e) => handleChange('empresa', e.target.value)}
              onBlur={() => handleBlur('empresa')}
            />
            {touched.empresa && errors.empresa && (
              <span className={styles.errorText}>{errors.empresa}</span>
            )}
          </div>
        )}

        <div className={`${styles.field} ${touched.telefone && errors.telefone ? styles.hasError : ''}`}>
          <label htmlFor="telefone">{compactLicensing ? 'WhatsApp ou telefone com DDD' : 'WhatsApp / Telefone'}</label>
          <input
            type="tel"
            id="telefone"
            required
            autoComplete="tel"
            aria-invalid={!!(touched.telefone && errors.telefone)}
            aria-describedby={touched.telefone && errors.telefone ? 'erro-telefone' : undefined}
            placeholder="(71) 99999-9999"
            value={formData.telefone}
            onChange={handlePhoneChange}
            onBlur={() => handleBlur('telefone')}
          />
          {touched.telefone && errors.telefone && (
            <span id="erro-telefone" role="alert" className={styles.errorText}>{errors.telefone}</span>
          )}
        </div>
      </div>

      {compactLicensing ? (
        <div className={styles.field}>
          <label htmlFor="municipio">Município (opcional)</label>
          <input id="municipio" type="text" autoComplete="address-level2" maxLength={120}
            placeholder="Ex: Salvador" value={formData.mensagem}
            onChange={(e) => handleChange('mensagem', e.target.value)} />
        </div>
      ) : (
        <>
          <div className={styles.field}>
            <label htmlFor="demanda">Tipo de demanda</label>
            <select
              id="demanda"
              value={formData.demanda}
              onChange={(e) => handleChange('demanda', e.target.value)}
            >
              <option value="Licenciamento Ambiental">Licenciamento Ambiental (LP, LI, LO)</option>
              <option value="PGRS">{constructionPlan ? 'PGRCC — Plano de resíduos da obra' : 'PGRS / PGRCC — Elaboração ou atualização do plano'}</option>
              <option value="Inventário Florestal">Inventário Florestal</option>
              <option value="ASV">ASV — Autorização de Supressão Vegetal</option>
              <option value="Fauna e Flora">Resgate e Monitoramento de Fauna e Flora</option>
              <option value="Outra demanda">Outra demanda / consultoria técnica</option>
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="mensagem">{promptKey === 'PGRCC' ? 'Município, etapa da obra e prazo (opcional)' : 'Atividade, município e pendência (opcional)'}</label>
            <textarea
              id="mensagem"
              rows={3}
              maxLength={4000}
              placeholder={MESSAGE_PROMPTS[promptKey] ?? 'Informe a atividade, o município, a pendência e o prazo, se houver.'}
              value={formData.mensagem}
              onChange={(e) => handleChange('mensagem', e.target.value)}
            ></textarea>
          </div>
        </>
      )}

      <Button
        variant="primary"
        type="submit"
        fullWidth
        className={styles.submitBtn}
        disabled={!interactive || isSubmitting}
      >
        {isSubmitting ? 'Registrando solicitação...' : compactLicensing ? 'Enviar pedido de avaliação' : ctaText}
      </Button>
      {submitError && (
        <div role="alert" className={styles.errorText}>
          <p>{submitError}</p>
          {compactLicensing ? (
            <a href="mailto:contato@anjosbrandao.eco.br" className={styles.emailFallbackLink}>Enviar por e-mail</a>
          ) : (
            <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className={styles.emailFallbackLink}>
              Conversar pelo WhatsApp
            </a>
          )}
        </div>
      )}
      {compactLicensing && shortWhatsApp}
    </form>
  )
}
