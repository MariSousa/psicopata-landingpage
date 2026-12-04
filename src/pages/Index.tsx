// Composição da landing Psicopata — blueprint 1:1 da referência mobile
// (src/assets/screen-web-psicopata-77380.webp). Seções 1 a 5.
//
// MAPEAMENTO DA REFERÊNCIA (topo → base, mobile 375px):
//  1. HERO           — foto vertical de Sirin ocupando ~65% inferior da tela,
//                     diluída do centro para baixo; título "Você está em boas
//                     mãos." em 3 linhas SOBRE a foto (sobreposição real),
//                     texto em marfim com "boas mãos." em dourado itálico;
//                     kicker dourado pequeno acima; botão dourado sólido
//                     estreito à esquerda, colado na base.
//  2. SEQUÊNCIA DE   — bloco de texto central-alinhado ("Toda família guarda
//     TEXTO            uma versão da verdade." + parágrafo + citação "Onze
//                      minutos." em dourado) SEM imagem.
//  3. PANORÂMICA 1   — foto horizontal larga (corredor/templo) sangrando as
//                     bordas, alta (~4:3 mobile), com legenda curta em
//                     itálico canto inferior esquerdo.
//  4. PANORÂMICA 2   — outra horizontal larga (lobby), logo abaixo, com
//                     legenda inferior; as duas costuradas por máscaras.
//  5. PAR DUAL       — escritório (quase quadrado, esquerda, ~55% largura) +
//                     livro de hóspedes (vertical alto, direita, mais baixo),
//                     assimétricos, com legendas sobrepostas.
//  6. DOCUMENTOS     — foto de documentos/lamparina à ESQUERDA (~60%), texto
//                     à direita alinhado à esquerda; título grande, citação
//                     dourada com filete borgonha.
//  7. PAUSA/JANELA   — texto à esquerda, foto vertical de Sirin na janela à
//                     DIREITA (menor, sobreposição parcial com o texto).
//  8. CHEGADA CARTER — foto panorâmica de fundo (entrada tropical), texto
//                     sobreposto à esquerda; "Ela não veio para tomar chá."
//                     com "tomar chá." em dourado; botão outline.
//  9. DUAS VOZES     — título central + duas colunas de citação com filetes
//                     (dourado / borgonha), fechamento itálico central. Sem foto.
// 10. LIVRO          — "PSICOPATA" em dourado gigante central, subtítulo
//                     espaçado, capa vertical ao centro com halo dourado,
//                     parágrafo e botão dourado. Sem outras fotos.
// 11. CONVITE        — foto da mesa de chá dissolvida ao fundo (máscara
//                     radial), texto central: "A mesa está posta." + "Fique
//                     mais um pouco. Eu insisto." + botão outline.
//
// A versão desktop expande a MESMA leitura: hero com foto à direita, pares
// assimétricos lado a lado, faixa Carter com texto sobreposto.
import { useEffect } from 'react'
import { trackPageView } from '@/lib/tracking'
import { initBehaviorTracking } from '@/lib/behaviorTracking'
import { LandingImg } from '@/components/landing/LandingImg'
import {
  Reveal,
  TrackedButton,
  SiteHeader,
  ReadingProgress,
  FadedImage,
} from '@/components/landing/LandingParts'
import {
  DocumentosSegredos,
  PausaChuva,
  ChegadaCarter,
  DuasNarradoras,
  RevelacaoLivro,
  ConviteFinal,
  Footer,
} from '@/components/landing/LandingSections'

export default function Index() {
  useEffect(() => {
    trackPageView()
    initBehaviorTracking()
  }, [])

  return (
    <div id="inicio" className="relative bg-[#100d0a] text-[#f2eadb] overflow-x-clip">
      <ReadingProgress />
      <SiteHeader />

      <main>
        <Hero />
        <InicioHistoria />
        <PanoramicasHotel />
        <ParEscritorioLivro />
        <DocumentosSegredos />
        <PausaChuva />
        <ChegadaCarter />
        <DuasNarradoras />
        <RevelacaoLivro />
        <ConviteFinal />
      </main>

      <Footer />
    </div>
  )
}

/* ———————————————————— 1. Hero: texto sobre a foto de Sirin ———————————————————— */

function Hero() {
  return (
    <section id="sirin" data-behavior-section="hero_sirin" className="relative overflow-hidden">
      {/* Mobile: foto ocupa a metade inferior, dissolvendo para cima e para os
          lados — o título senta SOBRE a imagem (sobreposição real). Desktop:
          foto à direita (58%), texto à esquerda como na mesma leitura. */}
      <div className="absolute inset-x-0 bottom-0 h-[62%] sm:inset-y-0 sm:left-auto sm:right-0 sm:h-full sm:w-[58%] lg:w-[52%]">
        <FadedImage
          img="sirinHero"
          className="absolute inset-0"
          position="center top"
          parallax={26}
          priority
          imgStyle={{
            maskImage:
              'radial-gradient(120% 105% at 50% 30%, black 42%, rgba(0,0,0,0.55) 70%, transparent 94%), linear-gradient(to top, black 55%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(120% 105% at 50% 30%, black 42%, rgba(0,0,0,0.55) 70%, transparent 94%), linear-gradient(to top, black 55%, transparent 100%)',
            maskComposite: 'intersect',
            WebkitMaskComposite: 'source-in',
          }}
          overlay={
            'linear-gradient(to right, #100d0a 10%, rgba(16,13,10,0.5) 42%, rgba(16,13,10,0) 68%), linear-gradient(to bottom, rgba(16,13,10,0.4) 0%, rgba(16,13,10,0) 22%, rgba(16,13,10,0) 62%, #100d0a 100%)'
          }
        />
      </div>

      <div className="relative z-10 min-h-dvh flex items-end sm:items-center">
        <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 pb-14 sm:pb-24 pt-32 sm:pt-32">
          <div className="max-w-[560px]">
            <Reveal>
              <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#c6a46b]">
                Chiang Rai, Tailândia · Uma história em duas vozes
              </p>
            </Reveal>
            <Reveal delay={120}>
              <h1 className="mt-5 font-serif text-[44px] leading-[1.04] sm:text-[64px] lg:text-[76px] text-[#f2eadb] drop-shadow-[0_2px_18px_rgba(16,13,10,0.9)]">
                Você está em <em className="italic text-gold-gradient">boas mãos.</em>
              </h1>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-6 font-sans text-[14px] sm:text-[15px] leading-[1.8] text-[#f2eadb]/80 max-w-[440px]">
                Eu sou Sirin. Cuido de cada detalhe no Golden Teak — inclusive daqueles que meus
                hóspedes preferem não notar.
              </p>
            </Reveal>
            <Reveal delay={360}>
              <div className="mt-9">
                <TrackedButton
                  meta={{
                    buttonId: 'amazon_button_1',
                    position: 1,
                    section: 'hero_sirin',
                    label: 'Entre. A chuva está passando.',
                  }}
                  href="#a-historia"
                >
                  Entre. A chuva está passando.
                </TrackedButton>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ———————————————————— 2. Início da história (bloco de texto, sem foto) ———————————————————— */

function InicioHistoria() {
  return (
    <section
      id="a-historia"
      data-behavior-section="inicio_historia"
      className="relative pt-16 pb-16 sm:pt-24 sm:pb-24"
    >
      <div className="max-w-[680px] mx-auto px-5 sm:px-8">
        <Reveal>
          <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#c6a46b]/85">
            Uma casa. Um nome. Uma herança.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="mt-6 font-serif text-[32px] leading-[1.12] sm:text-[50px] text-[#f2eadb]">
            Toda família guarda uma versão <em className="italic text-[#c6a46b]">da verdade.</em>
          </h2>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-7 font-sans text-[14px] sm:text-[15px] leading-[1.85] text-[#f2eadb]/75 max-w-[540px]">
            A minha começa numa poltrona de couro, num escritório antigo e num relógio que nunca
            parou. Meu pai caiu. Eu não me levantei logo.
          </p>
        </Reveal>
        <Reveal delay={360}>
          <blockquote className="mt-10 sm:mt-12 border-l-2 border-[#5c1a24] pl-6 sm:pl-8">
            <p className="font-serif italic text-[30px] sm:text-[44px] leading-[1.1] text-[#c6a46b]">
              “Onze minutos.”
            </p>
            <p className="mt-4 font-sans text-[13px] sm:text-[14px] leading-[1.8] text-[#f2eadb]/60 max-w-[460px]">
              O tempo exato que levei para fechar o livro-caixa, pegar o telefone e escolher a voz
              certa.
            </p>
          </blockquote>
        </Reveal>
      </div>
    </section>
  )
}

/* ———————————————————— 3–4. Panorâmicas costuradas (corredor/templo + lobby) ———————————————————— */

function PanoramicasHotel() {
  return (
    <section
      data-behavior-section="panoramicas_golden_teak"
      className="relative pt-4 pb-6 sm:pb-10"
    >
      {/* Panorâmica 1: sangra a largura toda, alta no mobile (4:3), dissolve
          nas quatro bordas; legenda em itálico, canto inferior esquerdo. */}
      <figure className="relative w-full aspect-[4/3] sm:aspect-[21/9] overflow-visible">
        <FadedImage
          img="corredorTemplo"
          className="absolute inset-0"
          position="center 55%"
          parallax={30}
          fade="none"
          imgStyle={{
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 18%, black 80%, transparent 100%), linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 18%, black 80%, transparent 100%), linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)',
            maskComposite: 'intersect',
            WebkitMaskComposite: 'source-in',
          }}
          overlay={'radial-gradient(ellipse at center, transparent 38%, rgba(16,13,10,0.5) 85%)'}
        />
        <figcaption className="absolute bottom-5 left-6 sm:bottom-8 sm:left-12 z-10 font-serif italic text-[20px] sm:text-[28px] text-[#f2eadb] drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
          Há lugares que oferecem mais do que abrigo.
        </figcaption>
      </figure>

      {/* Panorâmica 2: lobby, logo abaixo, mesma largura, legenda centrada. */}
      <figure className="relative w-full aspect-[4/3] sm:aspect-[21/9] -mt-2 sm:-mt-6">
        <FadedImage
          img="lobby"
          className="absolute inset-0"
          position="center 40%"
          parallax={30}
          fade="none"
          imgStyle={{
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 18%, black 80%, transparent 100%), linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 18%, black 80%, transparent 100%), linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)',
            maskComposite: 'intersect',
            WebkitMaskComposite: 'source-in',
          }}
          overlay={'radial-gradient(ellipse at center, transparent 38%, rgba(16,13,10,0.5) 85%)'}
        />
        <figcaption className="absolute bottom-5 inset-x-0 z-10 text-center font-serif italic text-[20px] sm:text-[28px] text-[#f2eadb] px-6 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
          O hotel também sabe guardar silêncio.
        </figcaption>
      </figure>
    </section>
  )
}

/* ———————————————————— 5. Par assimétrico: escritório + livro de hóspedes ———————————————————— */

function ParEscritorioLivro() {
  return (
    <section
      data-behavior-section="par_escritorio_livro"
      className="relative pt-10 sm:pt-14 pb-10 sm:pb-16"
    >
      <div className="max-w-[1080px] mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-[1.2fr_1fr] gap-8 sm:gap-10 items-start">
        {/* Escritório: quase quadrado, à esquerda, mais alto na página */}
        <Reveal>
          <figure className="relative aspect-[4/3.4] sm:aspect-[4/3.6] -translate-y-2 sm:translate-y-4">
            <FadedImage
              img="escritorio"
              className="absolute inset-0"
              position="center"
              fade="none"
              imgStyle={{
                maskImage:
                  'radial-gradient(120% 115% at 50% 50%, black 44%, rgba(0,0,0,0.5) 70%, transparent 93%)',
                WebkitMaskImage:
                  'radial-gradient(120% 115% at 50% 50%, black 44%, rgba(0,0,0,0.5) 70%, transparent 93%)',
              }}
              overlay={
                'radial-gradient(circle at center, transparent 45%, rgba(16,13,10,0.35) 82%)'
              }
            />
            <figcaption className="absolute bottom-3 left-4 sm:bottom-5 sm:left-6 z-10 font-serif italic text-[18px] sm:text-[24px] text-[#f2eadb] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              As portas ficam abertas para quem sabe bater.
            </figcaption>
          </figure>
        </Reveal>

        {/* Livro de hóspedes: vertical, à direita, deslocado para baixo */}
        <Reveal delay={140} className="sm:translate-y-10">
          <figure className="relative aspect-[3/3.2] sm:aspect-[3/4.2] max-w-[340px] sm:max-w-none ml-auto w-full">
            <FadedImage
              img="livroHospedes"
              className="absolute inset-0"
              position="center"
              fade="none"
              imgStyle={{
                maskImage:
                  'radial-gradient(115% 112% at 50% 50%, black 42%, rgba(0,0,0,0.5) 68%, transparent 92%)',
                WebkitMaskImage:
                  'radial-gradient(115% 112% at 50% 50%, black 42%, rgba(0,0,0,0.5) 68%, transparent 92%)',
              }}
              overlay={
                'radial-gradient(circle at center, transparent 45%, rgba(16,13,10,0.35) 82%)'
              }
            />
            <figcaption className="absolute bottom-3 right-4 sm:bottom-5 sm:right-6 z-10 font-serif italic text-[18px] sm:text-[24px] text-[#f2eadb] text-right drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              Há decisões que passam de mão em mão.
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <div className="max-w-[1080px] mx-auto px-5 sm:px-8">
        <Reveal delay={200}>
          <p className="mt-8 sm:mt-12 font-serif italic text-[19px] sm:text-[27px] text-[#c6a46b] text-right">
            Eu me lembro de todos os nomes.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
