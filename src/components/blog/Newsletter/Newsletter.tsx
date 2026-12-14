import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import styles from './Newsletter.module.css'

const HIDE_UNTIL = 'ab-novidades-ocultar-ate'
const FEED = 'https://www.anjosbrandao.eco.br/rss.xml'
export const newsletterEnabled = import.meta.env.VITE_NEWSLETTER_ENABLED === 'true'

function rememberDismissal() {
  try { localStorage.setItem(HIDE_UNTIL, String(Date.now() + 30 * 86400000)) } catch { /* Optional preference */ }
}

export function NewsletterInvite() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    try { if (Number(localStorage.getItem(HIDE_UNTIL)) > Date.now()) return } catch { /* Storage blocked */ }
    setShow(true)
    const hide = () => setShow(false)
    window.addEventListener('ab-newsletter-requested', hide)
    return () => window.removeEventListener('ab-newsletter-requested', hide)
  }, [])
  if (!show) return null
  return (
    <aside className={styles.invite} aria-label="Novidades do blog">
      <a href="#novidades" onClick={() => document.getElementById('novidades')?.focus({ preventScroll: true })}>
        <svg width="19" height="16" viewBox="0 0 20 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="1" y="1" width="18" height="14" rx="2"/><path d="m2 3 8 6 8-6"/>
        </svg>
        Receber novidades por e-mail
      </a>
      <button type="button" aria-label="Fechar convite por 30 dias" onClick={() => { setShow(false); rememberDismissal() }}>×</button>
    </aside>
  )
}

export default function Newsletter() {
  const panel = useRef<HTMLElement>(null)
  const inFlight = useRef(false)
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (window.location.hash === '#novidades') panel.current?.scrollIntoView({ block: 'start' })
  }, [])

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (inFlight.current || !form.reportValidity()) return
    const fields = new FormData(form)
    inFlight.current = true
    setBusy(true)
    setError('')
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 12000)
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: fields.get('email'), website: fields.get('website'), consent: fields.has('consent') }),
        signal: controller.signal, redirect: 'error',
      })
      if (res.status === 202 && (await res.json()).success === true) {
        rememberDismissal()
        window.dispatchEvent(new Event('ab-newsletter-requested'))
        setSent(true)
      } else if (res.status === 400) setError('Confira o endereço de e-mail e tente novamente.')
      else if (res.status === 429) setError('Muitas tentativas. Aguarde 10 minutos e tente novamente.')
      else throw new Error()
    } catch {
      setError('Não foi possível solicitar a inscrição agora. Tente novamente mais tarde.')
    } finally {
      window.clearTimeout(timer)
      inFlight.current = false
      setBusy(false)
    }
  }

  return (
    <aside ref={panel} id="novidades" className={styles.box} aria-labelledby="titulo-novidades" tabIndex={-1}>
      <div className={styles.eyebrow}>Boletim da Anjos Brandão</div>
      <h2 id="titulo-novidades">{sent ? 'Falta confirmar seu e-mail' : 'O que muda para sua empresa na Bahia?'}</h2>
      <div role="status" aria-live="polite">
        {sent && <p>Procure a mensagem da Anjos Brandão, abra o link e confirme em até 24 horas. Confira também a pasta de spam.</p>}
      </div>
      {!sent && <p>Acompanhe mudanças no licenciamento ambiental, prazos de renovação e orientações sobre resíduos.</p>}
      {newsletterEnabled && !sent && (
        <form action="/api/newsletter" method="post" onSubmit={submit} aria-busy={busy}>
          <input name="website" autoComplete="off" tabIndex={-1} hidden type="text" aria-hidden="true" />
          <label htmlFor="novidades-email">Seu e-mail</label>
          <div className={styles.row}>
            <input id="novidades-email" type="email" name="email" autoComplete="email" placeholder="voce@empresa.com.br" maxLength={254} required />
            <button type="submit" disabled={busy}>{busy ? 'Solicitando…' : 'Receber novidades'}</button>
          </div>
          <label className={styles.consent}>
            <input type="checkbox" name="consent" required />
            <span>Quero receber por e-mail um resumo semanal, só quando houver novidades. Posso cancelar em qualquer edição.</span>
          </label>
          {error && <p role="alert">{error}</p>}
          <details>
            <summary>Como usamos seu e-mail</summary>
            <p>A Anjos Brandão Soluções Ambientais usa o Resend para confirmar sua inscrição e enviar o boletim.
              O cadastro é separado dos pedidos de orçamento. Para consultar ou excluir seus dados, escreva para{' '}
              <a href="mailto:contato@anjosbrandao.eco.br">contato@anjosbrandao.eco.br</a>.</p>
          </details>
        </form>
      )}
      <a className={styles.rss} href={FEED}>Acompanhar pelo RSS</a>
    </aside>
  )
}
