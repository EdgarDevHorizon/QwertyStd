'use client'
import { useRef, type PointerEvent } from 'react'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import { stack, zap } from '@/lib/studio'
import Tesseract from '@/components/tesseract'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const move = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', e.clientX - r.left + 'px')
    el.style.setProperty('--my', e.clientY - r.top + 'px')
  }

  return (
    <section id="inicio" className="hero" ref={ref} onPointerMove={move}>
      <div className="hero-grid" aria-hidden="true" />
      <div className="wrap hero-in">
        <div className="hero-copy">
          <p className="badge"><span>v2</span> Estúdio digital para marcas modernas</p>
          <h1>
            Qwerty Studio
            <br />
            <em>and Design.</em>
          </h1>
          <p className="lead">
            Aplicativos, sites, IA integrada, chatbots, planilhas, vídeos e marketing digital. Tecnologia e criatividade para
            transformar sua visão em realidade.
          </p>
          <div className="actions">
            <a className="btn primary" href={zap()} target="_blank" rel="noreferrer">
              Solicitar orçamento <ArrowUpRight size={18} />
            </a>
            <a className="btn ghost" href="#servicos">
              Explorar serviços <ArrowDown size={16} />
            </a>
          </div>
          <dl className="specs">
            <div><dt>Frentes</dt><dd>07 serviços</dd></div>
            <div><dt>Projetos</dt><dd>100% sob medida</dd></div>
            <div><dt>WhatsApp</dt><dd>Resposta em 24h</dd></div>
          </dl>
        </div>
        <Tesseract />
      </div>
      <div className="marquee" aria-label="Ferramentas que usamos">
        <div className="marquee-track">
          {[...stack, ...stack].map((s, i) => (
            <span key={i} aria-hidden={i >= stack.length}>{s}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
