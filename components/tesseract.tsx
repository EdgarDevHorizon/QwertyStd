'use client'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '@/lib/use-reduced-motion'

type V4 = [number, number, number, number]

// 16 vértices de um hipercubo (±1 em x, y, z, w)
const verts: V4[] = Array.from({ length: 16 }, (_, i) => [0, 1, 2, 3].map(b => ((i >> b) & 1 ? 1 : -1)) as V4)
// arestas: vértices que diferem em exatamente uma coordenada
const edges: [number, number][] = []
for (let i = 0; i < 16; i++) for (let b = 0; b < 4; b++) { const j = i ^ (1 << b); if (i < j) edges.push([i, j]) }

function rot(v: V4, a: number, b: number, c: number): V4 {
  let [x, y, z, w] = v
  // plano XW
  ;[x, w] = [x * Math.cos(a) - w * Math.sin(a), x * Math.sin(a) + w * Math.cos(a)]
  // plano YZ
  ;[y, z] = [y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]
  // plano ZW
  ;[z, w] = [z * Math.cos(c) - w * Math.sin(c), z * Math.sin(c) + w * Math.cos(c)]
  return [x, y, z, w]
}

export default function Tesseract() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const t = useRef(0.6)

  useEffect(() => {
    const cv = canvas.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    let raf = 0
    let last = performance.now()
    let visible = true
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const frameMs = coarse ? 1000 / 30 : 1000 / 60
    let acc = 0

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 2)
      cv.width = cv.clientWidth * dpr
      cv.height = cv.clientHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const ro = new ResizeObserver(() => { size(); draw() })
    ro.observe(cv)

    function draw() {
      const W = cv!.clientWidth, H = cv!.clientHeight
      const s = Math.min(W, H) * 0.78
      const k = t.current
      ctx!.clearRect(0, 0, W, H)

      const pts = verts.map(v => {
        const [x, y, z, w] = rot(v, k * 0.55, k * 0.3, k * 0.22)
        const f4 = 1 / (2.6 - w) // 4D → 3D
        let X = x * f4, Y = y * f4, Z = z * f4
        ;[Y, Z] = [Y * Math.cos(0.42) - Z * Math.sin(0.42), Y * Math.sin(0.42) + Z * Math.cos(0.42)] // inclinação
        const f3 = 1 / (3.4 - Z) // 3D → 2D
        return { x: W / 2 + X * f3 * s, y: H / 2 + Y * f3 * s, d: Z, w }
      })

      ctx!.lineCap = 'round'
      // Brilho barato: um traço largo e translúcido por baixo, em vez de shadowBlur (muito pesado no celular)
      for (const pass of [0, 1]) {
        for (const [i, j] of edges) {
          const a = pts[i], b = pts[j]
          const outer = verts[i][3] === 1 && verts[j][3] === 1
          const inner = verts[i][3] === -1 && verts[j][3] === -1
          const depth = Math.max(0.25, Math.min(1, 0.65 + (a.d + b.d) * 0.35))
          if (pass === 0) {
            if (!outer && !inner) continue
            ctx!.strokeStyle = `rgba(58,120,255,${0.16 * depth})`
            ctx!.lineWidth = outer ? 7 : 5
          } else {
            ctx!.strokeStyle = outer ? `rgba(120,200,255,${depth})` : inner ? `rgba(70,130,255,${depth})` : `rgba(90,150,255,${depth * 0.45})`
            ctx!.lineWidth = outer ? 1.8 : 1.2
          }
          ctx!.beginPath()
          ctx!.moveTo(a.x, a.y)
          ctx!.lineTo(b.x, b.y)
          ctx!.stroke()
        }
      }
      for (const p of pts) {
        ctx!.fillStyle = p.w > 0 ? '#bfe6ff' : '#6aa0ff'
        ctx!.beginPath()
        ctx!.arc(p.x, p.y, p.w > 0 ? 2.6 : 2, 0, Math.PI * 2)
        ctx!.fill()
      }
    }

    const loop = (now: number) => {
      const dt = Math.min(now - last, 50)
      last = now
      acc += dt
      if (acc >= frameMs) {
        t.current += acc / 1000
        acc = 0
        draw()
      }
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      cancelAnimationFrame(raf)
      if (reduced || paused || !visible || document.hidden) return
      last = performance.now()
      raf = requestAnimationFrame(loop)
    }
    // Só anima quando o tesseract está na tela e a aba está ativa
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start() })
    io.observe(cv)
    document.addEventListener('visibilitychange', start)
    size()
    draw()
    start()
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', start)
    }
  }, [reduced, paused])

  return (
    <div className="tesseract">
      <div className="tesseract-glow" aria-hidden="true" />
      <div className="tesseract-ring" aria-hidden="true" />
      <canvas ref={canvas} role="img" aria-label="Tesseract, um hipercubo em quatro dimensões, girando" />
      <span className="fig-tag top">FIG. 01 — TESSERACT 4D</span>
      <span className="fig-tag bottom">16 vértices · 32 arestas</span>
      {!reduced && (
        <button type="button" className="fig-pause" onClick={() => setPaused(!paused)} aria-label={paused ? 'Retomar animação' : 'Pausar animação'}>
          {paused ? '▷ Retomar' : 'Ⅱ Pausar'}
        </button>
      )}
    </div>
  )
}
