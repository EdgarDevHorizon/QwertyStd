'use client'
import { useEffect, useState } from 'react'
import { ArrowUpRight, UserRound, Menu, X } from 'lucide-react'
import { nav, zap } from '@/lib/studio'
import Hero from './sections/hero'
import Services from './sections/services'
import Lab from './sections/lab'
import Process from './sections/process'
import Contact from './sections/contact'

export function Logo() {
  return (
    <a className="brand" href="/#inicio" aria-label="Qwerty Studio and Design, início">
      <svg className="brand-mark" width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="24" height="24" rx="3" />
        <rect x="8.5" y="8.5" width="11" height="11" rx="1.5" />
        <path d="M2.8 2.8 8.9 8.9M25.2 2.8l-6.1 6.1M2.8 25.2l6.1-6.1M25.2 25.2l-6.1-6.1" />
      </svg>
      QWERTY<span>studio and design</span>
    </a>
  )
}

function Clock() {
  const [now, setNow] = useState<string | null>(null)
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Fortaleza', hour: '2-digit', minute: '2-digit', second: '2-digit' })
    const tick = () => setNow(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return <span className="clock" suppressHydrationWarning>{now ?? '--:--:--'} BRT</span>
}

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const els = ids.map(id => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return active
}

const ids = nav.map(([, id]) => id)

export default function Studio() {
  const [menu, setMenu] = useState(false)
  const active = useActiveSection(ids)

  return (
    <>
      <a className="skip" href="#servicos">Pular para o conteúdo</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <Logo />
          <nav id="main-nav" className={menu ? 'open' : ''} aria-label="Navegação principal">
            {nav.map(([label, id], i) => (
              <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined} onClick={() => setMenu(false)}>
                <small>0{i + 1}</small>
                {label}
              </a>
            ))}
            <a className="nav-cta" href={zap()} target="_blank" rel="noreferrer">
              Iniciar projeto <ArrowUpRight size={15} />
            </a>
          </nav>
          <div className="head-actions">
            <span className="status">
              <i /> online · <Clock />
            </span>
            <a className="client-link" href="/cliente" aria-label="Área do cliente">
              <UserRound size={15} />
              <span>Cliente</span>
            </a>
            <button className="menu" aria-label="Abrir menu" aria-controls="main-nav" aria-expanded={menu} onClick={() => setMenu(!menu)}>
              {menu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
      <main>
        <Hero />
        <Services />
        <Lab />
        <Process />
        <Contact />
      </main>
      <footer className="wrap footer">
        <Logo />
        <small>© {new Date().getFullYear()} Qwerty Studio and Design · Estúdio digital independente</small>
        <a href="#inicio" className="to-top">Voltar ao topo ↑</a>
      </footer>
    </>
  )
}
