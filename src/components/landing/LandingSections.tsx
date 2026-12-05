// Composição da landing Psicopata — blueprint 1:1 da referência mobile
// (src/assets/screen-web-psicopata-77380.webp). Seções 6 a 12.
// Mesma atmosfera contínua #100d0a: as fotos se dissolvem no fundo via
// mask-image, nunca em cartões; parallax sutil e Reveal no scroll.
import { LandingImg } from '@/components/landing/LandingImg'
import { FadedImage, Reveal, TrackedButton } from '@/components/landing/LandingParts'

/* ———————————————————— 6. Documentos e segredos (imagem à esquerda) ———————————————————— */

export function DocumentosSegredos() {
  return (
    <section data-behavior-section="documentos_segredos" className="relative py-10 sm:py-16">
      {/* Brilho de lamparina difuso atrás da foto */}
      <div
        aria-hidden="true"
        className="absolute left-[8%] top-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[460px] sm:h-[460px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(198,164,107,0.10) 0%, rgba(198,164,107,0.03) 50%, transparent 72%)',
        }}
      />
      <div className="relative max-w-[1080px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[0.95fr_1.1fr] gap-8 lg:gap-16 items-center">
        <Reveal className="lg:-translate-y-6">
          <figure className="relative aspect-[4/3] sm:aspect-[5/4]">
            <FadedImage
              img="documentos"
              className="absolute inset-0"
              position="center"
              fade="none"
              parallax={18}
              imgStyle={{
                maskImage:
                  'radial-gradient(120% 115% at 42% 48%, black 40%, rgba(0,0,0,0.55) 68%, transparent 92%)',
                WebkitMaskImage:
                  'radial-gradient(120% 115% at 42% 48%, black 40%, rgba(0,0,0,0.55) 68%, transparent 92%)',
              }}
              overlay={
                'radial-gradient(circle at 42% 48%, transparent 40%, rgba(16,13,10,0.35) 78%)'
              }
            />
          </figure>
        </Reveal>
        <div className="lg:translate-y-6">
          <Reveal>
            <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#c6a46b]/85">
              Aprendi cedo a observar.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-serif text-[30px] leading-[1.14] sm:text-[44px] text-[#f2eadb]">
              As pessoas dizem muito quando{' '}
              <em className="italic text-[#c6a46b]">acham que estão seguras.</em>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <blockquote className="mt-7 border-l-2 border-[#5c1a24] pl-6">
              <p className="font-serif italic text-[22px] sm:text-[32px] leading-[1.25] text-[#c6a46b]">
                “Medo, fome, vaidade, cansaço. As pessoas são simples.”
              </p>
            </blockquote>
          </Reveal>
          <Reveal delay={300}>
            <p className="mt-7 font-sans text-[14px] sm:text-[15px] leading-[1.85] text-[#f2eadb]/75 max-w-[480px]">
              Eu gosto de rostos. De números. Do intervalo entre uma pergunta e a resposta. Não é
              curiosidade, exatamente. É uma forma de cuidar para que nada saia do lugar.
            </p>
          </Reveal>
          <Reveal delay={400}>
            <p className="mt-7 font-sans text-[11px] tracking-[0.26em] uppercase text-[#f2eadb]/55">
              Sirin Wongsakul — sua anfitriã
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ———————————————————— 7. Pausa: Sirin na janela (imagem à direita) ———————————————————— */

const PAUSA_READING_OVERLAY = [
  // Integra a parte inferior da fotografia ao fundo escuro.
  'linear-gradient(to bottom, rgba(16,13,10,0) 48%, rgba(16,13,10,0.22) 64%, rgba(16,13,10,0.58) 82%, #100d0a 100%)',
  // Mantém o contraste do texto à esquerda.
  'linear-gradient(to right, #100d0a 0%, rgba(16,13,10,0.88) 32%, rgba(16,13,10,0.35) 62%, rgba(16,13,10,0) 100%)',
].join(', ')

// Dissolve a cena nas extremidades superior e inferior.

const PAUSA_SCENE_FADE =
  'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.18) 4%, rgba(0,0,0,0.55) 10%, rgba(0,0,0,0.88) 17%, #000 25%, #000 68%, rgba(0,0,0,0.72) 80%, rgba(0,0,0,0.25) 93%, transparent 100%)'

export function PausaChuva() {
  return (
    <section
      id="pausa"
      data-behavior-section="pausa_chuva"
      className="relative w-full min-h-[560px] sm:min-h-[680px] overflow-hidden"
    >
      {/* Cena completa com máscara de dissolução */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          maskImage: PAUSA_SCENE_FADE,
          WebkitMaskImage: PAUSA_SCENE_FADE,
        }}
      >
        <FadedImage
          img="sirinJanela"
          fade="none"
          className="absolute inset-0"
          position="68% 30%"
          parallax={18}
          imgStyle={{ objectFit: 'cover' }}
          overlay={PAUSA_READING_OVERLAY}
        />
      </div>

      {/* Texto sobre a fotografia */}
      <div className="relative z-10 flex min-h-[560px] sm:min-h-[680px] items-center">
        <div className="w-full max-w-[1080px] mx-auto px-6 sm:px-8 py-20">
          <div className="max-w-[510px]">
            <Reveal>
              <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#c6a46b]/90">
                Entre uma chegada e outra
              </p>
            </Reveal>

            <Reveal delay={120}>
              <h2 className="mt-5 font-serif text-[34px] leading-[1.12] sm:text-[50px] text-[#f2eadb]">
                Gosto de olhar <em className="italic text-[#c6a46b]">rostos.</em>
              </h2>
            </Reveal>

            <Reveal delay={240}>
              <p className="mt-7 font-sans text-[14px] sm:text-[15px] leading-[1.85] text-[#f2eadb]/85 max-w-[400px]">
                A chuva ajuda. As pessoas esquecem que estão sendo observadas.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ———————————————————— 8. Chegada da Carter (faixa panorâmica de fundo) ———————————————————— */

export function ChegadaCarter() {
  return (
    <section
      id="a-chegada"
      data-behavior-section="chegada_carter"
      className="relative mt-6 sm:mt-10"
    >
      <div className="absolute inset-0 overflow-hidden">
        <FadedImage
          img="chegadaCarter"
          className="absolute inset-0"
          parallax={34}
          fade="none"
          imgStyle={{
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 26%, black 74%, transparent 100%), linear-gradient(to right, black 62%, rgba(0,0,0,0.5) 82%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 26%, black 74%, transparent 100%), linear-gradient(to right, black 62%, rgba(0,0,0,0.5) 82%, transparent 100%)',
            maskComposite: 'intersect',
            WebkitMaskComposite: 'source-in',
          }}
          overlay={
            'linear-gradient(to right, rgba(16,13,10,0.92) 0%, rgba(16,13,10,0.72) 46%, rgba(16,13,10,0.35) 72%), linear-gradient(to bottom, #100d0a 0%, rgba(16,13,10,0.25) 30%, rgba(16,13,10,0.45) 72%, #100d0a 100%)'
          }
        />
      </div>
      <div className="relative z-10 max-w-[1080px] mx-auto px-5 sm:px-8 py-20 sm:py-32">
        <div className="max-w-[560px]">
          <Reveal>
            <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#c6a46b]">
              No domingo, uma hóspede diferente
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="mt-5 font-serif text-[32px] leading-[1.1] sm:text-[52px] text-[#f2eadb]">
              Ela não veio para <em className="italic text-[#c6a46b]">tomar chá.</em>
            </h2>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-7 font-sans text-[14px] sm:text-[15px] leading-[1.85] text-[#f2eadb]/85">
              Dois americanos desapareceram. Sete semanas se passaram. Então Carter Wessoe, detetive
              de homicídios de Los Angeles, atravessa a minha porta.
            </p>
          </Reveal>
          <Reveal delay={340}>
            <p className="mt-6 font-sans text-[14px] sm:text-[15px] leading-[1.85] text-[#f2eadb]/65">
              Ela quer respostas. Eu ofereço hospitalidade. É curioso o que as pessoas contam quando
              acreditam que estão no controle.
            </p>
          </Reveal>
          <Reveal delay={440}>
            <div className="mt-9">
              <TrackedButton
                meta={{
                  buttonId: 'amazon_button_2',
                  position: 2,
                  section: 'chegada_carter',
                  label: 'Conheça as duas vozes',
                }}
                href="#duas-vozes"
                variant="outline"
              >
                Conheça as duas vozes
              </TrackedButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ———————————————————— 9. Duas narradoras (texto puro, sem foto) ———————————————————— */

export function DuasNarradoras() {
  return (
    <section
      id="duas-vozes"
      data-behavior-section="duas_narradoras"
      className="relative pt-16 sm:pt-24 pb-14 sm:pb-20"
    >
      <div className="max-w-[980px] mx-auto px-5 sm:px-8">
        <Reveal>
          <h2 className="font-serif text-[28px] leading-[1.14] sm:text-[46px] text-[#f2eadb] text-center">
            A mesma história. <em className="italic text-[#c6a46b]">Dois modos de olhar.</em>
          </h2>
        </Reveal>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
          <Reveal>
            <div className="border-t border-[#c6a46b]/25 pt-7">
              <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-[#c6a46b]">
                Sirin Wongsakul
              </p>
              <p className="mt-5 font-serif italic text-[21px] sm:text-[29px] leading-[1.35] text-[#f2eadb]/90">
                “Eu conheço cada porta, cada pessoa e cada silêncio desta casa.”
              </p>
            </div>
          </Reveal>
          <Reveal delay={160} className="lg:translate-y-8">
            <div className="border-t border-[#5c1a24]/60 pt-7">
              <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-[#a64d5c]">
                Carter Wessoe
              </p>
              <p className="mt-5 font-serif italic text-[21px] sm:text-[29px] leading-[1.35] text-[#f2eadb]/90">
                “Ela lê uma cena como quem procura aquilo que todos preferiam deixar fora do
                quadro.”
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={280}>
          <p className="mt-12 sm:mt-16 text-center font-serif italic text-[17px] sm:text-[23px] text-[#c6a46b]/70">
            Você pode confiar em uma delas. Se isso ajudar.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ———————————————————— 10. Revelação do livro (capa central, dourado) ———————————————————— */

export function RevelacaoLivro() {
  return (
    <section
      id="o-livro"
      data-behavior-section="revelacao_livro"
      className="relative pt-14 sm:pt-20 pb-20 sm:pb-28"
    >
      {/* Sombra dourada de ambiente atrás da capa */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] sm:w-[540px] sm:h-[540px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(198,164,107,0.14) 0%, rgba(198,164,107,0.05) 45%, transparent 70%)',
        }}
      />
      <div className="relative max-w-[1080px] mx-auto px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#c6a46b]/85">
            Um livro da série, fora das temporadas
          </p>
          <h2 className="mt-6 font-serif font-bold text-[54px] leading-[0.95] sm:text-[92px] tracking-[0.04em] text-gold-gradient">
            PSICOPATA
          </h2>
          <p className="mt-3 font-sans text-[12px] sm:text-[15px] tracking-[0.42em] uppercase text-[#f2eadb]/85">
            Dinastia em Risco
          </p>
        </Reveal>

        {/* Capa central com leve 3D (estático com reduced motion) */}
        <Reveal delay={160}>
          <div className="book-3d-wrap mx-auto mt-10 sm:mt-12 w-[210px] sm:w-[270px]">
            <LandingImg
              img="capa"
              imgClassName="book-3d w-full h-auto shadow-[0_30px_70px_rgba(0,0,0,0.75)]"
              loading="lazy"
            />
          </div>
        </Reveal>

        <Reveal delay={260}>
          <p className="mx-auto mt-10 sm:mt-12 font-sans text-[14px] sm:text-[15px] leading-[1.85] text-[#f2eadb]/75 max-w-[470px] text-center">
            Uma história que acontece entre Dinastia de Sal e Dinastia de Papel. A porta está
            aberta. O resto, você decide.
          </p>
        </Reveal>
        <Reveal delay={380}>
          <div className="mt-9 text-center">
            <TrackedButton
              meta={{
                buttonId: 'amazon_button_3',
                position: 3,
                section: 'revelacao_livro',
                label: 'Quero conhecer Psicopata',
              }}
              href="#final"
            >
              Quero conhecer Psicopata
            </TrackedButton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ———————————————————— 11. Convite final (mesa de chá dissolvida ao fundo) ———————————————————— */

export function ConviteFinal() {
  return (
    <section id="final" data-behavior-section="convite_final" className="relative">
      <div className="relative overflow-hidden">
        <FadedImage
          img="chaOrquideas"
          className="absolute inset-0"
          position="center 45%"
          parallax={24}
          fade="none"
          imgStyle={{
            maskImage:
              'radial-gradient(ellipse 105% 95% at 50% 55%, black 30%, rgba(0,0,0,0.45) 62%, transparent 88%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 105% 95% at 50% 55%, black 30%, rgba(0,0,0,0.45) 62%, transparent 88%)',
          }}
          overlay={
            'radial-gradient(ellipse at center, rgba(16,13,10,0.42) 0%, rgba(16,13,10,0.84) 72%, #100d0a 100%)'
          }
        />
        <div className="relative z-10 text-center px-6 py-24 sm:py-36">
          <Reveal>
            <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#c6a46b]">
              A mesa está posta.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="mt-6 font-serif italic text-[34px] leading-[1.08] sm:text-[56px] text-[#f2eadb]">
              Fique mais um pouco. <span className="text-[#c6a46b]">Eu insisto.</span>
            </h2>
          </Reveal>
          <Reveal delay={260}>
            <div className="mt-11">
              <TrackedButton
                meta={{
                  buttonId: 'amazon_button_4',
                  position: 4,
                  section: 'convite_final',
                  label: 'Voltar ao início',
                }}
                href="#inicio"
                variant="outline"
              >
                Voltar ao início
              </TrackedButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ———————————————————— 12. Rodapé com nota expansível ———————————————————— */

export function Footer() {
  return (
    <footer data-behavior-section="rodape" className="relative pt-10 pb-10 px-5 sm:px-8">
      <div className="max-w-[720px] mx-auto text-center">
        <Reveal>
          <details className="group text-left inline-block w-full">
            <summary className="cursor-pointer list-none font-sans text-[11px] tracking-[0.2em] uppercase text-[#c6a46b]/70 hover:text-[#c6a46b] transition-colors text-center select-none">
              Nota sobre o conteúdo +
            </summary>
            <p className="mt-5 font-sans text-[12px] sm:text-[13px] leading-[1.8] text-[#f2eadb]/55">
              Psicopata — Dinastia em Risco é uma obra de ficção. Personagens, lugares e
              acontecimentos são inventados; qualquer semelhança com pessoas ou fatos reais é mera
              coincidência. A narrativa contém elementos de suspense e violência, próprios do
              gênero.
            </p>
          </details>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-10 font-sans text-[10px] tracking-[0.3em] uppercase text-[#f2eadb]/35">
            Sirin · Golden Teak · Chiang Rai
          </p>
        </Reveal>
      </div>
    </footer>
  )
}
