// Componentes de UI da nova landing "Psicopata — Dinastia em Risco".
// Atmosfera contínua: preto quente #100d0a, marfim #f2eadb, dourado #c6a46b, borgonha #5c1a24.
// Sem cartões genéricos nem divisórias rígidas — degradês fundem tudo.
import React, { useEffect, useRef, useState } from 'react'
import { useRevealOnScroll } from '@/hooks/use-reveal'
import { registerBehaviorButton, trackBehaviorButtonClick } from '@/lib/behaviorTracking'

export const GOLD = '#c6a46b'
export const IVORY = '#f2eadb'
export const WINE = '#5c1a24'

/* ————————————————————— Reveal on scroll (respeita reduced motion) ————————————————————— */

export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const observe = useRevealOnScroll()
  return (
    <div
      ref={(node) => observe(node)}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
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

/* ————————————————————— Cabeçalho discreto com âncoras e menu mobile ————————————————————— */

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#sirin', label: 'Sirin' },
    { href: '#a-historia', label: 'A história' },
    { href: '#o-livro', label: 'O livro' },
  ]

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-500 ${
        scrolled ? 'bg-[#100d0a]/90 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-[60px] flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3 group">
          <span className="w-8 h-8 rounded-full border border-[#c6a46b]/70 flex items-center justify-center font-serif text-[15px] text-[#c6a46b] group-hover:bg-[#c6a46b]/10 transition-colors">
            S
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-sans text-[13px] tracking-[0.3em] text-[#f2eadb]">PSICOPATA</span>
            <span className="font-sans text-[8px] tracking-[0.34em] text-[#c6a46b]/80 mt-1">
              UMA HISTÓRIA DE SIRIN
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <nav aria-label="Navegação principal" className="hidden sm:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-sans text-[12px] tracking-[0.22em] uppercase text-[#f2eadb]/70 hover:text-[#c6a46b] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Mobile: menu compacto */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((v) => !v)}
          className="sm:hidden w-10 h-10 flex flex-col items-center justify-center gap-[5px]"
        >
          <span
            className={`block w-5 h-px bg-[#f2eadb] transition-transform duration-300 ${open ? 'translate-y-[3px] rotate-45' : ''}`}
          />
          <span
            className={`block w-5 h-px bg-[#f2eadb] transition-transform duration-300 ${open ? '-translate-y-[3px] -rotate-45' : ''}`}
          />
        </button>
      </div>

      <div
        id="menu-mobile"
        hidden={!open}
        className="sm:hidden bg-[#100d0a]/95 backdrop-blur-md border-t border-[#c6a46b]/15 px-6 py-4 flex flex-col gap-4"
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="font-sans text-[13px] tracking-[0.22em] uppercase text-[#f2eadb]/80 hover:text-[#c6a46b] transition-colors"
          >
            {l.label}
          </a>
        ))}
      </div>
    </header>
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

/* ————————————————————— Imagem com degradê para o fundo ————————————————————— */

export function FadedImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  position = 'center',
  priority = false,
  fade = 'all',
  aspect,
}: {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  position?: string
  priority?: boolean
  fade?: 'all' | 'bottom' | 'none'
  aspect?: string
}) {
  const fadeLayer =
    fade === 'all' ? (
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 30%, #100d0a 78%), linear-gradient(to bottom, #100d0a 0%, transparent 22%, transparent 78%, #100d0a 100%)',
        }}
      />
    ) : fade === 'bottom' ? (
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-[#100d0a]"
      />
    ) : null
  return (
    <figure className={`relative overflow-hidden ${className}`} style={{ aspectRatio: aspect }}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`absolute inset-0 w-full h-full object-cover ${imgClassName}`}
        style={{ objectPosition: position }}
      />
      {fadeLayer}
    </figure>
  )
}
