'use client'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Bot, X, ArrowUpRight, SendHorizontal } from 'lucide-react'
import { zap } from '@/lib/studio'

type Msg = { from: 'bot' | 'user'; text: string; cta?: boolean }

const intents: { keys: string[]; answer: string; cta?: boolean }[] = [
  { keys: ['servico', 'faz', 'oferece', 'trabalh'], answer: 'Fazemos sites, aplicativos, IA integrada, chatbots, organização de planilhas e dashboards, edição de vídeo e marketing digital. Toque em um card de serviço para ver o que está incluso.' },
  { keys: [' ia', 'inteligencia', 'gpt', 'artificial', 'assistente'], answer: 'Com IA integrada, criamos assistentes que leem seus documentos, respondem clientes, geram relatórios e automatizam tarefas repetitivas, tudo conectado ao seu site ou sistema.' },
  { keys: ['chatbot', 'bot', 'whatsapp', 'atendimento'], answer: 'Montamos chatbots para WhatsApp e site: respondem dúvidas, coletam pedidos, agendam horários e passam a conversa para uma pessoa quando for preciso.' },
  { keys: ['planilha', 'excel', 'sheets', 'dados', 'dashboard', 'relatorio'], answer: 'Organizamos planilhas: removemos duplicatas, padronizamos datas e nomes, criamos fórmulas e montamos um painel com os números mais importantes. Veja a demo "Antes / Depois" mais acima.' },
  { keys: ['site', 'app', 'aplicativo', 'loja', 'landing'], answer: 'Sites e apps são feitos sob medida, responsivos e com back-end quando precisa (login, banco de dados, painel admin).' },
  { keys: ['orcamento', 'preco', 'valor', 'quanto', 'custa'], answer: 'O valor depende do escopo. Conte ao Edgar o objetivo, o serviço e o prazo que você imagina, e ele envia uma proposta personalizada.', cta: true },
  { keys: ['prazo', 'demora', 'tempo', 'quando'], answer: 'O prazo é definido na proposta, de acordo com o tamanho do projeto. O trabalho é entregue em etapas, com prévias para você acompanhar.' },
  { keys: ['pagamento', 'pagar', 'pix', 'cartao', 'parcel'], answer: 'Não há cobrança neste site. Valores e formas de pagamento são combinados direto com o Edgar na proposta.' },
  { keys: ['conta', 'cadastro', 'login', 'cliente'], answer: 'Não precisa de conta para pedir orçamento. A Área do cliente serve para quem já é cliente acompanhar os dados de contato.' },
  { keys: [' oi', ' ola', 'bom dia', 'boa tarde', 'boa noite'], answer: 'Olá! Pergunte sobre serviços, prazos, orçamento ou como funciona.' },
]

const quick = ['Quais serviços vocês fazem?', 'Como funciona a IA integrada?', 'Vocês organizam planilhas?', 'Quanto custa?']

const normalize = (s: string) => ' ' + s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

function reply(q: string): Msg {
  const n = normalize(q)
  const hit = intents.find(i => i.keys.some(k => n.includes(k)))
  return hit
    ? { from: 'bot', text: hit.answer, cta: hit.cta }
    : { from: 'bot', text: 'Não tenho essa resposta pronta, mas o Edgar responde direto no WhatsApp.', cta: true }
}

export default function Assistant() {
  const [open, setOpen] = useState(false)
  const [typing, setTyping] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([{ from: 'bot', text: 'Olá! Sou o assistente da Qwerty Studio. Como posso ajudar?' }])
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, typing])

  function ask(q: string) {
    const text = q.trim()
    if (!text || typing) return
    setMsgs(m => [...m, { from: 'user', text }])
    setTyping(true)
    setTimeout(() => {
      setMsgs(m => [...m, reply(text)])
      setTyping(false)
    }, 650)
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    ask(input.current?.value ?? '')
    if (input.current) input.current.value = ''
  }

  return (
    <aside className="assistant">
      {open && (
        <section className="chat" aria-label="Assistente do estúdio">
          <header>
            <span className="bot-avatar"><Bot size={17} /></span>
            <div>
              <strong>Assistente Qwerty</strong>
              <small><i /> respostas automáticas</small>
            </div>
            <button aria-label="Fechar assistente" onClick={() => setOpen(false)}><X size={17} /></button>
          </header>
          <div className="messages" ref={list} aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={'msg ' + m.from}>
                <p>{m.text}</p>
                {m.cta && (
                  <a href={zap()} target="_blank" rel="noreferrer">Falar com o Edgar <ArrowUpRight size={13} /></a>
                )}
              </div>
            ))}
            {typing && <div className="msg bot typing" aria-label="Digitando"><span /><span /><span /></div>}
            {msgs.length === 1 && (
              <div className="quick">
                {quick.map(q => <button key={q} onClick={() => ask(q)}>{q}</button>)}
              </div>
            )}
          </div>
          <form onSubmit={submit}>
            <input ref={input} autoFocus placeholder="Escreva sua pergunta…" aria-label="Sua pergunta" maxLength={200} />
            <button aria-label="Enviar"><SendHorizontal size={17} /></button>
          </form>
        </section>
      )}
      <button className="chat-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={18} /> : <Bot size={18} />}
        <span>{open ? 'Fechar' : 'Assistente'}</span>
      </button>
    </aside>
  )
}
