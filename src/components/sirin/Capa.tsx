// Capa que sai do escuro, inclina com o toque ou o mouse e recebe um reflexo.
import React, { useRef } from 'react'
import {
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { LinkAmazon, MDiv, useRolagem } from './primitivos'

export function Capa() {
  const ref = useRef<HTMLDivElement>(null)
  const reduzido = useReducedMotion()
  const { scrollYProgress } = useRolagem({ target: ref, offset: ['start end', 'center center'] })
  const opacidade = useTransform(scrollYProgress, [0.1, 0.9], [0, 1])
  const subida = useTransform(scrollYProgress, [0, 1], [90, 0])
  const giroEntrada = useTransform(scrollYProgress, [0.2, 1], [-28, 0])

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 140, damping: 16 })
  const sy = useSpring(py, { stiffness: 140, damping: 16 })
  const rotateY = useTransform([giroEntrada, sx], ([g, x]: number[]) => g + x * 22)
  const rotateX = useTransform(sy, (v: number) => v * -16)
  const brilhoX = useTransform([scrollYProgress, sx], ([p, x]: number[]) => p * 120 - 10 + x * 70)
  const reflexo = useMotionTemplate`linear-gradient(105deg, transparent calc(${brilhoX}% - 22%), rgba(255,226,170,.28) ${brilhoX}%, transparent calc(${brilhoX}% + 22%))`

  const inclinar = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const soltar = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <div
      ref={ref}
      className="relative mx-auto mt-6 w-[min(86vw,440px)] [perspective:1100px]"
      onPointerMove={inclinar}
      onPointerLeave={soltar}
      onPointerCancel={soltar}
    >
      <MDiv style={reduzido ? undefined : { opacity: opacidade, y: subida, rotateX, rotateY }}>
        <LinkAmazon
          meta={{
            buttonId: 'amazon_capa',
            position: 5,
            section: 'revelacao_livro',
            label: 'Capa do livro',
          }}
          ariaLabel="Abrir Psicopata na Amazon"
          className="fusao-capa-h block"
        >
          <div className="fusao-capa-v relative">
            <img
              src="/imagens/s/capa.webp"
              alt="Capa do livro Psicopata"
              width={720}
              height={1080}
              loading="lazy"
              className="h-auto w-full"
            />
            {reduzido ? null : (
              <MDiv
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 mix-blend-screen"
                style={{ background: reflexo }}
              />
            )}
          </div>
        </LinkAmazon>
      </MDiv>
    </div>
  )
}
