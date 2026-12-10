// Hero da landing /sirin — página comercial do livro Psicopata (Dinastia em Risco).
// Identidade visual da landing: preto profundo #100d0a, marfim #f2eadb,
// dourado envelhecido #c6a46b (SEMPRE cor sólida — ver nota sobre
// .text-gold-gradient em main.css), vinho #5c1a24 e bege #b9a98d.
// Nada narrativo/interativo: só entrada discreta com framer-motion,
// respeitando prefers-reduced-motion.
import React, { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { AmazonButton } from '@/components/AmazonButton'
import { registerBehaviorSection } from '@/lib/behaviorTracking'

// Imagem oficial da personagem (Google Drive, fileId 1trHwLA7PAsAKpT8rPuvIqLutY_LUBSnd),
// servida pelo hook de proxy do backend (pocketbase/hooks/landing_imagem.js,
// chave "sirinLp"): baixa do Drive no 1º acesso e cache em banco depois.
const IMAGEM_SIRIN = `${import.meta.env.VITE_POCKETBASE_URL}/backend/v1/landing-imagem?name=sirinLp`

// framer-motion 10 + tipos do React 19: alias tipado (mesmo padrão de primitivos.tsx).
type MProps = Record<string, unknown> & { children?: React.ReactNode }
const MDiv = motion.div as unknown as React.FC<MProps>

const EASE = [0.16, 1, 0.3, 1] as const

function Entrada({
  delay = 0,
  y = 24,
  className = '',
  children,
}: {
  delay?: number
  y?: number
  className?: string
  children: React.ReactNode
}) {
  const reduzido = useReducedMotion()
  if (reduzido) return <div className={className}>{children}</div>
  return (
    <MDiv
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </MDiv>
  )
}

// Bloco de texto único, compartilhado pelos dois enquadramentos.
function TextoHero() {
  return (
    <div className="w-full max-w-[560px]">
      <Entrada delay={0.05}>
        <p className="font-sans text-[12px] sm:text-[13px] uppercase tracking-[0.26em] text-[#c6a46b]">
          DINASTIA EM RISCO · UM THRILLER POLICIAL
        </p>
      </Entrada>

      <Entrada delay={0.12}>
        <h1 className="font-serif text-[54px] sm:text-[68px] min-[900px]:text-[84px] leading-[0.95] tracking-tight text-[#f2eadb] mt-4 sm:mt-5">
          SIRIN WONGSAKUL
        </h1>
      </Entrada>

      <Entrada delay={0.2}>
        <p className="font-serif text-[21px] sm:text-[24px] min-[900px]:text-[27px] leading-[1.35] text-[#e6d5b3] mt-5 sm:mt-6 max-w-[520px]">
          Algumas pessoas escondem segredos. Outras constroem um império sobre eles.
        </p>
      </Entrada>

      <Entrada delay={0.26}>
        <div aria-hidden="true" className="w-16 h-px bg-[#c6a46b]/50 mt-6 mb-6" />
        <div className="space-y-4 font-sans text-[15px] min-[900px]:text-[16px] leading-[1.75] text-[#b9a98d] max-w-[520px]">
          <p>
            Em Chiang Rai, dois agentes do FBI desapareceram. A investigação conduz até Sirin
            Wongsakul, herdeira de um hotel e de negócios que escondem muito mais do que aparentam.
          </p>
          <p>
            Quando a detetive Carter Wessoe chega à Tailândia, começa um jogo psicológico entre duas
            mulheres que não estão acostumadas a perder o controle.
          </p>
        </div>
      </Entrada>

      <Entrada delay={0.34}>
        <div className="mt-8 sm:mt-10 w-full sm:w-[340px]">
          <AmazonButton
            className="w-full"
            behaviorId="amazon_button_sirin_1"
            behaviorPosition={1}
            behaviorSection="sirin_hero"
            behaviorLabel="Ler na Amazon — hero /sirin"
          >
            Ler na Amazon
          </AmazonButton>
        </div>
        <p className="font-sans text-[13px] tracking-wide text-[#b9a98d] mt-4">
          Disponível no Kindle · Incluído no Kindle Unlimited
        </p>
      </Entrada>
    </div>
  )
}

export default function HeroSirin() {
  const sectionRef = useRef<HTMLElement>(null)

  // Exposição visual da seção hero no rastreamento comportamental interno
  // (section_viewed; mesmos módulos da página /, sem alterá-los).
  useEffect(() => {
    registerBehaviorSection(sectionRef.current)
  }, [])

  return (
    <section
      ref={sectionRef}
      data-behavior-section="sirin_hero"
      data-behavior-label="Sirin — hero (/sirin)"
      className="relative flex flex-col min-h-dvh bg-[#100d0a] overflow-hidden"
    >
      {/* MOBILE/TABLET (< 900px): personagem em bloco superior, texto abaixo */}
      <div className="relative h-[52svh] sm:h-[58svh] min-[900px]:hidden">
        <img
          src={IMAGEM_SIRIN}
          alt="Sirin Wongsakul, personagem do livro Psicopata"
          width={900}
          height={1200}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: 'center 22%' }}
        />
        {/* Fundição da foto para o preto da página, preservando a leitura */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#100d0a]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-20 bg-gradient-to-t from-transparent to-[#100d0a]/60"
        />
      </div>

      {/* DESKTOP (≥ 900px): imagem cobre a seção, personagem à direita,
          sobreposição escura à esquerda para o texto */}
      <div aria-hidden="true" className="hidden min-[900px]:block absolute inset-0">
        <img
          src={IMAGEM_SIRIN}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: '78% 30%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#100d0a] via-[#100d0a]/85 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[#100d0a]" />
        {/* Brilho vinho discreto na base, identidade da série */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: 'radial-gradient(ellipse 60% 40% at 72% 88%, #5c1a24 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Conteúdo: à esquerda no desktop, abaixo da foto no mobile */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-[1180px] mx-auto px-5 sm:px-8 py-12 sm:py-16 min-[900px]:py-24">
          <TextoHero />
        </div>
      </div>
    </section>
  )
}
