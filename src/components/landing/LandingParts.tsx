// Componentes de UI da nova landing "Psicopata — Dinastia em Risco".
// Atmosfera contínua: preto quente #100d0a, marfim #f2eadb, dourado #c6a46b, borgonha #5c1a24.
// Sem cartões genéricos nem divisórias rígidas — degradês fundem tudo.
import React, { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import type { MotionProps } from 'framer-motion'
import { registerBehaviorButton, trackBehaviorButtonClick } from '@/lib/behaviorTracking'
import { LandingImg } from '@/components/landing/LandingImg'
import { useParallax } from '@/hooks/useParallax'
import type { LandingImageKey } from '@/landing-images'

export const GOLD = '#c6a46b'
export const IVORY = '#f2eadb'
export const WINE = '#5c1a24'

// Alias tipado para motion.div (a versão instalada não propaga className
// genericamente; este cast restringe as props ao que Reveal usa).
const MotionDiv = motion.div as React.FC<MotionProps & { children?: React.ReactNode }>

/* ————————————————————— Reveal on scroll (respeita reduced motion) ————————————————————— */

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 18,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  const reduced = useReducedMotion()
  if (reduced) {
    return <div className={className}>{children}</div>
  }
  return (
    <MotionDiv
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.7, delay: delay / 1000, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </MotionDiv>
  )
}

/* ————————————————————— Botão rastreado (âncora interna ou Amazon) ————————————————————— */

export interface BtnMeta {
  buttonId: string
  position: number
  section: string
  label: string
}

export function TrackedButton({
  meta,
  href,
  children,
  variant = 'gold',
  className = '',
}: {
  meta: BtnMeta
  href: string
  children: React.ReactNode
  variant?: 'gold' | 'outline' | 'quiet'
  className?: 'gold' | 'outline' | 'quiet' | string
}) {
  const ref = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    registerBehaviorButton(ref.current, meta)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const base =
    'inline-flex items-center justify-center min-h-[52px] px-8 select-none transition-all duration-300 font-sans tracking-[0.18em] uppercase text-[13px] sm:text-[14px]'
  const styles: Record<string, string> = {
    gold: 'bg-gold-gradient text-[#1a1410] gold-glow hover:brightness-110 active:scale-[0.98]',
    outline:
      'border border-[#c6a46b]/60 text-[#e6d5b3] hover:bg-[#c6a46b]/10 hover:border-[#c6a46b] active:scale-[0.98]',
    quiet:
      'border-b border-[#c6a46b]/40 text-[#c6a46b] hover:text-[#e6d5b3] hover:border-[#c6a46b] pb-1',
  }
  const v = typeof variant === 'string' ? variant : 'gold'
  return (
    <a
      ref={ref}
      href={href}
      onClick={() => trackBehaviorButtonClick(meta)}
      data-behavior-button={meta.buttonId}
      data-behavior-position={meta.position}
      data-behavior-section={meta.section}
      className={`${base} ${styles[v] ?? styles.gold} ${className}`}
    >
      {children}
    </a>
  )
}

/* ————————————————————— Barra fina de progresso de leitura ————————————————————— */

export function ReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const doc = document.documentElement
        const scrollable = doc.scrollHeight - window.innerHeight
        const pct = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0
        if (barRef.current) barRef.current.style.width = `${pct}%`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])
  return (
    <div aria-hidden="true" className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent">
      <div
        ref={barRef}
        className="h-full w-0 bg-gradient-to-r from-[#5c1a24] via-[#c6a46b] to-[#f2eadb] transition-[width] duration-100 ease-linear"
      />
    </div>
  )
}

/* ————————————————————— Imagem editorial com máscara CSS ————————————————————— */

export type FadeMask = 'all' | 'vertical' | 'top' | 'bottom' | 'sides' | 'custom' | 'none'

// Técnica principal de integração: cada foto dissolve as próprias bordas no
// fundo #100d0a via mask-image — sem retângulos de corte duro. Overlays de
// degradê ficam reservados para pontos onde há texto sobre a imagem.
const FADE_MASKS: Record<Exclude<FadeMask, 'custom' | 'none'>, string> = {
  all: 'radial-gradient(115% 115% at 50% 50%, black 52%, transparent 92%)',
  vertical: 'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
  top: 'linear-gradient(to bottom, transparent 0%, black 34%)',
  bottom: 'linear-gradient(to top, transparent 0%, black 34%)',
  sides: 'linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%)',
}

/**
 * Único componente de imagem editorial da landing. Envolve o LandingImg
 * (proxy com fallback, inalterado) e aplica a máscara configurável no <img>.
 * Com `parallax` (> 0), eleva a foto numa camada mais alta que a moldura
 * (±strength px via useParallax). `overlay` é um background CSS opcional para
 * legibilidade de texto. Exige classe de posicionamento em `className`
 * ("relative" ou "absolute inset-0").
 */
export function FadedImage({
  img,
  fade = 'all',
  className = '',
  imgClassName = '',
  position,
  aspect,
  priority = false,
  parallax = 0,
  overlay,
  maskStyle,
  imgStyle,
}: {
  img: LandingImageKey
  fade?: FadeMask
  className?: string
  imgClassName?: string
  position?: string
  aspect?: string
  priority?: boolean
  parallax?: number
  overlay?: string
  maskStyle?: React.CSSProperties
  imgStyle?: React.CSSProperties
}) {
  const parallaxRef = useParallax<HTMLDivElement>(parallax)
  const mask =
    maskStyle ??
    (fade !== 'none'
      ? {
          maskImage: FADE_MASKS[fade],
          WebkitMaskImage: FADE_MASKS[fade],
        }
      : undefined)
  const image = (
    <LandingImg
      img={img}
      imgClassName={`absolute inset-0 w-full h-full object-cover ${imgClassName}`}
      style={{
        ...(mask ?? {}),
        ...(position ? { objectPosition: position } : null),
        ...imgStyle,
      }}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
    />
  )
  return (
    <div
      className={`overflow-hidden ${className}`}
      style={aspect ? { aspectRatio: aspect } : undefined}
    >
      {parallax ? (
        <div ref={parallaxRef} className="absolute -inset-y-14 inset-x-0">
          {image}
        </div>
      ) : (
        image
      )}
      {overlay ? (
        <div aria-hidden="true" className="absolute inset-0" style={{ background: overlay }} />
      ) : null}
    </div>
  )
}
