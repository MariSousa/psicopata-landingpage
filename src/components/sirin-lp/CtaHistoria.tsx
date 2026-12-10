// CTA pós-história — botão dourado "CONHECER O LIVRO NA AMAZON" entre a
// seção A História e a apresentação final do livro. Mesmo mecanismo dos
// demais botões Amazon da página (AmazonButton → trackAmazonOutboundClick,
// 1× por clique) + click behavior próprio (amazon_button_sirin_historia).
import { AmazonButton } from '@/components/AmazonButton'
import { Regra, Secao, Surge } from './base'

export default function CtaHistoria() {
  return (
    <Secao
      nome="cta_historia"
      rotulo="Conhecer o livro — pós-história /sirin"
      className="bg-[#100d0a] px-5 sm:px-8 py-16 sm:py-20 text-center"
    >
      <Surge>
        <Regra className="mx-auto mb-7" />
        <p className="font-serif italic text-[19px] sm:text-[21px] leading-[1.5] text-[#e6d5b3]">
          Quer acompanhar a investigação de Carter Wessoe desde a primeira página?
        </p>
        <div className="mt-8 w-full sm:w-[400px] mx-auto">
          <AmazonButton
            className="w-full min-h-[60px] text-[16px] rounded-[8px]"
            behaviorId="amazon_button_sirin_historia"
            behaviorPosition={3}
            behaviorSection="cta_historia"
            behaviorLabel="Conhecer o livro na Amazon — pós-história /sirin"
          >
            Conhecer o livro na Amazon
          </AmazonButton>
        </div>
        <p className="font-sans text-[12px] uppercase tracking-[0.18em] text-[#a69a91] mt-5">
          Kindle · Kindle Unlimited
        </p>
      </Surge>
    </Secao>
  )
}
