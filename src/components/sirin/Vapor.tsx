// Vapor do chá desenhado em canvas; engrossa quando o visitante aceita a oferta.
import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

interface Fio {
  x: number
  y: number
  vida: number
  duracao: number
  raio: number
  fase: number
}

export function Vapor({ forte, className = '' }: { forte: boolean; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const forca = useRef(forte)
  const reduzido = useReducedMotion()
  forca.current = forte

  useEffect(() => {
    const tela = ref.current
    const ctx = tela?.getContext('2d')
    if (!tela || !ctx || reduzido) return
    let w = 0
    let h = 0
    let quadro = 0
    let antes = 0
    const fios: Fio[] = []
    const medir = () => {
      w = tela.width = tela.offsetWidth
      h = tela.height = tela.offsetHeight
    }
    const nascer = (): Fio => ({
      x: w / 2 + (Math.random() - 0.5) * Math.min(w * 0.35, 260),
      y: h * 0.92,
      vida: 0,
      duracao: 3.5 + Math.random() * 2.5,
      raio: 14 + Math.random() * 18,
      fase: Math.random() * 6.28,
    })
    const pintar = (t: number) => {
      const dt = Math.min((t - antes) / 1000, 0.05)
      antes = t
      ctx.clearRect(0, 0, w, h)
      const alvo = forca.current ? 46 : 20
      if (fios.length < alvo && Math.random() < (forca.current ? 0.5 : 0.16)) fios.push(nascer())
      for (let i = fios.length - 1; i >= 0; i--) {
        const f = fios[i]
        f.vida += dt
        const k = f.vida / f.duracao
        if (k >= 1) {
          fios.splice(i, 1)
          continue
        }
        const x = f.x + Math.sin(f.fase + f.vida * 1.4) * 26 * k
        const y = f.y - k * h * 0.85
        const r = f.raio * (1 + k * 2.2)
        const a = Math.sin(k * Math.PI) * (forca.current ? 0.085 : 0.06)
        const g = ctx.createRadialGradient(x, y, 0, x, y, r)
        g.addColorStop(0, `rgba(242,234,219,${a})`)
        g.addColorStop(1, 'rgba(242,234,219,0)')
        ctx.fillStyle = g
        ctx.fillRect(x - r, y - r, r * 2, r * 2)
      }
      quadro = requestAnimationFrame(pintar)
    }
    medir()
    const olho = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(quadro)
      if (e.isIntersecting) {
        antes = performance.now()
        quadro = requestAnimationFrame(pintar)
      }
    })
    olho.observe(tela)
    window.addEventListener('resize', medir)
    return () => {
      cancelAnimationFrame(quadro)
      olho.disconnect()
      window.removeEventListener('resize', medir)
    }
  }, [reduzido])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} />
}
