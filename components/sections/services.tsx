'use client'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowUpRight, ArrowRight, X, Check } from 'lucide-react'
import { services, zap, type Visual } from '@/lib/studio'

function ServiceVisual({ kind }: { kind: Visual }) {
  switch (kind) {
    case 'ai':
      return (
        <div className="v-ai">
          <p className="v-prompt"><b>›</b> Resuma as vendas da semana e sugira uma ação</p>
          <p className="v-out">Vendas <b>+18%</b> na semana. Tortas lideram; reforce o estoque para sábado.</p>
          <div className="v-answer">
            <span style={{ '--w': '92%' } as CSSProperties} />
            <span style={{ '--w': '78%' } as CSSProperties} />
            <span style={{ '--w': '64%' } as CSSProperties} />
          </div>
          <div className="v-chips"><i>docs.pdf</i><i>vendas.xlsx</i><i>crm</i></div>
        </div>
      )
    case 'chat':
      return (
        <div className="v-chat">
          <p className="in">Vocês entregam hoje?</p>
          <p className="out">Sim! Até as 18h. Quer que eu reserve?</p>
          <p className="in">Quero 2 👍</p>
        </div>
      )
    case 'sheet':
      return (
        <div className="v-sheet">
          {Array.from({ length: 5 }, (_, r) => (
            <div key={r} className={r === 0 ? 'head' : ''}>
              {Array.from({ length: 4 }, (_, c) => <span key={c} />)}
            </div>
          ))}
          <i className="scan" />
        </div>
      )
    case 'app':
      return <div className="v-app"><span /><span /><span /><span /></div>
    case 'web':
      return <div className="v-web"><header><i /><i /><i /></header><span /><span /><span /></div>
    case 'video':
      return <div className="v-video"><span /><span /><span /><i /></div>
    case 'mkt':
      return <div className="v-mkt">{[30, 45, 38, 62, 55, 80, 92].map((h, i) => <span key={i} style={{ height: h + '%', animationDelay: i * 0.08 + 's' }} />)}</div>
  }
}

export default function Services() {
  const [sel, setSel] = useState(0)
  const modal = useRef<HTMLDialogElement>(null)
  const grid = useRef<HTMLDivElement>(null)
  const s = services[sel]

  // Pausa as animações dos cards que estão fora da tela
  useEffect(() => {
    const tiles = grid.current?.querySelectorAll<HTMLElement>('.tile')
    if (!tiles) return
    const io = new IntersectionObserver(entries =>
      entries.forEach(e => e.target.toggleAttribute('data-on', e.isIntersecting)),
    )
    tiles.forEach(t => io.observe(t))
    return () => io.disconnect()
  }, [])

  return (
    <section className="wrap section" id="servicos">
      <header className="section-head">
        <p className="eyebrow">01 — Capacidades</p>
        <h2>Tudo que seu negócio precisa para operar no digital.</h2>
        <p>Do site ao assistente de IA: um só parceiro técnico, do primeiro rascunho ao deploy.</p>
      </header>
      <div className="bento" ref={grid}>
        {services.map((sv, i) => (
          <button
            key={sv.code}
            className={'tile tile-' + sv.size}
            onClick={() => {
              setSel(i)
              modal.current?.showModal()
            }}
          >
            <div className="tile-visual" aria-hidden="true">
              <ServiceVisual kind={sv.visual} />
            </div>
            <div className="tile-body">
              <div className="tile-meta">
                <sv.icon size={18} />
                <small>{sv.code}</small>
                {sv.tag && <em>{sv.tag}</em>}
              </div>
              <h3>{sv.title}</h3>
              <p>{sv.desc}</p>
              <span className="tile-more">Detalhes <ArrowUpRight size={15} /></span>
            </div>
          </button>
        ))}
      </div>

      <dialog ref={modal} onClick={e => e.target === modal.current && modal.current?.close()} aria-labelledby="service-title">
        <div className="dialog-head">
          <small>{String(sel + 1).padStart(2, '0')} / {s.code}</small>
          <button aria-label="Fechar detalhes" onClick={() => modal.current?.close()}><X size={18} /></button>
        </div>
        <s.icon className="dialog-icon" size={28} />
        <h2 id="service-title">{s.title}</h2>
        <p>{s.detail}</p>
        <ul className="deliverables">
          {s.deliverables.map(d => <li key={d}><Check size={15} />{d}</li>)}
        </ul>
        <div className="chips">{s.stack.map(t => <span key={t}>{t}</span>)}</div>
        <p className="note">Valor e prazo são definidos depois de entendermos o escopo.</p>
        <a className="btn primary block" href={zap(s.title)} target="_blank" rel="noreferrer">
          Pedir orçamento <ArrowRight size={17} />
        </a>
      </dialog>
    </section>
  )
}
