import React from 'react'
import { trackAmazonClick, trackAmazonOutboundClick } from '@/lib/tracking'

interface AmazonButtonProps {
  id?: string
  className?: string
  children?: React.ReactNode
}

export const AMAZON_PSICOPATA_URL = 'https://www.amazon.com.br/dp/B0HQW6V2HL'
export const AMAZON_PRIMEIRO_URL = 'https://www.amazon.com.br/dp/B0HM2514GF'

export const AmazonButton: React.FC<AmazonButtonProps> = ({ id, className = '', children }) => {
  return (
    <a
      id={id}
      href={AMAZON_PSICOPATA_URL}
      target="_blank"
      rel="noopener"
      onClick={() => {
        trackAmazonClick()
        trackAmazonOutboundClick()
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
