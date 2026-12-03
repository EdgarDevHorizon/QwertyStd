import { ArrowUpRight } from 'lucide-react'
import { zap } from '@/lib/studio'

const contacts = [
  ['WhatsApp', '(98) 92004-4942', zap()],
  ['Instagram', '@qwertystudiodesign', 'https://www.instagram.com/qwertystudiodesign'],
  ['LinkedIn', 'Edgar Viana Silva', 'https://www.linkedin.com/in/edgarvianasilva'],
] as const

export default function Contact() {
  return (
    <section id="contato" className="wrap section">
      <div className="cta">
        <div>
          <p className="eyebrow">04 — Contato</p>
          <h2>Vamos <em>conversar?</em></h2>
          <p>Fale com o Edgar para definir seu projeto. Não há cobrança pelo site.</p>
          <a className="btn primary" href={zap()} target="_blank" rel="noreferrer">
            Chamar no WhatsApp <ArrowUpRight size={18} />
          </a>
        </div>
        <ul className="contacts">
          {contacts.map(([label, text, url]) => (
            <li key={label}>
              <a href={url} target="_blank" rel="noreferrer">
                <small>{label}</small>
                <span>{text}</span>
                <ArrowUpRight size={18} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
