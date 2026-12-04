// Golden Teak em QUATRO ATOS — reformulação narrativa da seção do hotel
// (substitui PanoramicasHotel + ParEscritorioLivro do Index.tsx, 2026-12).
//
// MAPEAMENTO ATO → IMAGENS → EFEITOS
//   ATO I  — A FACHADA       img: corredorTemplo (panorâmica 21/9 sangrada,
//                            mask composta bottom+sides, parallax 30, legenda
//                            itálica sobreposta, vinheta radial suave)
//   ATO II — A HOSPITALIDADE img: lobby (ofscreen 21/9, mask top+sides,
//                            parallax 24, legenda centrada, vinheta)
//   ATO III — O QUE NÃO SE VÊ  img: escritorio (quase quadrado 4/3.6, mask
//                            radial, legenda inferior-esquerda, vinheta escura
//                            reforça a penumbra)
//   ATO IV — A OUTRA FACE    img: livroHospedes (vertical 3/4.2, mask radial,
//                            legenda inferior-direita, vinheta mais fechada =
//                            contraste sombrio; fechamento citando Sirin)
//
// Nada de cartões, grades ou galeria: cada foto dissolve as próprias bordas
// no fundo #100d0a via mask-image (mesma técnica de FadedImage), composições
// assimétricas, ritmo variando a posição do texto. Sem divisórias rígidas
// entre atos — só o espaçamento generoso e a mudança de atmosfera.
//
// RASTREAMENTO PRESERVADO: as duas <section> mantêm os data-behavior-section
// originais ("panoramicas_golden_teak" — Atos I–II — e "par_escritorio_livro"
// — Atos III–IV) e os data-behavior-label na mesma leitura de antes.
// Reveal/FadedImage/TrackedButton inalterados. Sem dependências novas.
import type React from 'react'
import { FadedImage, Reveal } from '@/components/landing/LandingParts'

// Máscara composta usada nas panorâmicas dos Atos I e II: dissolve topo/base
// + um dos lados, para que a foto "respire" no fundo escuro sem retângulo de
// corte duro. Mesma linguagem das máscaras do hero.
const PAN_MASK = {
  maskImage:
    'linear-gradient(to bottom, transparent 0%, black 18%, black 80%, transparent 100%), linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)',
  WebkitMaskImage:
    'linear-gradient(to bottom, transparent 0%, black 18%, black 80%, transparent 100%), linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)',
  maskComposite: 'intersect',
  WebkitMaskComposite: 'source-in',
} as React.CSSProperties

// Máscara radial para as fotos quase quadradas/verticais dos Atos III e IV.
const PORTRAIT_MASK = {
  maskImage:
    'radial-gradient(120% 115% at 50% 50%, black 44%, rgba(0,0,0,0.5) 70%, transparent 93%)',
  WebkitMaskImage:
    'radial-gradient(120% 115% at 50% 50%, black 44%, rgba(0,0,0,0.5) 70%, transparent 93%)',
} as React.CSSProperties

// Vinheta suave sobre as fotos, para legibilidade das legendas sem escurecer
// a imagem inteira (mantém a luz dourada viva).
const VIGNETTE = 'radial-gradient(ellipse at center, transparent 38%, rgba(16,13,10,0.5) 85%)'
const VIGNETTE_DARK = 'radial-gradient(circle at center, transparent 32%, rgba(16,13,10,0.62) 88%)'

/* ————————————————————— ATO I e II — A fachada / A hospitalidade ————————————————————— */

function AtoPanoramicas() {
  return (
    <section
      data-behavior-section="panoramicas_golden_teak"
      data-behavior-label="Golden Teak — Atos I e II"
      className="relative pt-4 pb-6 sm:pb-10"
    >
      {/* ATO I — A FACHADA: luxo e acolhimento. A foto sangra a largura toda,
          alta no mobile (4:3), dissolve nas quatro bordas. Texto de boas-vindas
          discreto acima, em tom de anfitriã. */}
      <Reveal>
        <div className="max-w-[1080px] mx-auto px-5 sm:px-8 pb-6 sm:pb-10">
          <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#c6a46b]/85">
            Golden Teak · Chiang Rai
          </p>
          <p className="mt-4 font-serif italic text-[22px] sm:text-[32px] leading-[1.3] text-[#f2eadb] max-w-[560px]">
            “Sejam bem-vindos. A chuva lá fora é nossa desculpa para servir o melhor chá da
            província.”
          </p>
        </div>
      </Reveal>
      <figure className="relative w-full aspect-[4/3] sm:aspect-[21/9] overflow-visible">
        <FadedImage
          img="corredorTemplo"
          className="absolute inset-0"
          position="center 55%"
          parallax={30}
          fade="none"
          imgStyle={PAN_MASK}
          overlay={VIGNETTE}
        />
        <figcaption className="absolute bottom-5 left-6 sm:bottom-8 sm:left-12 z-10 font-serif italic text-[20px] sm:text-[28px] text-[#f2eadb] drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
          Há lugares que oferecem mais do que abrigo.
        </figcaption>
      </figure>

      {/* ATO II — A HOSPITALIDADE: cada detalhe sob controle. Lobby, recepção,
          corredores elegantes. Sofisticação com formalidade discreta. */}
      <figure className="relative w-full aspect-[4/3] sm:aspect-[21/9] -mt-2 sm:-mt-6">
        <FadedImage
          img="lobby"
          className="absolute inset-0"
          position="center 40%"
          parallax={24}
          fade="none"
          imgStyle={PAN_MASK}
          overlay={VIGNETTE}
        />
        <figcaption className="absolute bottom-5 inset-x-0 z-10 text-center font-serif italic text-[20px] sm:text-[28px] text-[#f2eadb] px-6 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
          Cada detalhe sob controle. Cada palavra na medida.
        </figcaption>
      </figure>

      <Reveal>
        <p className="mt-8 sm:mt-12 font-sans text-[13px] sm:text-[14px] leading-[1.85] text-[#f2eadb]/70 max-w-[560px] mx-auto px-5 sm:px-8 text-center">
          O silêncio aqui não é ausência — é serviço. Esperamos que sua estadia seja absolutamente
          agradável.
        </p>
      </Reveal>
    </section>
  )
}

/* ————————————————————— ATO III e IV — O que não se vê / A outra face ————————————————————— */

function AtoSombra() {
  return (
    <section
      data-behavior-section="par_escritorio_livro"
      data-behavior-label="Golden Teak — Atos III e IV"
      className="relative pt-10 sm:pt-14 pb-10 sm:pb-16"
    >
      <div className="max-w-[1080px] mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-[1.2fr_1fr] gap-8 sm:gap-10 items-start">
        {/* ATO III — O QUE NÃO SE VÊ: primeiros sinais. Escritório quase
            quadrado à esquerda, mais alto na página; máscara radial mais
            fechada deixa o ambiente no semi-escuro. */}
        <Reveal>
          <figure className="relative aspect-[4/3.4] sm:aspect-[4/3.6] -translate-y-2 sm:translate-y-4">
            <FadedImage
              img="escritorio"
              className="absolute inset-0"
              position="center"
              fade="none"
              imgStyle={PORTRAIT_MASK}
              overlay={VIGNETTE_DARK}
            />
            <figcaption className="absolute bottom-3 left-4 sm:bottom-5 sm:left-6 z-10 font-serif italic text-[18px] sm:text-[24px] text-[#f2eadb] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              Nem toda porta conduz à recepção.
            </figcaption>
          </figure>
        </Reveal>

        {/* ATO IV — A OUTRA FACE: contraste sombrio. Livro de hóspedes vertical
            à direita, deslocado para baixo, atmosfera mais fechada. */}
        <Reveal delay={140} className="sm:translate-y-10">
          <figure className="relative aspect-[3/3.2] sm:aspect-[3/4.2] max-w-[340px] sm:max-w-none ml-auto w-full">
            <FadedImage
              img="livroHospedes"
              className="absolute inset-0"
              position="center"
              fade="none"
              imgStyle={PORTRAIT_MASK}
              overlay={VIGNETTE_DARK}
            />
            <figcaption className="absolute bottom-3 right-4 sm:bottom-5 sm:right-6 z-10 font-serif italic text-[18px] sm:text-[24px] text-[#f2eadb] text-right drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              Há decisões que passam de mão em mão.
            </figcaption>
          </figure>
        </Reveal>
      </div>

      {/* Transição II→IV: a suspeita cresce sem explicar nada — Sirin segue
          anfitriã perfeita, educada e acolhedora mesmo no inquietante. */}
      <div className="max-w-[1080px] mx-auto px-5 sm:px-8">
        <Reveal delay={120}>
          <p className="mt-10 sm:mt-16 font-sans text-[13px] sm:text-[14px] leading-[1.85] text-[#f2eadb]/70 max-w-[520px]">
            Os corredores mais reservados guardam conversas inteiras. A casa prefere que você não
            pergunte quais.
          </p>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-8 sm:mt-12 font-serif italic text-[19px] sm:text-[27px] text-[#c6a46b] text-right">
            “A privacidade dos nossos hóspedes é uma prioridade. Algumas histórias são melhor
            mantidas em silêncio.”
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ————————————————————— Composição exportada ————————————————————— */

export function GoldenTeakAtos() {
  return (
    <div id="golden-teak" className="relative">
      <AtoPanoramicas />
      <AtoSombra />
    </div>
  )
}
