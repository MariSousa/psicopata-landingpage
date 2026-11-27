import React from 'react'
import { trackAmazonOutboundClick } from '@/lib/tracking'
import { registerBehaviorButton, trackBehaviorButtonClick } from '@/lib/behaviorTracking'

interface AmazonButtonProps {
  id?: string
  className?: string
  children?: React.ReactNode
  // Metadados do rastreamento comportamental INTERNO (behavior_events).
  // Ausentes = botão não rastreado comportamentalmente (comportamento padrão).
  behaviorId?: string
  behaviorPosition?: number
  behaviorSection?: string
  behaviorLabel?: string
}

export const AMAZON_PSICOPATA_URL = 'https://www.amazon.com.br/dp/B0HQW6V2HL'
export const AMAZON_PRIMEIRO_URL = 'https://www.amazon.com.br/dp/B0HM2514GF'

export const AmazonButton: React.FC<AmazonButtonProps> = ({
  id,
  className = '',
  children,
  behaviorId,
  behaviorPosition,
  behaviorSection,
  behaviorLabel,
}) => {
  const tracked = behaviorId !== undefined

  // Registra button_viewed no mount (IntersectionObserver, 1ª vez por sessão).
  const registerRef = (el: HTMLAnchorElement | null) => {
    if (el && tracked) {
      registerBehaviorButton(el, {
        buttonId: behaviorId!,
        position: behaviorPosition ?? 0,
        label: behaviorLabel ?? '',
        section: behaviorSection ?? '',
      })
    }
  }

  return (
    <a
      id={id}
      ref={registerRef}
      href={AMAZON_PSICOPATA_URL}
      target="_blank"
      rel="noopener"
      onClick={() => {
        // Evento publicitário existente (Pixel + Conversions API) — intocado.
        trackAmazonOutboundClick()
        // Evento comportamental interno (behavior_events) — fire-and-forget,
        // sem await: a navegação para a Amazon nunca é bloqueada ou atrasada.
        if (tracked) {
          trackBehaviorButtonClick({
            buttonId: behaviorId!,
            position: behaviorPosition ?? 0,
            label: behaviorLabel ?? '',
            section: behaviorSection ?? '',
          })
        }
      }}
      className={`inline-flex items-center justify-center min-h-[56px] px-8 rounded-[6px] font-sans font-bold text-[#090706] text-[17px] tracking-wide uppercase bg-gold-gradient gold-glow gold-sheen transition-all duration-200 active:scale-[0.98] select-none text-center ${className}`}
    >
      {children ?? 'Ler na Amazon'}
    </a>
  )
}

export const SectionDivider: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`flex items-center justify-center my-12 sm:my-16 max-w-[280px] mx-auto opacity-80 ${className}`}
    >
      <div className="flex-1 gold-divider-line" />
      <div className="mx-3 text-[#D9B66F] flex items-center justify-center" aria-hidden="true">
        {/* Four-petal gold ornament */}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
        </svg>
      </div>
      <div className="flex-1 gold-divider-line" />
    </div>
  )
}
