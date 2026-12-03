const steps = [
  ['I', 'Conversa inicial', 'Descreva seu objetivo e suas referências pelo WhatsApp.'],
  ['II', 'Orçamento sob medida', 'Receba uma proposta com escopo, prazo e condições de pagamento.'],
  ['III', 'Criação e entrega', 'Com a proposta aprovada, alinhamos as etapas de criação e revisão.'],
]

export default function Process() {
  return (
    <section id="processo" className="wrap section">
      <header className="section-head">
        <p className="eyebrow">03 — Processo</p>
        <h2>Três etapas até a entrega.</h2>
      </header>
      <ol className="timeline">
        {steps.map(([n, t, d]) => (
          <li key={t}>
            <span className="node">{n}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
