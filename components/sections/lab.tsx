'use client'
import { useMemo, useState } from 'react'
import { TriangleAlert } from 'lucide-react'

// Exemplo fictício: o tipo de planilha que chega de um pequeno comércio.
const raw = [
  ['01/03', 'maria silva', 'Bolo de pote', 'R$ 12'],
  ['2026-03-01', 'MARIA SILVA', 'bolo de pote', '12,00'],
  ['2/3', 'João P.', 'Torta  ', '45'],
  ['', 'ana', 'Brigadeiro (cx)', 'R$30,0'],
  ['03.03.26', 'Carlos Lima', 'TORTA', '45.00'],
  ['04/03', 'joão p.', 'Bolo de pote', 'R$ 12,00'],
]

type Row = { date: string | null; client: string; product: string; value: number }

const clean: Row[] = [
  { date: '01/03/2026', client: 'Maria Silva', product: 'Bolo de pote', value: 12 },
  { date: '02/03/2026', client: 'João P.', product: 'Torta', value: 45 },
  { date: null, client: 'Ana', product: 'Brigadeiro (caixa)', value: 30 },
  { date: '03/03/2026', client: 'Carlos Lima', product: 'Torta', value: 45 },
  { date: '04/03/2026', client: 'João P.', product: 'Bolo de pote', value: 12 },
]

const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function Lab() {
  const [after, setAfter] = useState(true)

  const kpi = useMemo(() => {
    const total = clean.reduce((a, r) => a + r.value, 0)
    const byProduct = clean.reduce<Record<string, number>>((a, r) => ((a[r.product] = (a[r.product] ?? 0) + r.value), a), {})
    const [top, topValue] = Object.entries(byProduct).sort((a, b) => b[1] - a[1])[0]
    return { total, avg: total / clean.length, top, topShare: Math.round((topValue / total) * 100), byProduct }
  }, [])

  const max = Math.max(...Object.values(kpi.byProduct))

  return (
    <section id="lab" className="lab">
      <div className="wrap section">
        <header className="section-head">
          <p className="eyebrow">02 — Demo ao vivo</p>
          <h2>Da planilha bagunçada ao painel em segundos.</h2>
          <p>Um exemplo do serviço de dados: duplicatas removidas, datas e nomes padronizados e indicadores calculados automaticamente.</p>
        </header>

        <div className="lab-panel">
          <div className="lab-toolbar">
            <div className="toggle" role="tablist" aria-label="Ver planilha">
              <button role="tab" aria-selected={!after} onClick={() => setAfter(false)}>Antes</button>
              <button role="tab" aria-selected={after} onClick={() => setAfter(true)}>Depois</button>
            </div>
            <small>{after ? '1 duplicata removida · 5 datas padronizadas · 1 alerta' : '6 linhas · formatos misturados'}</small>
          </div>

          {after ? (
            <div className="lab-after">
              <div className="kpis">
                <div><small>Faturamento</small><strong>{brl(kpi.total)}</strong></div>
                <div><small>Ticket médio</small><strong>{brl(kpi.avg)}</strong></div>
                <div><small>Mais vendido</small><strong>{kpi.top}</strong><em>{kpi.topShare}% da receita</em></div>
              </div>
              <div className="lab-split">
                <div className="table-wrap">
                  <table>
                    <thead><tr><th>Data</th><th>Cliente</th><th>Produto</th><th className="num">Valor</th></tr></thead>
                    <tbody>
                      {clean.map((r, i) => (
                        <tr key={i}>
                          <td>{r.date ?? <span className="flag"><TriangleAlert size={13} /> revisar</span>}</td>
                          <td>{r.client}</td>
                          <td>{r.product}</td>
                          <td className="num">{brl(r.value)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="bars" aria-label="Receita por produto">
                  {Object.entries(kpi.byProduct).map(([p, v]) => (
                    <div key={p}>
                      <span>{p}</span>
                      <div><i style={{ width: (v / max) * 100 + '%' }} /></div>
                      <b>{brl(v)}</b>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="table-wrap messy">
              <table>
                <thead><tr><th>data</th><th>cliente</th><th>produto</th><th>valor</th></tr></thead>
                <tbody>
                  {raw.map((r, i) => (
                    <tr key={i} className={i === 1 ? 'dup' : ''}>
                      {r.map((c, j) => <td key={j}>{c || <span className="empty">vazio</span>}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
