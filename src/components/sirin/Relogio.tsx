// Os onze minutos correm diante do visitante.
import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

const dois = (n: number) => String(n).padStart(2, '0')

export function Relogio() {
  const ref = useRef<HTMLParagraphElement>(null)
  const visto = useInView(ref, { once: true, amount: 1 })
  const reduzido = useReducedMotion()
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    if (!visto || reduzido) return
    const corrida = animate(0, 660, {
      duration: 4.2,
      ease: [0.45, 0, 0.2, 1],
      onUpdate: (v: number) => setSegundos(Math.round(v)),
    })
    return () => corrida.stop()
  }, [visto, reduzido])

  const total = reduzido ? 660 : segundos
  return (
    <p ref={ref} aria-hidden="true" className={`relogio ${total === 660 ? 'relogio-fim' : ''}`}>
      {dois(Math.floor(total / 60))}:{dois(total % 60)}
    </p>
  )
}
