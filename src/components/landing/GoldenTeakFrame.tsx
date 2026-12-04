// Obra emoldurada da seção Golden Teak: filete dourado envelhecido (1px em
// degradê), passe-partout escuro com filete interno fino e sombra em camadas
// (a moldura parece pendurada na parede). Usa FadedImage sem máscara: aqui a
// foto é o quadro inteiro, não uma imagem dissolvida no fundo.
import type React from 'react'
import { FadedImage } from '@/components/landing/LandingParts'
import type { LandingImageKey } from '@/landing-images'

// Filete externo: 1px de degradê dourado envelhecido + sombra profunda e suave.
const FRAME_RING =
  'relative bg-gradient-to-br from-[#8f7442] via-[#d9bd80] to-[#6b5329] p-px shadow-[0_34px_60px_-24px_rgba(0,0,0,0.95),0_12px_28px_-8px_rgba(0,0,0,0.8)]'

// Passe-partout escuro com filete interno dourado quase invisível.
const PASSE_PARTOUT =
  'bg-[#14100c] p-[6px] sm:p-[10px] shadow-[inset_0_0_0_1px_rgba(198,164,107,0.16)]'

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
