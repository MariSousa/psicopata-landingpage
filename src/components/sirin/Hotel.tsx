// 2. Ela apresenta o hotel: uma cena fixa em que cada ambiente nasce do escuro.
import { useRef, useState } from 'react'
import { useMotionValueEvent, useReducedMotion } from 'framer-motion'
import { Fusao } from './Emerge'
import { Secao, useRolagem } from './primitivos'

const CENAS = [
  {
    m: 'villa',
    d: 'entrada',
    pos: '50% 60%',
    nome: 'Golden Teak',
    fala: 'Foi do meu avô. Agora é meu.',
  },
  {
    m: 'recepcao',
    d: 'lobby',
    pos: '60% 50%',
    nome: 'A recepção',
    fala: 'Quer um mapa do mercado noturno? A menina do balcão explica.',
  },
  {
    m: 'corredor-templo',
    d: 'corredor-templo',
    pos: '30% 50%',
    nome: 'Os corredores',
    fala: 'Três andares em volta de um pátio. Quando chove, ele pinga a noite inteira.',
  },
]

export function Hotel() {
  const ref = useRef<HTMLDivElement>(null)
  const reduzido = useReducedMotion()
  const [cena, setCena] = useState(0)
  const { scrollYProgress } = useRolagem({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v: number) => {
    setCena(Math.min(CENAS.length - 1, Math.max(0, Math.floor(v * CENAS.length))))
  })

  return (
    <div ref={ref} className={reduzido ? '' : 'h-[330svh]'}>
      <Secao
        id="golden-teak"
        nome="panoramicas_golden_teak"
        rotulo="O hotel"
        className={
          reduzido ? 'overflow-hidden' : 'sticky top-0 h-[100svh] min-h-[600px] overflow-hidden'
        }
      >
        {CENAS.map((c, i) => (
          <div
            key={c.m}
            aria-hidden={!reduzido && i !== cena}
            className={
              reduzido
                ? 'relative h-[100svh] min-h-[600px]'
                : `cena absolute inset-0 ${i === cena ? 'cena-viva' : ''}`
            }
          >
            <div className="cena-foto absolute inset-x-[-8%] top-0 h-[84%] min-[900px]:inset-x-0 min-[900px]:h-full">
              <Fusao
                src={`/imagens/s/${c.m}.webp`}
                srcDesktop={`/imagens/s/${c.d}.webp`}
                alt={c.nome}
                posicao={c.pos}
                posicaoDesktop="50% 50%"
                className="h-full w-full"
              />
            </div>
            <div className="cena-texto absolute inset-x-0 bottom-0 px-6 pb-14 text-center [text-shadow:0_2px_20px_#0c0a08]">
              <h2 className="titulo-gigante text-[clamp(3rem,13.5vw,9rem)]">{c.nome}</h2>
              <p className="fala mx-auto mt-4 max-w-[620px]">{c.fala}</p>
            </div>
          </div>
        ))}
      </Secao>
    </div>
  )
}
