// Uma luz de lamparina que segue o dedo ou o mouse pela casa escura.
import { useEffect } from 'react'
import { useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { MDiv } from './primitivos'

export function Lanterna() {
  const reduzido = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 60, damping: 18 })
  const sy = useSpring(y, { stiffness: 60, damping: 18 })

  useEffect(() => {
    x.set(window.innerWidth * 0.7)
    y.set(window.innerHeight * 0.35)
    const levar = (px: number, py: number) => {
      x.set(px)
      y.set(py)
    }
    const mouse = (e: PointerEvent) => levar(e.clientX, e.clientY)
    // touchmove continua chegando durante a rolagem; pointermove não.
    const toque = (e: TouchEvent) => {
      const t = e.touches[0]
      if (t) levar(t.clientX, t.clientY)
    }
    window.addEventListener('pointermove', mouse, { passive: true })
    window.addEventListener('pointerdown', mouse, { passive: true })
    window.addEventListener('touchmove', toque, { passive: true })
    return () => {
      window.removeEventListener('pointermove', mouse)
      window.removeEventListener('pointerdown', mouse)
      window.removeEventListener('touchmove', toque)
    }
  }, [x, y])

  if (reduzido) return null
  return (
    <MDiv aria-hidden="true" className="lanterna" style={{ x: sx, y: sy }}>
      <div className="lanterna-luz" />
    </MDiv>
  )
}
