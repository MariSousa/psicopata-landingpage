// SEÇÃO 06 — CONHEÇA PSICOPATA (conversão final) + AVISO DE CONTEÚDO + RODAPÉ
// Capa original (chave 'capa', hook landing_imagem.js — nunca redesenhada) em
// destaque, botão LER NA AMAZON pelo MESMO mecanismo do Hero (AmazonButton,
// que dispara trackAmazonOutboundClick + behavior click), aviso recolhível e
// rodapé simples. Sem link de série (não existe link/série dedicado no projeto).
import { AmazonButton } from '@/components/AmazonButton'
import { AvisoConteudo, IMAGEM_CAPA, Kicker, Regra, Secao, Surge, Texto } from './base'

export default function ConhecaPsicopata() {
  return (
    <>
      {/* ——— Conversão final ——— */}
      <Secao
        nome="conheca_psicopata"
        rotulo="Conheça Psicopata"
        className="relative bg-[#0c0908] py-24 sm:py-32 min-[900px]:py-40 overflow-hidden"
      >
        {/* Brilho vinho + dourado discretos, identidade da capa */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            background:
              'radial-gradient(ellipse 50% 40% at 50% 30%, #4a101c 0%, transparent 70%), radial-gradient(ellipse 40% 30% at 50% 75%, rgba(181,138,80,0.14) 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10 w-full max-w-[980px] mx-auto px-5 sm:px-8 text-center">
          {/* Capa original, em destaque */}
          <Surge>
            <div className="relative inline-block">
              <div
                aria-hidden="true"
                className="absolute -inset-6 sm:-inset-10 rounded-full opacity-45 blur-2xl"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(100,29,43,0.55) 0%, transparent 70%)',
                }}
              />
              <img
                src={IMAGEM_CAPA}
                alt="Capa do livro Psicopata, de Mariana de Oliveira"
                loading="lazy"
                width={1080}
                height={1620}
                className="relative w-[330px] sm:w-[400px] min-[900px]:w-[460px] h-auto object-contain shadow-[0_40px_90px_rgba(0,0,0,0.8)]"
              />
            </div>
          </Surge>

          <Surge delay={0.08}>
            <div className="mt-12 sm:mt-16">
              <Kicker>Série Dinastia em Risco</Kicker>
              <h2 className="font-serif font-semibold uppercase leading-[1.0] tracking-tight text-[#f6efdf] text-[56px] sm:text-[76px] min-[900px]:text-[92px] mt-4 drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)]">
                PSICOPATA
              </h2>
              <p className="font-serif text-[19px] sm:text-[22px] leading-[1.4] text-[#e6d5b3] mt-4">
                Um thriller policial da série Dinastia em Risco.
              </p>
              <Regra className="mt-6 mb-7 mx-auto" />
            </div>
          </Surge>

          <Surge delay={0.14}>
            <Texto className="max-w-[520px] mx-auto text-center">
              <p>
                Entre na investigação de Carter Wessoe e descubra o universo de Sirin Wongsakul.
              </p>
            </Texto>
          </Surge>

          {/* Informações do livro, discretas e centralizadas */}
          <Surge delay={0.18}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-8 font-sans text-[13px] uppercase tracking-[0.16em] text-[#a69a91]">
              <span>Autora: Mariana de Oliveira.</span>
              <span aria-hidden="true" className="hidden sm:inline text-[#c6a46b]/50">
                ·
              </span>
              <span>Formato: Kindle.</span>
              <span aria-hidden="true" className="hidden sm:inline text-[#c6a46b]/50">
                ·
              </span>
              <span>Disponível no Kindle Unlimited.</span>
            </div>
          </Surge>

          {/* CTA final — mesmo mecanismo rastreado do Hero (amazon_outbound_click) */}
          <Surge delay={0.22}>
            <div className="mt-10 sm:mt-12 w-full sm:w-[380px] mx-auto">
              <AmazonButton
                className="w-full min-h-[64px] text-[18px]"
                behaviorId="amazon_button_sirin_2"
                behaviorPosition={2}
                behaviorSection="conheca_psicopata"
                behaviorLabel="Ler na Amazon — seção final /sirin"
              >
                Ler na Amazon
              </AmazonButton>
              <p className="font-sans text-[13px] tracking-wide text-[#b9a98d] mt-4">
                Disponível no Kindle · Incluído no Kindle Unlimited
              </p>
            </div>
          </Surge>
        </div>
      </Secao>

      {/* ——— Aviso de conteúdo (recolhível, discreto) ——— */}
      <Secao
        nome="aviso_conteudo_sirin"
        rotulo="Aviso de conteúdo — /sirin"
        className="bg-[#0c0908] px-5 sm:px-8 pb-14 pt-2"
      >
        <Surge>
          <AvisoConteudo />
        </Surge>
      </Secao>

      {/* ——— Rodapé simples ——— */}
      <footer className="bg-[#090707] border-t border-[#c6a46b]/15 px-5 sm:px-8 py-12 text-center">
        <p className="font-serif uppercase tracking-[0.14em] text-[#f2eadb] text-[18px]">
          PSICOPATA
        </p>
        <p className="font-sans text-[12px] uppercase tracking-[0.22em] text-[#c6a46b] mt-2">
          Dinastia em Risco
        </p>
        <p className="font-sans text-[13px] text-[#a69a91] mt-4">Mariana de Oliveira</p>
      </footer>
    </>
  )
}
