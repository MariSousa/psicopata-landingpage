// Golden Teak em QUATRO ATOS — composição de obras emolduradas da seção do hotel.
//
// REFERÊNCIA VISUAL (mockup do usuário): um bloco único e coeso. Uma fotografia
// principal grande em paisagem à esquerda, acompanhada de duas menores à direita
// com sobreposição parcial (a de baixo cai sobre o canto da principal, em plano
// superior, com sombra própria). Molduras douradas finas, passe-partout escuro,
// sombra profunda, filetes e emblemas dourados e vinho.
//
//   ATO I  — A FACHADA       corredorTemplo: principal grande, à esquerda.
//   ATO II — A HOSPITALIDADE lobby: menor, à direita, acima; encosta na principal.
//   ATO III — O QUE NÃO SE VÊ escritorio: principal, à esquerda, leve inclinação.
//   ATO IV — A OUTRA FACE    livroHospedes: menor, à direita e mais baixa, sobrepõe
//                            o canto da principal; véu mais sombrio.
//
// Mobile (375px): empilha em uma coluna, principal primeiro, menores depois, sem
// sobreposição (as margens negativas só existem a partir de sm:) e sem rolagem
// horizontal (overflow-x contido na raiz).
//
// RASTREAMENTO PRESERVADO: as duas <section> mantêm os data-behavior-section
// originais ("panoramicas_golden_teak" — Atos I–II — e "par_escritorio_livro"
// — Atos III–IV) e os data-behavior-label nas mesmas posições.
import { Reveal } from '@/components/landing/LandingParts'
import {
  ArtDecoCorner,
  EmblemSquare,
  GoldRule,
  GoldenTeakFrame,
  TopRule,
  TriRule,
} from '@/components/landing/GoldenTeakFrame'

// Vinheta suave: legibilidade da legenda sem escurecer a luz dourada.
const VIGNETTE = 'radial-gradient(ellipse at center, transparent 40%, rgba(16,13,10,0.45) 88%)'
// Atos III e IV: penumbra mais fechada; o IV acrescenta um véu frio no topo.
const VIGNETTE_DARK = 'radial-gradient(circle at center, transparent 32%, rgba(16,13,10,0.62) 88%)'
const SHADOW_VEIL =
  'linear-gradient(180deg, rgba(16,13,10,0.05) 0%, rgba(16,13,10,0.35) 100%), radial-gradient(circle at center, transparent 30%, rgba(16,13,10,0.66) 90%)'

// Textura discreta do fundo: ruído fractal SVG inline (sem asset externo).
const NOISE_BG = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`

const CAPTION =
  'font-serif italic text-[20px] sm:text-[26px] leading-[1.35] text-[#f2eadb] mt-5 sm:mt-6'

/* ————————————————————— ATO I e II — A fachada / A hospitalidade ————————————————————— */

function AtoPanoramicas() {
  return (
    <section
      data-behavior-section="panoramicas_golden_teak"
      data-behavior-label="Golden Teak — Atos I e II"
      className="relative pt-4 pb-6 sm:pb-10"
    >
      <div className="max-w-[1080px] mx-auto px-5 sm:px-8">
        <TopRule className="mb-10 sm:mb-14" />
      </div>

      {/* Abertura de boas-vindas, em tom de anfitriã. */}
      <Reveal>
        <div className="max-w-[1080px] mx-auto px-5 sm:px-8 pb-8 sm:pb-12">
          <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#c6a46b]/85">
            Golden Teak · Chiang Rai
          </p>
          <p className="mt-4 font-serif italic text-[22px] sm:text-[32px] leading-[1.3] text-[#f2eadb] max-w-[560px]">
            “Sejam bem-vindos. A chuva lá fora é nossa desculpa para servir o melhor chá da
            província.”
          </p>
        </div>
      </Reveal>

      <div className="relative max-w-[1080px] mx-auto px-5 sm:px-8 grid grid-cols-12 gap-x-6 items-start">
        {/* ATO I — A FACHADA: a principal, grande, em paisagem, à esquerda. */}
        <div className="col-span-12 sm:col-span-7 relative z-0">
          <Reveal>
            <GoldenTeakFrame
              img="corredorTemplo"
              aspectClassName="aspect-[4/3] sm:aspect-[16/10]"
              position="center 55%"
              overlay={VIGNETTE}
              caption={
                <figcaption className={`${CAPTION} sm:max-w-[88%]`}>
                  Há lugares que oferecem mais do que abrigo.
                </figcaption>
              }
            />
          </Reveal>
        </div>

        {/* ATO II — A HOSPITALIDADE: menor, à direita e acima, com a borda
            esquerda quase tocando a principal. No desktop sobrepõe levemente. */}
        <div className="col-span-9 col-start-4 mt-10 sm:col-span-5 sm:col-start-8 sm:mt-24 sm:-ml-[9%] relative z-10">
          <Reveal delay={160}>
            <GoldenTeakFrame
              img="lobby"
              aspectClassName="aspect-[4/3] sm:aspect-[16/10]"
              position="center 40%"
              overlay={VIGNETTE}
              caption={
                <figcaption className={CAPTION}>
                  Cada detalhe sob controle. Cada palavra na medida.
                </figcaption>
              }
            />
          </Reveal>
        </div>
      </div>

      <div className="max-w-[1080px] mx-auto px-5 sm:px-8 mt-12 sm:mt-16 sm:grid sm:grid-cols-12 sm:gap-x-6">
        <Reveal className="sm:col-span-6">
          <p className="font-sans text-[13px] sm:text-[14px] leading-[1.85] text-[#f2eadb]/70 max-w-[480px]">
            O silêncio aqui não é ausência — é serviço. Esperamos que sua estadia seja absolutamente
            agradável.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ————————————————————— ATO III e IV — O que não se vê / A outra face ————————————————————— */

function AtoSombra() {
  return (
    <section
      data-behavior-section="par_escritorio_livro"
      data-behavior-label="Golden Teak — Atos III e IV"
      className="relative pt-14 sm:pt-20 pb-10 sm:pb-16"
    >
      <div className="max-w-[1080px] mx-auto px-5 sm:px-8">
        <GoldRule className="mb-12 sm:mb-16" />
      </div>

      <div className="relative max-w-[1080px] mx-auto px-5 sm:px-8 grid grid-cols-12 gap-x-6 items-start">
        {/* ATO III — O QUE NÃO SE VÊ: principal, à esquerda, levemente inclinada. */}
        <div className="col-span-11 sm:col-span-7 relative z-0">
          <Reveal>
            <GoldenTeakFrame
              img="escritorio"
              aspectClassName="aspect-[4/3.4] sm:aspect-[16/10]"
              position="center"
              overlay={VIGNETTE_DARK}
              tilt="sm:-rotate-[0.6deg]"
              caption={
                <figcaption className={`${CAPTION} sm:text-[24px] sm:max-w-[88%]`}>
                  Nem toda porta conduz à recepção.
                </figcaption>
              }
            />
          </Reveal>
        </div>

        {/* ATO IV — A OUTRA FACE: menor, à direita e mais baixa; a borda esquerda
            cai sobre o canto inferior direito da principal, em plano superior. */}
        <div className="col-span-10 col-start-3 mt-12 sm:col-span-5 sm:col-start-8 sm:mt-44 sm:-ml-[12%] relative z-20">
          <Reveal delay={140}>
            <div className="relative">
              <GoldenTeakFrame
                img="livroHospedes"
                aspectClassName="aspect-[3/3.4] sm:aspect-[3/4]"
                position="center"
                overlay={SHADOW_VEIL}
                tilt="sm:rotate-[1.2deg]"
                caption={
                  <figcaption className={`${CAPTION} text-right sm:text-[24px]`}>
                    Há decisões que passam de mão em mão.
                  </figcaption>
                }
              />
              <span className="hidden sm:block absolute -right-10 top-4">
                <EmblemSquare />
              </span>
            </div>
          </Reveal>
        </div>

        <ArtDecoCorner className="hidden sm:block -left-3 -bottom-8" />
      </div>

      {/* Transição II→IV: a suspeita cresce sem explicar nada — Sirin segue
          anfitriã perfeita, educada e acolhedora mesmo no inquietante. */}
      <div className="max-w-[1080px] mx-auto px-5 sm:px-8 grid grid-cols-12 gap-x-6">
        <Reveal delay={120} className="col-span-12 sm:col-span-6 sm:col-start-2">
          <p className="mt-14 sm:mt-24 font-sans text-[13px] sm:text-[14px] leading-[1.85] text-[#f2eadb]/70 max-w-[480px]">
            Os corredores mais reservados guardam conversas inteiras. A casa prefere que você não
            pergunte quais.
          </p>
        </Reveal>
        <Reveal delay={200} className="col-span-12 sm:col-span-6 sm:col-start-6">
          <p className="mt-8 sm:mt-12 font-serif italic text-[19px] sm:text-[27px] leading-[1.4] text-[#c6a46b] text-right">
            “A privacidade dos nossos hóspedes é uma prioridade. Algumas histórias são melhor
            mantidas em silêncio.”
          </p>
        </Reveal>
      </div>

      <div className="max-w-[1080px] mx-auto px-5 sm:px-8 mt-14 sm:mt-20">
        <TriRule />
      </div>
    </section>
  )
}

/* ————————————————————— Composição exportada ————————————————————— */

export function GoldenTeakAtos() {
  return (
    <div id="golden-teak" className="relative [overflow-x:clip]">
      {/* Fundo escuro contínuo com textura discreta, atrás de todos os atos. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.07] mix-blend-overlay"
        style={{ backgroundImage: NOISE_BG, backgroundSize: '180px 180px' }}
      />
      <div className="relative z-10">
        <AtoPanoramicas />
        <AtoSombra />
      </div>
    </div>
  )
}
