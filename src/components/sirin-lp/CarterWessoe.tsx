// SEÇÃO 04 — CARTER WESSOE
// Contraste visual com a seção da Sirin: foto de documentos/arquivos
// (imagem aprovada "documentos") em tela cheia à esquerda, texto à direita.
// A frase de destaque fecha a seção em serif grande, sem cartão.
import { IMAGEM_DOCUMENTOS, Kicker, Regra, Secao, Surge, Texto } from './base'

export default function CarterWessoe() {
  return (
    <Secao
      nome="carter_wessoe"
      rotulo="Carter Wessoe"
      className="relative bg-[#100d0a] overflow-hidden"
    >
      <div className="min-[900px]:grid min-[900px]:grid-cols-2 min-[900px]:min-h-[92svh]">
        {/* Foto da investigação (desktop: metade da tela; mobile: faixa alta) */}
        <div className="relative h-[54svh] min-[900px]:h-auto min-[900px]:order-2">
          <img
            src={IMAGEM_DOCUMENTOS}
            alt="Documentos e arquivos iluminados por uma lamparina"
            loading="lazy"
            width={1200}
            height={800}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: 'center 55%' }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-28 bg-gradient-to-t from-transparent to-[#100d0a]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#100d0a] min-[900px]:hidden"
          />
          {/* Fundição lateral (desktop), para a foto virar texto sem corte */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-[#100d0a] to-transparent hidden min-[900px]:block"
          />
        </div>

        {/* Texto */}
        <div className="relative z-10 flex items-center min-[900px]:order-1">
          <div className="w-full max-w-[520px] mx-auto px-5 sm:px-8 py-16 sm:py-20 min-[900px]:py-24">
            <Surge>
              <Kicker>Divisão de Homicídios de Los Angeles</Kicker>
              <h2 className="font-serif font-semibold uppercase leading-[1.02] tracking-tight text-[#f2eadb] text-[40px] sm:text-[52px] min-[900px]:text-[58px] mt-4">
                CARTER WESSOE
              </h2>
              <p className="font-serif text-[19px] sm:text-[22px] leading-[1.4] text-[#e6d5b3] mt-4">
                A investigadora que chegou para encontrar respostas.
              </p>
              <Regra className="mt-6 mb-7" />
            </Surge>

            <Surge delay={0.12}>
              <Texto>
                <p>
                  Detetive de homicídios de Los Angeles, Carter Wessoe é enviada a Chiang Rai para
                  auxiliar na investigação do desaparecimento de dois agentes do FBI.
                </p>
                <p>
                  Sua missão é reunir provas contra Sirin Wongsakul. Mas investigar alguém que
                  parece compreender tão bem o comportamento humano pode ser muito mais complicado
                  do que parece.
                </p>
              </Texto>
            </Surge>
          </div>
        </div>
      </div>

      {/* Frase de destaque, largura da página, fundo vinho profundo */}
      <div className="relative bg-[#4a101c]">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 90% at 50% 50%, #641d2b 0%, transparent 75%)',
          }}
        />
        <div className="relative z-10 max-w-[880px] mx-auto px-5 sm:px-8 py-14 sm:py-20 text-center">
          <Surge>
            <p className="font-serif uppercase tracking-[0.08em] leading-[1.25] text-[#f2eadb] text-[24px] sm:text-[32px] min-[900px]:text-[38px]">
              DUAS MULHERES. DUAS PERSPECTIVAS. UM JOGO PSICOLÓGICO.
            </p>
          </Surge>
        </div>
      </div>
    </Secao>
  )
}
