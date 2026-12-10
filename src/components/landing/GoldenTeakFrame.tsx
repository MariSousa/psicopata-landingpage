// Obra emoldurada da seção Golden Teak: filete dourado envelhecido (1px em
// degradê), passe-partout escuro com filete interno fino e sombra em camadas
// (a moldura parece pendurada na parede). Usa FadedImage sem máscara: aqui a
// foto é o quadro inteiro, não uma imagem dissolvida no fundo.
import type React from 'react'
import { FadedImage } from '@/components/landing/LandingParts'
import type { LandingImageKey } from '@/landing-images'

// Filete externo: 1px de degradê dourado envelhecido + sombra profunda e suave.
const FRAME_RING =
  'relative bg-gradient-to-br from-[#8f7442] via-[#d9bd80] to-[#6b5329] p-px shadow-[0_40px_70px_-20px_rgba(0,0,0,0.85),20px_26px_50px_-18px_rgba(0,0,0,0.7)]'

// Passe-partout escuro e visível, com filete interno dourado fino.
const PASSE_PARTOUT =
  'bg-[#1a1410] p-[8px] sm:p-[12px] shadow-[inset_0_0_0_1px_rgba(198,164,107,0.22)]'

export function GoldenTeakFrame({
  img,
  aspectClassName,
  position,
  overlay,
  tilt = '',
  caption,
}: {
  img: LandingImageKey
  aspectClassName: string
  position?: string
  overlay?: string
  tilt?: string
  caption?: React.ReactNode
}) {
  return (
    <figure className="relative">
      <div className={`${FRAME_RING} ${tilt}`}>
        {/* Cantos art déco: pequenos ângulos dourados nas quinas opostas. */}
        <span
          aria-hidden="true"
          className="absolute -top-[3px] -left-[3px] w-4 h-4 border-t border-l border-[#c6a46b]/85"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-[3px] -right-[3px] w-4 h-4 border-b border-r border-[#c6a46b]/85"
        />
        <div className={PASSE_PARTOUT}>
          <div className={`relative overflow-hidden ${aspectClassName}`}>
            <FadedImage
              img={img}
              className="absolute inset-0"
              position={position}
              fade="none"
              overlay={overlay}
            />
          </div>
        </div>
      </div>
      {caption}
    </figure>
  )
}

// Linha dourada no topo: filete atravessando, traço vertical e losango vinho.
export function TopRule({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`relative h-3 w-full ${className}`}>
      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#c6a46b]/60 to-transparent" />
      <span className="absolute left-1/2 top-1/2 h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-[#c6a46b]/70" />
      <span className="absolute left-1/2 top-1/2 w-[7px] h-[7px] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#5c1a24] border border-[#c6a46b]/80" />
    </div>
  )
}

// Emblema: quadrado dourado com quadrado vinho dentro.
export function EmblemSquare({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center w-7 h-7 bg-[#c6a46b]/80 ${className}`}
    >
      <span className="w-3 h-3 bg-[#5c1a24]" />
    </span>
  )
}

// Canto em "L" art déco fino e dourado (posicionamento via className).
export function ArtDecoCorner({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute w-10 h-10 border-b border-l border-[#c6a46b]/70 ${className}`}
    />
  )
}

// Linha dourada fina com três quadradinhos vinho no centro.
export function TriRule({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-2.5 ${className}`}>
      <span className="h-px flex-1 max-w-[220px] bg-gradient-to-r from-transparent to-[#c6a46b]/70" />
      {[0, 1, 2].map((i) => (
        <span key={i} className="w-[6px] h-[6px] bg-[#5c1a24] border border-[#c6a46b]/70" />
      ))}
      <span className="h-px flex-1 max-w-[220px] bg-gradient-to-l from-transparent to-[#c6a46b]/70" />
    </div>
  )
}

// Filete horizontal fino dourado — respiro entre os atos.
export function GoldRule({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-3 ${className}`}>
      <span className="h-px flex-1 max-w-[220px] bg-gradient-to-r from-transparent to-[#c6a46b]/70" />
      <span className="w-[7px] h-[7px] rotate-45 bg-[#5c1a24] border border-[#c6a46b]/80" />
      <span className="h-px flex-1 max-w-[220px] bg-gradient-to-l from-transparent to-[#c6a46b]/70" />
    </div>
  )
}
