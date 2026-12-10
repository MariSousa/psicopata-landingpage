// Fio dourado no alto: quanto da visita já foi percorrido.
import { useScroll, useSpring } from 'framer-motion'
import { MDiv } from './primitivos'

export function Progresso() {
  const { scrollYProgress } = useScroll()
  const largura = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <MDiv aria-hidden="true" className="progresso" style={{ scaleX: largura }} />
}
