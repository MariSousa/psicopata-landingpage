// SEÇÃO 02 — QUEM É SIRIN WONGSAKUL?
// Composição editorial: retrato cinematográfico grande da personagem (imagem
// oficial, chave sirinLp) à direita e texto curto à esquerda no desktop; no
// mobile, foto em cima com fundição para o preto e texto embaixo.
import { IMAGEM_SIRIN, Kicker, Regra, Secao, Surge, Texto } from './base'

export default function QuemEhSirin() {
  return (
    <Secao
      nome="quem_e_sirin"
      rotulo="Quem é Sirin Wongsakul?"
      className="relative bg-[#100d0a] py-20 sm:py-28 min-[900px]:py-36 overflow-hidden"
    >
      {/* Brilho vinho discreto, identidade da série */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          background: 'radial-gradient(ellipse 55% 45% at 80% 20%, #5c1a24 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1180px] mx-auto px-5 sm:px-8">
        <div className="min-[900px]:grid min-[900px]:grid-cols-[5fr_6fr] min-[900px]:gap-16 items-center">
          {/* Texto */}
          <div className="max-w-[520px] min-[900px]:order-1">
            <Surge>
              <Kicker>Herdeira. Estrategista. Enigma.</Kicker>
              <h2 className="font-serif font-semibold uppercase leading-[1.02] tracking-tight text-[#f2eadb] text-[38px] sm:text-[48px] min-[900px]:text-[54px] mt-4">
                QUEM É SIRIN WONGSAKUL?
              </h2>
              <Regra className="mt-6 mb-7" />
            </Surge>

            <Surge delay={0.12}>
              <Texto>
                <p>
                  Herdeira do Hotel Golden Teak e de uma rede de negócios em Chiang Rai, Sirin
                  Wongsakul construiu sua posição em um ambiente onde informação, influência e
                  controle têm valor.
                </p>
                <p>
                  Observadora e estrategista, ela conhece as pessoas melhor do que elas imaginam.
                  Seus gestos de generosidade podem esconder interesses, e sua aparente
                  tranquilidade não revela tudo o que acontece ao seu redor.
                </p>
              </Texto>
            </Surge>
          </div>

          {/* Retrato */}
          <div className="relative mt-12 min-[900px]:mt-0 min-[900px]:order-2">
            <Surge delay={0.08} className="relative">
              <div className="relative aspect-[4/5] min-[900px]:aspect-[3/4] overflow-hidden">
                <img
                  src={IMAGEM_SIRIN}
                  alt="Sirin Wongsakul, herdeira do Hotel Golden Teak"
                  loading="lazy"
                  width={900}
                  height={1200}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ objectPosition: 'center 18%' }}
                />
                {/* Fundição: a foto dissolve no preto da página, sem corte duro */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent to-[#100d0a]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-24 bg-gradient-to-t from-transparent to-[#100d0a]"
                />
              </div>
            </Surge>
          </div>
        </div>
      </div>
    </Secao>
  )
}
