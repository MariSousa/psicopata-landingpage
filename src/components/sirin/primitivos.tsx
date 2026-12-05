// Peças de base da landing: seções rastreadas, entradas, parallax e botão Amazon.
import React, { useEffect, useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { trackAmazonOutboundClick } from '@/lib/tracking'
import {
  registerBehaviorButton,
  registerBehaviorSection,
  trackBehaviorButtonClick,
} from '@/lib/behaviorTracking'

export const AMAZON_URL = 'https://www.amazon.com.br/dp/B0HQW6V2HL'

// framer-motion 10 + tipos do React 19: alias tipado para aceitar className/ref.
type MProps = Record<string, unknown> & { children?: React.ReactNode }
export const MDiv = motion.div as unknown as React.FC<MProps>
export const MSpan = motion.span as unknown as React.FC<MProps>
export const MImg = motion.img as unknown as React.FC<MProps>

// framer-motion 10.13: `offset` funciona em execução, mas falta nos tipos.
export const useRolagem = useScroll as unknown as (o: {
  target: React.RefObject<HTMLElement | null>
  offset: string[]
}) => ReturnType<typeof useScroll>

const EASE = [0.16, 1, 0.3, 1]

export function Secao({
  id,
  nome,
  rotulo,
  className = '',
  children,
}: {
  id: string
  nome: string
  rotulo: string
  className?: string
  children: React.ReactNode
}) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    registerBehaviorSection(ref.current)
  }, [])
  return (
    <section
      ref={ref}
      id={id}
      data-behavior-section={nome}
      data-behavior-label={rotulo}
      className={`${className.includes('sticky') ? '' : 'relative'} ${className}`}
    >
      {children}
    </section>
  )
}

export function Surge({
  children,
  className = '',
  atraso = 0,
  y = 28,
}: {
  children: React.ReactNode
  className?: string
  atraso?: number
  y?: number
}) {
  const reduzido = useReducedMotion()
  if (reduzido) return <div className={className}>{children}</div>
  return (
    <MDiv
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay: atraso, ease: EASE }}
    >
      {children}
    </MDiv>
  )
}

export interface Linha {
  texto: string
  className?: string
}

// Título gigante: cada linha sobe de dentro de uma máscara.
export function TituloGigante({
  linhas,
  como: Tag = 'h2',
  className = '',
}: {
  linhas: Linha[]
  como?: 'h1' | 'h2'
  className?: string
}) {
  const reduzido = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div ref={ref}>
      <Tag className={`titulo-gigante ${className}`}>
        {reduzido ? (
          linhas.map((l) => (
            <span key={l.texto} className={`block ${l.className ?? ''}`}>
              {l.texto}{' '}
            </span>
          ))
        ) : (
          <MSpan
            className="block"
            initial="fora"
            whileInView="dentro"
            viewport={{ once: true, amount: 0.4 }}
            transition={{ staggerChildren: 0.12 }}
          >
            {linhas.map((l) => (
              <span key={l.texto} className={`mascara ${l.className ?? ''}`}>
                <MSpan
                  className="block"
                  variants={{ fora: { y: '108%' }, dentro: { y: '0%' } }}
                  transition={{ duration: 1.1, ease: EASE }}
                >
                  {l.texto}{' '}
                </MSpan>
              </span>
            ))}
          </MSpan>
        )}
      </Tag>
    </div>
  )
}

export interface MetaBotao {
  buttonId: string
  position: number
  section: string
  label: string
}

// Link real para a Amazon. Dispara o pixel/Conversions API (amazon_outbound_click)
// e o registro comportamental interno. Nunca atrasa nem bloqueia a navegação.
export function LinkAmazon({
  meta,
  className = '',
  children,
  ariaLabel,
}: {
  meta: MetaBotao
  className?: string
  children: React.ReactNode
  ariaLabel?: string
}) {
  const ref = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    registerBehaviorButton(ref.current, meta)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const clicar = () => {
    trackAmazonOutboundClick()
    trackBehaviorButtonClick(meta)
  }
  return (
    <a
      ref={ref}
      href={AMAZON_URL}
      target="_blank"
      rel="noopener"
      aria-label={ariaLabel}
      onClick={clicar}
      onAuxClick={(e) => {
        if (e.button === 1) clicar()
      }}
      className={className}
    >
      {children}
    </a>
  )
}

export function BotaoAmazon({
  meta,
  children,
  nota = 'Disponível no Kindle+',
  className = '',
  linha = false,
}: {
  meta: Omit<MetaBotao, 'label'>
  children: string
  nota?: string | null
  className?: string
  linha?: boolean
}) {
  return (
    <div data-cta className={className}>
      <LinkAmazon
        meta={{ ...meta, label: children }}
        className={`botao ${linha ? 'botao-linha' : ''}`}
      >
        <span>{children}</span>
        <span aria-hidden="true" className="seta">
          →
        </span>
      </LinkAmazon>
      {nota ? <p className="nota">{nota}</p> : null}
    </div>
  )
}
