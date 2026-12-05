// Chuva fina em canvas sobre a primeira tela. Pausa fora da vista e respeita
// "reduzir movimento".
import { useEffect, useRef } from 'react'

export function Chuva() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let w = 0
    let h = 0
    let quadro = 0
    let visivel = true
    let gotas: { x: number; y: number; l: number; v: number }[] = []
    const medir = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      gotas = Array.from({ length: Math.min(110, Math.round(w / 9)) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        l: 10 + Math.random() * 22,
        v: 6 + Math.random() * 7,
      }))
    }
    const desenhar = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.strokeStyle = 'rgba(242,234,219,0.16)'
      ctx.lineWidth = 1
      ctx.beginPath()
      for (const g of gotas) {
        ctx.moveTo(g.x, g.y)
        ctx.lineTo(g.x - g.l * 0.12, g.y + g.l)
        g.y += g.v
        g.x -= g.v * 0.12
        if (g.y > h) {
          g.y = -g.l
          g.x = Math.random() * (w + 60)
        }
      }
      ctx.stroke()
      quadro = visivel ? requestAnimationFrame(desenhar) : 0
    }
    medir()
    const obs = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting
      if (visivel && !quadro) quadro = requestAnimationFrame(desenhar)
    })
    obs.observe(canvas)
    window.addEventListener('resize', medir)
    return () => {
      obs.disconnect()
      window.removeEventListener('resize', medir)
      cancelAnimationFrame(quadro)
    }
  }, [])
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
