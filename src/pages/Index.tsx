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
        <PanoramicaHotel />
        <GaleriaHotel />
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

/* ———————————————————— 2. Hero cinematográfico ———————————————————— */

function Hero() {
  return (
    <section
      id="sirin"
      data-behavior-section="hero_sirin"
      className="relative min-h-dvh flex items-end sm:items-center overflow-hidden"
    >
      {/* Foto de Sirin à direita: máscara suave nas bordas + parallax sutil.
          Overlays só para legibilidade do texto à esquerda e na base. */}
      <div className="absolute inset-y-0 right-0 w-full sm:w-[58%] lg:w-[52%]">
        <FadedImage
          img="sirinHero"
          className="absolute inset-0"
          position="center top"
          parallax={26}
          priority
          imgStyle={{
            maskImage:
              'linear-gradient(to left, black 55%, transparent 96%), linear-gradient(to top, black 72%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to left, black 55%, transparent 96%), linear-gradient(to top, black 72%, transparent 100%)',
            maskComposite: 'intersect',
            WebkitMaskComposite: 'source-in',
          }}
          overlay={
            'linear-gradient(to right, #100d0a 12%, rgba(16,13,10,0.55) 45%, rgba(16,13,10,0) 72%), linear-gradient(to bottom, rgba(16,13,10,0.55) 0%, rgba(16,13,10,0) 25%, rgba(16,13,10,0) 65%, #100d0a 100%)'
          }
        />
      </div>

      {/* Texto à esquerda */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-8 pb-16 sm:pb-24 pt-28 sm:pt-32">
        <div className="max-w-[560px]">
          <Reveal>
            <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#c6a46b]">
              Chiang Rai, Tailândia · Uma história em duas vozes
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-5 font-serif text-[42px] leading-[1.05] sm:text-[64px] lg:text-[76px] text-[#f2eadb]">
              Você está em <em className="italic text-gold-gradient">boas mãos.</em>
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-6 font-sans text-[14px] sm:text-[15px] leading-[1.8] text-[#f2eadb]/80 max-w-[460px]">
              Eu sou Sirin. Cuido de cada detalhe no Golden Teak — inclusive daqueles que meus
              hóspedes preferem não notar.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-10">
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
    </section>
  )
}

/* ———————————————————— 3. Início da história ———————————————————— */

function InicioHistoria() {
  return (
    <section
      id="a-historia"
      data-behavior-section="inicio_historia"
      className="relative pt-20 pb-24 sm:pt-24 sm:pb-28"
    >
      <div className="max-w-[720px] mx-auto px-5 sm:px-8">
        <Reveal>
          <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#c6a46b]/85">
            Uma casa. Um nome. Uma herança.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="mt-6 font-serif text-[34px] leading-[1.12] sm:text-[52px] text-[#f2eadb]">
            Toda família guarda uma versão <em className="italic text-[#c6a46b]">da verdade.</em>
          </h2>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-7 font-sans text-[14px] sm:text-[15px] leading-[1.85] text-[#f2eadb]/75 max-w-[560px]">
            A minha começa numa poltrona de couro, num escritório antigo e num relógio que nunca
            parou. Meu pai caiu. Eu não me levantei logo.
          </p>
        </Reveal>
        <Reveal delay={360}>
          <blockquote className="mt-10 sm:mt-12 border-l-2 border-[#5c1a24] pl-6 sm:pl-8">
            <p className="font-serif italic text-[30px] sm:text-[44px] leading-[1.1] text-[#c6a46b]">
              “Onze minutos.”
            </p>
            <p className="mt-4 font-sans text-[13px] sm:text-[14px] leading-[1.8] text-[#f2eadb]/60 max-w-[480px]">
              O tempo exato que levei para fechar o livro-caixa, pegar o telefone e escolher a voz
              certa.
            </p>
          </blockquote>
        </Reveal>
      </div>
    </section>
  )
}

/* ———————————————————— 4. Cena panorâmica do Golden Teak ———————————————————— */

function PanoramicaHotel() {
  return (
    <section data-behavior-section="panoramica_golden_teak" className="relative">
      <figure className="relative overflow-hidden w-full aspect-[4/3] sm:aspect-[21/9]">
        <FadedImage
          img="lobby"
          className="absolute inset-0"
          position="center 40%"
          parallax={38}
          fade="vertical"
          imgStyle={{
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%), linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%), linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            maskComposite: 'intersect',
            WebkitMaskComposite: 'source-in',
          }}
          overlay={'radial-gradient(ellipse at center, transparent 34%, rgba(16,13,10,0.55) 82%)'}
        />
      </figure>
      <div className="absolute inset-0 flex items-end justify-center pb-8 sm:pb-14">
        <Reveal>
          <p className="font-serif italic text-[22px] sm:text-[32px] text-[#f2eadb] text-center px-6 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            Há lugares que oferecem mais do que abrigo.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ———————————————————— 5. Galeria editorial do hotel ———————————————————— */

function GaleriaHotel() {
  const legendas = [
    'O hotel também sabe guardar silêncio.',
    'As portas ficam abertas para quem sabe bater.',
    'Há decisões que passam de mão em mão.',
    'Eu me lembro de todos os nomes.',
  ]
  return (
    <section
      data-behavior-section="galeria_hotel"
      className="relative pt-16 sm:pt-20 pb-24 sm:pb-32"
    >
      {/* Linha 1 sangra além dos 1200px, costurando com a panorâmica acima */}
      <figure className="relative w-full max-w-[1440px] mx-auto px-0 sm:px-6 mb-8 sm:mb-14">
        <div className="relative aspect-[4/3] sm:aspect-[16/7]">
          <FadedImage
            img="corredorTemplo"
            className="absolute inset-0"
            position="center 55%"
            fade="all"
          />
          <figcaption className="absolute bottom-4 left-6 sm:bottom-8 sm:left-12 font-serif italic text-[19px] sm:text-[27px] text-[#f2eadb] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            {legendas[0]}
          </figcaption>
        </div>
      </figure>

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Linha 2: escritório (grande, mais baixo) + livro de hóspedes (vertical, mais alto) */}
        <div className="grid grid-cols-1 sm:grid-cols-[1.45fr_1fr] gap-10 sm:gap-12 items-center">
          <Reveal className="sm:translate-y-6">
            <figure className="relative aspect-[4/3]">
              <FadedImage img="escritorio" className="absolute inset-0" fade="all" />
              <figcaption className="absolute bottom-2 left-4 sm:bottom-5 sm:left-7 font-serif italic text-[17px] sm:text-[24px] text-[#f2eadb] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                {legendas[1]}
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={140} className="sm:-translate-y-8">
            <figure className="relative aspect-[4/3] sm:aspect-[3/4.4]">
              <FadedImage img="livroHospedes" className="absolute inset-0" fade="all" />
              <figcaption className="absolute bottom-2 left-4 sm:bottom-5 sm:left-7 font-serif italic text-[17px] sm:text-[24px] text-[#f2eadb] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                {legendas[2]}
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <p className="mt-10 sm:mt-16 font-serif italic text-[20px] sm:text-[28px] text-[#c6a46b] text-right">
            {legendas[3]}
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ———————————————————— 6. Documentos e segredos ———————————————————— */

function DocumentosSegredos() {
  return (
    <section data-behavior-section="documentos_segredos" className="relative py-16 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-center">
        <Reveal className="lg:-translate-y-10">
          <figure className="relative aspect-[4/3]">
            <FadedImage img="documentos" className="absolute inset-0" fade="all" />
          </figure>
        </Reveal>
        <div className="lg:translate-y-10">
          <Reveal>
            <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#c6a46b]/85">
              Aprendi cedo a observar.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-serif text-[30px] leading-[1.14] sm:text-[46px] text-[#f2eadb]">
              As pessoas dizem muito quando{' '}
              <em className="italic text-[#c6a46b]">acham que estão seguras.</em>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <blockquote className="mt-8 border-l-2 border-[#5c1a24] pl-6">
              <p className="font-serif italic text-[24px] sm:text-[34px] leading-[1.2] text-[#c6a46b]">
                “Medo, fome, vaidade, cansaço. As pessoas são simples.”
              </p>
            </blockquote>
          </Reveal>
          <Reveal delay={300}>
            <p className="mt-8 font-sans text-[14px] sm:text-[15px] leading-[1.85] text-[#f2eadb]/75">
              Eu gosto de rostos. De números. Do intervalo entre uma pergunta e a resposta. Não é
              curiosidade, exatamente. É uma forma de cuidar para que nada saia do lugar.
            </p>
          </Reveal>
          <Reveal delay={400}>
            <p className="mt-8 font-sans text-[11px] tracking-[0.26em] uppercase text-[#f2eadb]/55">
              Sirin Wongsakul — sua anfitriã
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ———————————————————— 7. Pausa visual: Sirin e a chuva ———————————————————— */

function PausaChuva() {
  return (
    <section data-behavior-section="pausa_chuva" className="relative">
      <div className="relative grid grid-cols-1 lg:grid-cols-2 items-center">
        <figure className="relative aspect-[4/3] sm:aspect-[4/5]">
          <FadedImage
            img="sirinJanela"
            className="absolute inset-0"
            position="center 30%"
            parallax={22}
            fade="all"
          />
        </figure>
        <div className="px-6 sm:px-12 lg:pr-20 py-14 sm:py-20 lg:pl-4">
          <Reveal>
            <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#c6a46b]/85">
              Entre uma chegada e outra
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="mt-5 font-serif text-[32px] leading-[1.12] sm:text-[48px] text-[#f2eadb]">
              Gosto de olhar <em className="italic text-[#c6a46b]">rostos.</em>
            </h2>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-7 font-sans text-[14px] sm:text-[15px] leading-[1.85] text-[#f2eadb]/75 max-w-[440px]">
              A chuva ajuda. As pessoas esquecem que estão sendo observadas.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ———————————————————— 8. Chegada da investigadora ———————————————————— */

function ChegadaCarter() {
  return (
    <section data-behavior-section="chegada_carter" className="relative">
      <div className="absolute inset-0 overflow-hidden">
        <FadedImage
          img="chegadaCarter"
          className="absolute inset-0"
          parallax={34}
          fade="vertical"
          imgStyle={{
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)',
          }}
          overlay={
            'linear-gradient(to bottom, #100d0a 0%, rgba(16,13,10,0.5) 30%, rgba(16,13,10,0.68) 70%, #100d0a 100%)'
          }
        />
      </div>
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 py-24 sm:py-36">
        <div className="max-w-[600px]">
          <Reveal>
            <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#c6a46b]">
              No domingo, uma hóspede diferente
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="mt-5 font-serif text-[34px] leading-[1.1] sm:text-[54px] text-[#f2eadb]">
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
            <div className="mt-10">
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

/* ———————————————————— 9. Duas narradoras ———————————————————— */

function DuasNarradoras() {
  return (
    <section
      id="duas-vozes"
      data-behavior-section="duas_narradoras"
      className="relative pt-20 sm:pt-28 pb-16 sm:pb-24"
    >
      <div className="max-w-[1000px] mx-auto px-5 sm:px-8">
        <Reveal>
          <h2 className="font-serif text-[30px] leading-[1.14] sm:text-[48px] text-[#f2eadb] text-center">
            A mesma história. <em className="italic text-[#c6a46b]">Dois modos de olhar.</em>
          </h2>
        </Reveal>

        <div className="mt-14 sm:mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          <Reveal>
            <div className="border-t border-[#c6a46b]/25 pt-8">
              <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-[#c6a46b]">
                Sirin Wongsakul
              </p>
              <p className="mt-6 font-serif italic text-[23px] sm:text-[30px] leading-[1.35] text-[#f2eadb]/90">
                “Eu conheço cada porta, cada pessoa e cada silêncio desta casa.”
              </p>
            </div>
          </Reveal>
          <Reveal delay={160} className="lg:translate-y-8">
            <div className="border-t border-[#5c1a24]/60 pt-8">
              <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-[#a64d5c]">
                Carter Wessoe
              </p>
              <p className="mt-6 font-serif italic text-[23px] sm:text-[30px] leading-[1.35] text-[#f2eadb]/90">
                “Ela lê uma cena como quem procura aquilo que todos preferiam deixar fora do
                quadro.”
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={280}>
          <p className="mt-14 sm:mt-20 text-center font-serif italic text-[18px] sm:text-[24px] text-[#c6a46b]/70">
            Você pode confiar em uma delas. Se isso ajudar.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ———————————————————— 10. Revelação do livro ———————————————————— */

function RevelacaoLivro() {
  return (
    <section
      id="o-livro"
      data-behavior-section="revelacao_livro"
      className="relative pt-16 sm:pt-24 pb-24 sm:pb-36"
    >
      {/* Sombra dourada de ambiente atrás da capa */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(198,164,107,0.14) 0%, rgba(198,164,107,0.05) 45%, transparent 70%)',
        }}
      />
      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-14 lg:gap-20 items-center">
        {/* Capa com leve efeito 3D (sem movimento se reduced-motion) */}
        <Reveal>
          <div className="book-3d-wrap mx-auto w-[240px] sm:w-[300px]">
            <LandingImg
              img="capa"
              imgClassName="book-3d w-full h-auto shadow-[0_30px_70px_rgba(0,0,0,0.75)]"
              loading="lazy"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#c6a46b]/85">
              Um livro da série, fora das temporadas
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-serif font-bold text-[56px] leading-[0.95] sm:text-[96px] tracking-[0.04em] text-gold-gradient">
              PSICOPATA
            </h2>
            <p className="mt-3 font-sans text-[13px] sm:text-[16px] tracking-[0.42em] uppercase text-[#f2eadb]/85">
              Dinastia em Risco
            </p>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-8 font-sans text-[14px] sm:text-[15px] leading-[1.85] text-[#f2eadb]/75 max-w-[480px]">
              Uma história que acontece entre Dinastia de Sal e Dinastia de Papel. A porta está
              aberta. O resto, você decide.
            </p>
          </Reveal>
          <Reveal delay={340}>
            <div className="mt-10">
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
      </div>
    </section>
  )
}

/* ———————————————————— 11. Convite final ———————————————————— */

function ConviteFinal() {
  return (
    <section id="final" data-behavior-section="convite_final" className="relative">
      <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <FadedImage
          img="chaOrquideas"
          className="absolute inset-0"
          parallax={24}
          imgStyle={{
            maskImage: 'radial-gradient(ellipse 120% 100% at 50% 50%, black 40%, transparent 92%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 120% 100% at 50% 50%, black 40%, transparent 92%)',
          }}
          overlay={
            'radial-gradient(ellipse at center, rgba(16,13,10,0.35) 0%, rgba(16,13,10,0.82) 75%, #100d0a 100%)'
          }
        />
        <div className="relative z-10 text-center px-6 py-28 sm:py-40">
          <Reveal>
            <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#c6a46b]">
              A mesa está posta.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="mt-6 font-serif italic text-[36px] leading-[1.08] sm:text-[60px] text-[#f2eadb]">
              Fique mais um pouco. <span className="text-[#c6a46b]">Eu insisto.</span>
            </h2>
          </Reveal>
          <Reveal delay={260}>
            <div className="mt-12">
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

function Footer() {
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
