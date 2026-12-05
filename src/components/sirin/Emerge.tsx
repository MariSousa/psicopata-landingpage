// Fotos sem borda: duas máscaras cruzadas apagam os quatro lados, e a rolagem
// faz a imagem sair do escuro e voltar para ele.
import React, { useRef } from 'react'
import { useReducedMotion, useTransform } from 'framer-motion'
import { MDiv, useRolagem } from './primitivos'

export function Fusao({
  src,
  srcDesktop,
  alt,
  posicao = '50% 50%',
  posicaoDesktop,
  prioridade = false,
  className = '',
}: {
  src: string
  srcDesktop?: string
  alt: string
  posicao?: string
  posicaoDesktop?: string
  prioridade?: boolean
  className?: string
}) {
  return (
    <div className={`fusao-h ${className}`}>
      <div className="fusao-v h-full w-full">
        <picture>
          {srcDesktop ? <source media="(min-width: 900px)" srcSet={srcDesktop} /> : null}
          <img
            src={src}
            alt={alt}
            loading={prioridade ? 'eager' : 'lazy'}
            decoding="async"
            className="foto h-full w-full object-cover"
            style={
              { '--pos': posicao, '--pos-d': posicaoDesktop ?? posicao } as React.CSSProperties
            }
          />
        </picture>
      </div>
    </div>
  )
}

export function Emerge({
  className = '',
  ...foto
}: React.ComponentProps<typeof Fusao> & { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduzido = useReducedMotion()
  const { scrollYProgress: p } = useRolagem({ target: ref, offset: ['start end', 'end start'] })
  const opacidade = useTransform(p, [0.04, 0.36, 0.72, 0.98], [0, 1, 1, 0.1])
  const escala = useTransform(p, [0, 0.5, 1], [1.14, 1.03, 1])
  return (
    <div ref={ref} className={className}>
      <MDiv
        className="h-full w-full"
        style={reduzido ? undefined : { opacity: opacidade, scale: escala }}
      >
        <Fusao {...foto} className="h-full w-full" />
      </MDiv>
    </div>
  )
}
