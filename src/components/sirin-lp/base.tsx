// Primitivos das seções da landing /sirin (comercial). Estilo alinhado ao Hero
// aprovado: preto #100d0a, marfim #f2eadb, dourado #c6a46b, vinho #5c1a24,
// serif Cormorant + sans Manrope. Sem narrativa em 1ª pessoa e sem diálogos.
import React, { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { registerBehaviorSection } from '@/lib/behaviorTracking'
import { LandingImg } from '@/components/landing/LandingImg'
import { LANDING_IMAGES, type LandingImageKey } from '@/landing-images'

// URL do backend (mesma variável do Hero aprovado): as fotos oficiais seguem
// pelo proxy do backend (hook landing_imagem.js) — download do Drive no 1º
// acesso, cache em banco depois. A capa ('capa') e a personagem ('sirinLp')
// nunca são recriadas nem substituídas por outra imagem.
const PB = import.meta.env.VITE_POCKETBASE_URL ?? ''
const IMG = (name: string) => `${PB}/backend/v1/landing-imagem?name=${name}`

export const IMAGEM_SIRIN = IMG('sirinLp')
// Segunda foto oficial da Sirin — usada na seção 02 "Quem é Sirin Wongsakul?".
export const IMAGEM_SIRIN_FOTO2 = IMG('sirinFoto2')
export const IMAGEM_DOCUMENTOS = IMG('documentos')
export const IMAGEM_CAPA = IMG('capa')
export const IMAGEM_CHEGADA_CARTER = IMG('chegadaCarter')
export const IMAGEM_CORREDOR = IMG('corredorTemplo')
export const IMAGEM_LOBBY = IMG('lobby')
export const IMAGEM_LIVRO_HOSPEDES = IMG('livroHospedes')
export const IMAGEM_ESCRITORIO = IMG('escritorio')
export const IMAGEM_CHA_ORQUIDEAS = IMG('chaOrquideas')

type MProps = Record<string, unknown> & { children?: React.ReactNode }
export const MDiv = motion.div as unknown as React.FC<MProps>

const EASE = [0.16, 1, 0.3, 1] as const

// Entrada on-scroll (respeita prefers-reduced-motion).
export function Surge({
  children,
  className = '',
  delay = 0,
  y = 26,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  const reduzido = useReducedMotion()
  if (reduzido) return <div className={className}>{children}</div>
  return (
    <MDiv
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </MDiv>
  )
}

// Seção rastreada (section_viewed, 1ª exposição por sessão) — mesma mecânica
// do Hero e da página /. id opcional: só usado em âncoras visuais.
export function Secao({
  nome,
  rotulo,
  id,
  className = '',
  children,
  refExterna,
}: {
  nome: string
  rotulo: string
  id?: string
  className?: string
  children: React.ReactNode
  refExterna?: (el: HTMLElement | null) => void
}) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    registerBehaviorSection(ref.current)
  }, [])
  return (
    <section
      ref={(el) => {
        ;(ref as { current: HTMLElement | null }).current = el
        refExterna?.(el)
      }}
      id={id}
      data-behavior-section={nome}
      data-behavior-label={rotulo}
      className={className}
    >
      {children}
    </section>
  )
}

// Rótulo pequeno de abre-seção, no padrão do kicker do Hero.
export function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-sans text-[11px] sm:text-[12px] uppercase tracking-[0.26em] text-[#c6a46b]">
      {children}
    </p>
  )
}

// Título de seção: serif editorial, mesmo tratamento do h1 do Hero.
export function Titulo({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <h2
      className={`font-serif font-semibold uppercase leading-[1.02] tracking-tight text-[#f2eadb] ${className}`}
    >
      {children}
    </h2>
  )
}

// Regra horizontal dourada curta (divisor discreto, sem cartões).
export function Regra({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`w-16 h-px bg-[#c6a46b]/50 ${className}`} />
}

// Imagem editorial: LandingImg (proxy + fallback) com máscara de fundição
// opcional nas bordas, para as fotos se dissolverem no fundo da página.
export type Fundicao = 'none' | 'vertical' | 'top' | 'bottom' | 'sides' | 'all'

const MASCARAS: Record<Exclude<Fundicao, 'none'>, string> = {
  vertical: 'linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)',
  top: 'linear-gradient(to bottom, transparent 0%, black 36%)',
  bottom: 'linear-gradient(to top, transparent 0%, black 36%)',
  sides: 'linear-gradient(to right, transparent 0%, black 18%, black 82%, transparent 100%)',
  all: 'radial-gradient(120% 120% at 50% 50%, black 52%, transparent 94%)',
}

export function Imagem({
  img,
  fundicao = 'none',
  className = '',
  imgClassName = '',
  position,
  style,
}: {
  img: LandingImageKey
  fundicao?: Fundicao
  className?: string
  imgClassName?: string
  position?: string
  style?: React.CSSProperties
}) {
  const mascara = MASCARAS[fundicao]
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <LandingImg
        img={img}
        imgClassName={`absolute inset-0 w-full h-full object-cover ${imgClassName}`}
        style={{
          ...(mascara ? { maskImage: mascara, WebkitMaskImage: mascara } : null),
          ...(position ? { objectPosition: position } : null),
          ...style,
        }}
      />
    </div>
  )
}

// Bloco de texto corrido com a metragem editorial da página.
export function Texto({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={`font-sans text-[15px] min-[900px]:text-[16px] leading-[1.75] text-[#b9a98d] space-y-4 ${className}`}
    >
      {children}
    </div>
  )
}

// Aviso de conteúdo recolhível: fecha por padrão, abre ao clicar.
export function AvisoConteudo() {
  return (
    <details className="group max-w-[620px] mx-auto border-b border-[#c6a46b]/25">
      <summary className="flex cursor-pointer select-none items-center justify-between gap-4 py-4 font-sans text-[12px] uppercase tracking-[0.22em] text-[#c6a46b] transition-colors hover:text-[#e6d5b3]">
        Aviso de conteúdo
        <span
          aria-hidden="true"
          className="text-[18px] leading-none text-[#c6a46b] transition-transform duration-300 group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <p className="pb-5 font-sans text-[13px] leading-[1.7] text-[#a69a91]">
        Aviso de conteúdo: este livro aborda tráfico de pessoas, tortura, homicídio, violência
        psicológica, manipulação, violência sexual sugerida e uma crise em que a narradora se fere.
      </p>
    </details>
  )
}
