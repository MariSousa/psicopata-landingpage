// A voz da Sirin: cada palavra acende conforme a leitura avança com a rolagem.
import { useRef } from 'react'
import { useReducedMotion, useTransform, type MotionValue } from 'framer-motion'
import { MSpan, useRolagem } from './primitivos'

function Palavra({
  texto,
  p,
  de,
  ate,
}: {
  texto: string
  p: MotionValue<number>
  de: number
  ate: number
}) {
  const opacidade = useTransform(p, [de, ate], [0.1, 1])
  const desfoque = useTransform(p, [de, ate], ['blur(4px)', 'blur(0px)'])
  return <MSpan style={{ opacity: opacidade, filter: desfoque }}>{texto} </MSpan>
}

function Linha({ texto }: { texto: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduzido = useReducedMotion()
  const { scrollYProgress } = useRolagem({ target: ref, offset: ['start 0.96', 'start 0.66'] })
  const palavras = texto.split(' ')
  return (
    <p ref={ref} className="fala">
      {reduzido
        ? texto
        : palavras.map((palavra, i) => (
            <Palavra
              key={`${palavra}-${i}`}
              texto={palavra}
              p={scrollYProgress}
              de={(i / palavras.length) * 0.75}
              ate={(i / palavras.length) * 0.75 + 0.25}
            />
          ))}
    </p>
  )
}

export function Fala({ linhas, className = '' }: { linhas: string[]; className?: string }) {
  return (
    <div className={`space-y-5 ${className}`}>
      {linhas.map((l) => (
        <Linha key={l} texto={l} />
      ))}
    </div>
  )
}
