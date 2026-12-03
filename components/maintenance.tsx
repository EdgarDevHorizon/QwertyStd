import { Logo } from '@/components/studio'
import { zap } from '@/lib/studio'

export function Maintenance() {
  return (
    <main className="auth-page">
      <Logo />
      <section className="account">
        <small>PORTAL / EM BREVE</small>
        <h1>Área do cliente</h1>
        <p>Estamos finalizando a Área do cliente. Enquanto isso, fale com o Edgar pelo WhatsApp.</p>
        <a className="primary" target="_blank" rel="noreferrer" href={zap()}>Falar no WhatsApp</a>
      </section>
      <a className="text-link" href="/">← Voltar ao site</a>
    </main>
  )
}
