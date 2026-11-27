import React, { useEffect, useRef, useState } from 'react'
import { trackPageView, trackContentsViewed } from '@/lib/tracking'
import { initBehaviorTracking, registerBehaviorSection } from '@/lib/behaviorTracking'
import { AmazonButton, SectionDivider, AMAZON_PRIMEIRO_URL } from '@/components/AmazonButton'
import { useRevealOnScroll } from '@/hooks/use-reveal'
import {
  QueenSilhouette,
  FallenQueenSilhouette,
  LensIcon,
  DuelIcon,
  CrownIcon,
} from '@/components/chess-icons'

import capaPsicopata from '@/assets/livro-psicopata-1-f9909.jpg'
import imgDamas from '@/assets/rainha-dourada-contra-rubi-sob-a-chuva-1-d563e.png'
import imgCarter from '@/assets/conflito-a-luz-das-persianas-4-0b03b.png'
import imgPatio from '@/assets/patio-tailandes-iluminado-apos-a-chuva-3-f07c1.png'

/* Reveal helper: wraps children in a div that fades in on scroll */
function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const observe = useRevealOnScroll()
  return (
    <div ref={(node) => observe(node)} className={`reveal ${className}`}>
      {children}
    </div>
  )
}

export default function Index() {
  const topButtonRef = useRef<HTMLDivElement>(null)
  const closingButtonRef = useRef<HTMLDivElement>(null)
  // Observed inner element of S5 (queens composition): small enough to be fully visible on phones
  const queensRef = useRef<HTMLDivElement>(null)
  // Rastreamento comportamental: refs das seções reais da landing (exposição visual)
  const heroSectionRef = useRef<HTMLElement>(null)
  const sectionRefs = {
    duas: useRef<HTMLElement>(null),
    chiang: useRef<HTMLElement>(null),
    jogadas: useRef<HTMLElement>(null),
    historia: useRef<HTMLElement>(null),
    capitulo: useRef<HTMLElement>(null),
    sobre: useRef<HTMLElement>(null),
    final: useRef<HTMLElement>(null),
    aviso: useRef<HTMLElement>(null),
    serie: useRef<HTMLElement>(null),
  }

  // Mobile fixed bar visibility state
  const [showMobileBar, setShowMobileBar] = useState(false)

  useEffect(() => {
    // 1. Trigger page_viewed (and server Conversions API) once per visit
    trackPageView()

    // 1b. Rastreamento comportamental interno (behavior_events): page_viewed,
    // scroll_depth e ciclo de vida de saída. Nunca toca Pixel/Conversions API.
    initBehaviorTracking()

    // 1c. Registra as seções reais da landing para section_viewed
    // (IntersectionObserver, primeira exposição por sessão).
    const sectionEls = [
      heroSectionRef.current,
      sectionRefs.duas.current,
      sectionRefs.chiang.current,
      sectionRefs.jogadas.current,
      sectionRefs.historia.current,
      sectionRefs.capitulo.current,
      sectionRefs.sobre.current,
      sectionRefs.final.current,
      sectionRefs.aviso.current,
      sectionRefs.serie.current,
    ]
    sectionEls.forEach((el) => registerBehaviorSection(el))

    // 2. Observer for the queens composition inside S5: trigger contents_viewed at 50% visibility.
    // Observing the whole section never reaches 50% on small screens (it is taller than the viewport).
    const queensEl = queensRef.current
    let storyObserver: IntersectionObserver | null = null
    if (queensEl) {
      storyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
              trackContentsViewed()
            }
          })
        },
        { threshold: 0.5 },
      )
      storyObserver.observe(queensEl)
    }

    // 3. Observers for Mobile Fixed Bottom Bar:
    // Appears when top button leaves the screen, hides when closing button enters the screen.
    const topBtn = topButtonRef.current
    const closingBtn = closingButtonRef.current

    let isTopVisible = true
    let isClosingVisible = false

    const updateMobileBar = () => {
      // Visible if top button has scrolled off and closing button is not yet on screen
      setShowMobileBar(!isTopVisible && !isClosingVisible)
    }

    let topObserver: IntersectionObserver | null = null
    if (topBtn) {
      topObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isTopVisible = entry.isIntersecting
            updateMobileBar()
          })
        },
        { threshold: 0.1 },
      )
      topObserver.observe(topBtn)
    }

    let closingObserver: IntersectionObserver | null = null
    if (closingBtn) {
      closingObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isClosingVisible = entry.isIntersecting
            updateMobileBar()
          })
        },
        { threshold: 0.1 },
      )
      closingObserver.observe(closingBtn)
    }

    return () => {
      if (storyObserver && queensEl) storyObserver.unobserve(queensEl)
      if (topObserver && topBtn) topObserver.unobserve(topBtn)
      if (closingObserver && closingBtn) closingObserver.unobserve(closingBtn)
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#090706] text-[#E9DFCF] selection:bg-[#D9B66F] selection:text-[#090706]">
      {/* ============ S1 — HERO ============ */}
      <header
        ref={heroSectionRef}
        data-behavior-section="hero"
        data-behavior-label="Hero: capa e chamada principal"
        className="relative overflow-hidden bg-[#090706] border-b border-[#390D18]/40"
        style={{ minHeight: '100svh' }}
      >
        {/* Mobile: full-bleed cinematic image; Desktop: left text, right cover */}
        <div className="relative z-10 max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 min-h-[100svh] flex flex-col sm:justify-center py-0 sm:py-12">
          {/* Mobile Layout (≤ 640px) */}
          <div className="flex flex-col sm:hidden min-h-[100svh]">
            {/* Hero image: two queens, rain, Thai architecture */}
            <div className="relative w-full">
              <img
                src={imgDamas}
                alt="Duas rainhas de xadrez monumentais, uma dourada e uma vermelho-escura, frente a frente sobre um tabuleiro molhado pela chuva, com arquitetura tailandesa iluminada, orquídeas vermelhas e peças caídas ao fundo."
                width={1696}
                height={974}
                fetchPriority="high"
                className="w-full h-auto object-cover"
              />
              {/* Fade to black under the image */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#090706]"
              />
            </div>

            {/* Title block */}
            <div className="flex-1 flex flex-col items-center justify-center text-center px-1 py-6">
              <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#D9B66F] mb-1">
                DINASTIA EM RISCO
              </p>
              <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#B58A43] mb-3">
                UM THRILLER POLICIAL
              </p>
              <h1 className="text-[52px] leading-[1] font-bold text-gold-gradient tracking-tight mb-4">
                PSICOPATA
              </h1>
              <p className="font-serif text-[19px] leading-[1.4] text-[#E9DFCF] max-w-[340px] mb-2">
                Duas mulheres. Uma investigação. Um jogo em que ninguém revela todas as cartas.
              </p>
              <p className="font-serif text-[15px] leading-[1.5] text-[#B58A43] max-w-[340px] mb-1">
                Carter Wessoe é uma detetive em busca de respostas. Sirin Wongsakul sabe muito mais
                do que demonstra.
              </p>
              <p className="font-serif italic text-[14px] leading-[1.5] text-[#B9A98D] max-w-[320px] mb-5">
                Em Chiang Rai, a verdade pode ser a jogada mais perigosa de todas.
              </p>

              {/* Observed top button for mobile sticky bar trigger */}
              <div ref={topButtonRef} className="w-full max-w-[340px]">
                <AmazonButton className="w-full">Ler na Amazon</AmazonButton>
              </div>
            </div>
          </div>

          {/* Desktop & Tablet Layout (> 640px): text over full-bleed background */}
          <div className="hidden sm:grid sm:grid-cols-12 sm:gap-10 lg:gap-14 items-center py-6">
            {/* Image as full-bleed background on desktop */}
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 pointer-events-none"
              style={{
                backgroundImage: `url('${imgDamas}')`,
                backgroundPosition: 'center 30%',
                backgroundSize: 'cover',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-r from-[#090706] via-[#090706]/88 to-[#090706]/35 pointer-events-none"
            />

            {/* Text left column */}
            <div className="sm:col-span-12 lg:col-span-10 flex flex-col items-start text-left">
              <p className="font-sans text-[13px] uppercase tracking-[0.24em] text-[#D9B66F] mb-2">
                DINASTIA EM RISCO
              </p>
              <p className="font-sans text-[11px] uppercase tracking-[0.32em] text-[#B58A43] mb-5">
                UM THRILLER POLICIAL
              </p>
              <h1 className="text-[72px] lg:text-[96px] leading-[1] font-bold text-gold-gradient tracking-tight mb-5">
                PSICOPATA
              </h1>
              <p className="font-serif text-[24px] lg:text-[27px] leading-[1.4] text-[#E9DFCF] max-w-[540px] mb-4">
                Duas mulheres. Uma investigação. Um jogo em que ninguém revela todas as cartas.
              </p>
              <p className="font-serif text-[19px] lg:text-[21px] leading-[1.6] text-[#B58A43] max-w-[520px] mb-2">
                Carter Wessoe é uma detetive em busca de respostas. Sirin Wongsakul sabe muito mais
                do que demonstra.
              </p>
              <p className="font-serif italic text-[17px] lg:text-[19px] leading-[1.6] text-[#B9A98D] max-w-[480px] mb-8">
                Em Chiang Rai, a verdade pode ser a jogada mais perigosa de todas.
              </p>

              {/* Observed top button (desktop): keeps the mobile sticky bar trigger */}
              <div ref={topButtonRef} className="w-full sm:w-[320px]">
                <AmazonButton
                  className="w-full"
                  behaviorId="amazon_button_1"
                  behaviorPosition={1}
                  behaviorSection="hero"
                  behaviorLabel="Ler na Amazon — hero"
                >
                  Ler na Amazon
                </AmazonButton>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative">
        {/* ============ S2 — DUAS MULHERES. DOIS JOGOS. ============ */}
        <section
          ref={sectionRefs.duas}
          data-behavior-section="duas_mulheres"
          data-behavior-label="Duas mulheres. Dois jogos."
          aria-labelledby="duas-heading"
          className="bg-[#160D0A] py-16 sm:py-24 px-4 sm:px-6 border-t border-b border-[#390D18]/40"
        >
          <div className="max-w-[1180px] mx-auto">
            <Reveal>
              <h2 className="text-[34px] sm:text-[46px] leading-tight font-semibold text-gold-gradient mb-10 sm:mb-14 text-center">
                DUAS MULHERES. DOIS JOGOS.
              </h2>
            </Reveal>

            <Reveal>
              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-8 md:gap-0 items-stretch">
                {/* Left: Carter (gold) */}
                <article
                  className="relative rounded-[6px] border border-[#B58A43]/30 bg-[#090706]/80 p-6 sm:p-8 flex flex-col items-center text-center md:items-start md:text-left overflow-hidden"
                  style={{ boxShadow: '0 0 40px rgba(181, 138, 67, 0.08) inset' }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-30"
                    style={{ background: 'radial-gradient(circle, #B58A43 0%, transparent 70%)' }}
                  />
                  <QueenSilhouette className="w-16 h-16 text-[#B58A43] mb-4" />
                  <h3 className="font-sans text-[20px] font-bold uppercase tracking-[0.14em] text-[#D9B66F] mb-3">
                    CARTER WESSOE
                  </h3>
                  <p className="font-serif text-[18px] sm:text-[19px] leading-[1.7] text-[#E9DFCF]">
                    Uma detetive que procura respostas, observa detalhes e sabe que nem toda verdade
                    é revelada espontaneamente.
                  </p>
                </article>

                {/* Center: board composition */}
                <div
                  aria-hidden="true"
                  className="relative flex flex-col items-center justify-center px-2 md:px-4"
                >
                  {/* Vertical gold line (desktop) / horizontal (mobile) */}
                  <div className="md:hidden w-40 h-px gold-divider-line mb-4" />
                  {/* Suggested board: alternating squares */}
                  <div className="grid grid-cols-4 grid-rows-4 w-28 h-28 rounded-sm overflow-hidden opacity-90 border border-[#B58A43]/40">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <div
                        key={i}
                        style={{
                          background: (Math.floor(i / 4) + i) % 2 === 0 ? '#160D0A' : '#390D18',
                        }}
                      />
                    ))}
                  </div>
                  <FallenQueenSilhouette className="w-8 h-8 text-[#721B2B] mt-3 rotate-[-18deg] opacity-80" />
                  <div className="hidden md:block w-px flex-1 gold-divider-line mt-4" />
                  <div className="md:hidden w-40 h-px gold-divider-line mt-4" />
                </div>

                {/* Right: Sirin (wine) */}
                <article
                  className="relative rounded-[6px] border border-[#721B2B]/50 bg-[#090706]/80 p-6 sm:p-8 flex flex-col items-center text-center md:items-start md:text-left overflow-hidden"
                  style={{ boxShadow: '0 0 40px rgba(114, 27, 43, 0.12) inset' }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-30"
                    style={{ background: 'radial-gradient(circle, #721B2B 0%, transparent 70%)' }}
                  />
                  <QueenSilhouette className="w-16 h-16 text-[#721B2B] mb-4" />
                  <h3 className="font-sans text-[20px] font-bold uppercase tracking-[0.14em] text-[#B43A50] mb-3 [text-shadow:0_0_18px_rgba(114,27,43,0.9)]">
                    SIRIN WONGSAKUL
                  </h3>
                  <p className="font-serif text-[18px] sm:text-[19px] leading-[1.7] text-[#E9DFCF]">
                    Uma mulher cercada por poder e segredos, que conhece o valor de uma informação e
                    sabe que nem toda jogada precisa ser anunciada.
                  </p>
                </article>
              </div>
            </Reveal>

            <Reveal>
              <div className="mt-12 sm:mt-16 text-center max-w-[640px] mx-auto">
                <p className="font-sans text-[18px] sm:text-[22px] font-bold uppercase tracking-[0.18em] text-[#D9B66F] mb-8">
                  ELAS SE OBSERVAM. SE TESTAM. SE MANIPULAM.
                </p>
                <p className="font-serif text-[24px] sm:text-[32px] leading-[1.3] font-semibold text-[#E9DFCF] mb-6">
                  Duas mulheres inteligentes. Duas formas de exercer controle.
                </p>
                <p className="font-serif text-[19px] sm:text-[22px] leading-[1.7] text-[#E9DFCF] mb-5">
                  Carter acredita que está conduzindo a investigação. Sirin sabe que cada resposta
                  pode ser uma armadilha.
                </p>
                <p className="font-serif text-[18px] sm:text-[20px] leading-[1.7] text-[#B9A98D]">
                  Entre perguntas calculadas, verdades incompletas e jogos de influência, descobrir
                  quem manipula quem pode ser mais difícil do que solucionar o desaparecimento.
                </p>
              </div>
            </Reveal>
          </div>

          <SectionDivider />
        </section>

        {/* ============ S3 — UMA INVESTIGAÇÃO EM CHIANG RAI ============ */}
        <section
          ref={sectionRefs.chiang}
          data-behavior-section="chiang_rai"
          data-behavior-label="Uma investigação em Chiang Rai"
          aria-labelledby="chiang-heading"
          className="relative py-20 sm:py-32 px-4 sm:px-6 overflow-hidden"
        >
          {/* Background: Thai courtyard after the rain */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `url('${imgPatio}')`,
              backgroundPosition: 'center',
              backgroundSize: 'cover',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#090706] via-[#090706]/78 to-[#090706] pointer-events-none"
          />

          <div className="relative z-10 max-w-[680px] mx-auto text-center">
            <Reveal>
              <p className="font-sans text-[12px] uppercase tracking-[0.28em] text-[#B58A43] mb-4">
                UMA INVESTIGAÇÃO EM CHIANG RAI
              </p>
              <h2 className="text-[30px] sm:text-[42px] leading-[1.15] font-semibold text-[#E9DFCF] mb-8">
                DOIS AMERICANOS DESAPARECERAM. A VERDADE ESTÁ À ESPREITA.
              </h2>
            </Reveal>
            <Reveal>
              <div className="space-y-5 font-serif text-[18px] sm:text-[20px] leading-[1.7] text-[#E9DFCF]">
                <p>
                  Em Chiang Rai, o desaparecimento de dois americanos coloca Carter Wessoe diante de
                  uma investigação que vai muito além das primeiras pistas.
                </p>
                <p>
                  Entre segredos familiares, interesses ocultos e informações cuidadosamente
                  controladas, cada descoberta abre novas perguntas.
                </p>
                <p className="italic text-[#D9B66F]">
                  E uma aproximação aparentemente cordial pode esconder muito mais do que parece.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============ S4 — NEM TODA JOGADA É VISÍVEL ============ */}
        <section
          ref={sectionRefs.jogadas}
          data-behavior-section="jogadas_invisiveis"
          data-behavior-label="Nem toda jogada é visível"
          aria-labelledby="jogadas-heading"
          className="bg-[#160D0A] py-16 sm:py-24 px-4 sm:px-6 border-t border-[#390D18]/40"
        >
          <div className="max-w-[1180px] mx-auto">
            <Reveal>
              <h2 className="text-[32px] sm:text-[42px] leading-tight font-semibold text-gold-gradient mb-10 sm:mb-14 text-center">
                NEM TODA JOGADA É VISÍVEL
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
              {/* Block 1: Investigation */}
              <Reveal>
                <article className="h-full bg-[#090706]/70 rounded-[6px] overflow-hidden border border-[#B58A43]/25">
                  <img
                    src={imgCarter}
                    alt="Recorte: rainha dourada sobre tabuleiro de mármore, com mapa antigo, fotografias, canaeta e xícara de chá à luz quente de persianas."
                    loading="lazy"
                    width={768}
                    height={440}
                    className="w-full h-44 object-cover object-top"
                    style={{ objectPosition: '50% 18%' }}
                  />
                  <div className="p-6">
                    <h3 className="font-sans text-[18px] font-bold uppercase tracking-[0.14em] text-[#D9B66F] mb-2">
                      INVESTIGAÇÃO
                    </h3>
                    <p className="font-serif text-[18px] sm:text-[19px] leading-[1.7] text-[#B9A98D]">
                      Pistas, desaparecimentos e verdades escondidas sob versões cuidadosamente
                      construídas.
                    </p>
                  </div>
                </article>
              </Reveal>

              {/* Block 2: Psychological games */}
              <Reveal>
                <article className="h-full bg-[#090706]/70 rounded-[6px] overflow-hidden border border-[#721B2B]/35">
                  <div
                    className="w-full h-44 relative overflow-hidden"
                    style={{
                      background:
                        'radial-gradient(ellipse at 30% 30%, #390D18 0%, #160D0A 55%, #090706 100%)',
                    }}
                    aria-hidden="true"
                  >
                    {/* Two queens facing each other, board suggested by light */}
                    <QueenSilhouette className="absolute left-[16%] bottom-4 w-14 h-14 text-[#B58A43]/85" />
                    <QueenSilhouette className="absolute right-[16%] bottom-4 w-14 h-14 text-[#721B2B]" />
                    <div className="absolute bottom-0 inset-x-0 h-16 opacity-40" />
                    <DuelIcon className="absolute top-4 right-4 w-6 h-6 text-[#721B2B]" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-sans text-[18px] font-bold uppercase tracking-[0.14em] text-[#D9B66F] mb-2">
                      JOGOS PSICOLÓGICOS
                    </h3>
                    <p className="font-serif text-[18px] sm:text-[19px] leading-[1.7] text-[#B9A98D]">
                      Duas perspectivas, duas narradoras e uma relação em que confiança e
                      manipulação se confundem.
                    </p>
                  </div>
                </article>
              </Reveal>

              {/* Block 3: Secrets and power */}
              <Reveal>
                <article className="h-full bg-[#090706]/70 rounded-[6px] overflow-hidden border border-[#B58A43]/25">
                  <div
                    className="w-full h-44 relative overflow-hidden"
                    style={{
                      background:
                        'radial-gradient(ellipse at 70% 30%, #390D18 0%, #160D0A 55%, #090706 100%)',
                    }}
                    aria-hidden="true"
                  >
                    {/* Courtyard recorte (lanterns side) as light veil + crown icon */}
                    <img
                      src={imgPatio}
                      alt="Recorte: pátio de hotel antigo tailandês à noite, com lanternas douradas refletidas no piso molhado e cortinas vermelhas."
                      loading="lazy"
                      width={768}
                      height={440}
                      className="absolute inset-0 w-full h-full object-cover opacity-70"
                      style={{ objectPosition: '20% 60%' }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#090706]/85 to-transparent"
                    />
                    <CrownIcon className="absolute top-4 right-4 w-6 h-6 text-[#D9B66F]" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-sans text-[18px] font-bold uppercase tracking-[0.14em] text-[#D9B66F] mb-2">
                      SEGREDOS E PODER
                    </h3>
                    <p className="font-serif text-[18px] sm:text-[19px] leading-[1.7] text-[#B9A98D]">
                      Uma trama de interesses, influência e escolhas cujas consequências vão muito
                      além do que parece.
                    </p>
                  </div>
                </article>
              </Reveal>
            </div>
          </div>

          <SectionDivider />
        </section>

        {/* ============ S5 — CONHEÇA A HISTÓRIA (contents_viewed trigger) ============ */}
        <section
          ref={sectionRefs.historia}
          data-behavior-section="historia"
          data-behavior-label="Conheça a história"
          aria-labelledby="historia-heading"
          className="bg-[#090706] py-16 sm:py-24 px-4 sm:px-6"
        >
          <div className="max-w-[680px] mx-auto text-center">
            <Reveal>
              <p className="font-sans text-[12px] uppercase tracking-[0.28em] text-[#B58A43] mb-4">
                CONHEÇA A HISTÓRIA
              </p>
              <h2 className="text-[32px] sm:text-[44px] leading-tight font-semibold text-gold-gradient mb-10">
                UMA HISTÓRIA CONTADA POR DOIS LADOS.
              </h2>
            </Reveal>

            {/* Two queens facing each other, thin gold line between them */}
            <Reveal>
              <div
                ref={queensRef}
                className="flex items-center justify-center gap-5 sm:gap-8 mb-10"
                aria-hidden="true"
              >
                <QueenSilhouette className="w-14 sm:w-16 h-14 sm:h-16 text-[#B58A43]" />
                <div className="w-16 sm:w-24 h-px gold-divider-line" />
                <QueenSilhouette className="w-14 sm:w-16 h-14 sm:h-16 text-[#721B2B]" />
              </div>
            </Reveal>

            <Reveal>
              <div className="space-y-5 font-serif text-[18px] sm:text-[20px] leading-[1.7] text-[#E9DFCF]">
                <p>
                  Em Psicopata, Carter Wessoe e Sirin Wongsakul narram suas próprias perspectivas em
                  primeira pessoa.
                </p>
                <p>
                  O leitor acompanha os acontecimentos por diferentes olhares, descobrindo que a
                  mesma situação pode adquirir significados completamente diferentes dependendo de
                  quem está contando.
                </p>
                <p className="italic text-[#D9B66F]">
                  O que uma personagem revela pode ser tão importante quanto aquilo que escolhe
                  esconder.
                </p>
                <p className="text-[#B9A98D]">
                  A narrativa conduz o leitor por uma investigação policial, relações de poder,
                  manipulação psicológica e segredos que se revelam aos poucos.
                </p>
              </div>
            </Reveal>
          </div>

          <SectionDivider />
        </section>

        {/* ============ S6 — LEIA O PRIMEIRO CAPÍTULO ============ */}
        <section
          ref={sectionRefs.capitulo}
          data-behavior-section="primeiro_capitulo"
          data-behavior-label="Leia o primeiro capítulo"
          aria-labelledby="capitulo-heading"
          className="bg-[#160D0A] py-16 sm:py-24 px-4 sm:px-6 border-y border-[#390D18]/40"
        >
          <div className="max-w-[620px] mx-auto text-center">
            <Reveal>
              <h2 className="text-[30px] sm:text-[40px] leading-tight font-semibold text-gold-gradient mb-6">
                ANTES DE CONHECER A VERDADE, LEIA O COMEÇO.
              </h2>
              <p className="font-serif text-[18px] sm:text-[20px] leading-[1.65] text-[#E9DFCF] mb-8">
                Entre em Chiang Rai e conheça uma história em que até o silêncio pode esconder uma
                intenção.
              </p>
              <div className="w-full sm:w-[340px] mx-auto">
                <AmazonButton
                  className="w-full"
                  behaviorId="amazon_button_2"
                  behaviorPosition={2}
                  behaviorSection="primeiro_capitulo"
                  behaviorLabel="Ler na Amazon — primeiro capítulo"
                >
                  Ler na Amazon
                </AmazonButton>
              </div>
            </Reveal>
          </div>

          <SectionDivider />
        </section>

        {/* ============ S7 — SOBRE O LIVRO ============ */}
        <section
          ref={sectionRefs.sobre}
          data-behavior-section="sobre_o_livro"
          data-behavior-label="Sobre o livro"
          aria-labelledby="sobre-heading"
          className="bg-[#090706] py-16 sm:py-24 px-4 sm:px-6"
        >
          <div className="max-w-[980px] mx-auto grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-10 sm:gap-14 items-center">
            <Reveal>
              <div className="flex justify-center">
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-1 rounded-lg bg-gradient-to-tr from-[#B58A43]/20 to-[#721B2B]/10 blur-lg opacity-50"
                  />
                  <img
                    src={capaPsicopata}
                    alt="Capa do ebook Psicopata, de Mariana de Oliveira: cena noturna e quente sobre o rio, com templo ao entardecer, tigela de latão com flor de frangipani, pétalas com gotas de sangue, caixa entalhada com elefantes, fotografias e mapa de Chiang Rai sobre madeira escura."
                    loading="lazy"
                    width={1080}
                    height={1620}
                    className="relative max-h-[420px] w-auto object-contain rounded-md shadow-2xl drop-shadow-[0_16px_30px_rgba(0,0,0,0.9)] border border-[#D9B66F]/25"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div>
                <h2 className="text-[40px] sm:text-[52px] leading-tight font-bold text-gold-gradient mb-2 text-center sm:text-left">
                  PSICOPATA
                </h2>
                <div className="w-24 h-px gold-divider-line mb-8 mx-auto sm:mx-0" />
                <dl className="space-y-5 font-serif text-[18px] sm:text-[19px] leading-[1.7]">
                  {[
                    ['Título', 'Psicopata'],
                    ['Autora', 'Mariana de Oliveira.'],
                    ['Série', 'Dinastia em Risco.'],
                    ['Gênero', 'Suspense policial · Thriller psicológico'],
                    ['Ambientação', 'Chiang Rai, Tailândia.'],
                    ['Formato', 'Livro disponível na Amazon Kindle.'],
                    [
                      'Narrativa',
                      'Primeira pessoa, com capítulos narrados por Carter Wessoe e Sirin Wongsakul.',
                    ],
                  ].map(([term, desc]) => (
                    <div
                      key={term}
                      className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                    >
                      <dt className="font-sans text-[12px] uppercase tracking-[0.18em] text-[#B58A43] sm:w-32 shrink-0">
                        {term}
                      </dt>
                      <dd className="text-[#E9DFCF]">{desc}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============ S8 — CHAMADA FINAL ============ */}
        <section
          ref={sectionRefs.final}
          data-behavior-section="chamada_final"
          data-behavior-label="Chamada final"
          aria-labelledby="final-heading"
          className="relative py-24 sm:py-36 px-4 sm:px-6 overflow-hidden text-center"
        >
          {/* Background: two queens recorte */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `url('${imgDamas}')`,
              backgroundPosition: 'center 40%',
              backgroundSize: 'cover',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#090706]/85 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#090706] via-transparent to-[#090706] pointer-events-none"
          />

          <div className="relative z-10 max-w-[640px] mx-auto flex flex-col items-center">
            <Reveal>
              <h2 className="text-[44px] sm:text-[64px] leading-[1.05] font-bold text-gold-gradient tracking-tight mb-6">
                O JOGO JÁ COMEÇOU.
              </h2>
              <p className="font-serif text-[19px] sm:text-[22px] leading-[1.6] text-[#E9DFCF] mb-2">
                Você já conhece a investigação e as peças em jogo. Falta atravessar a última linha
                de perguntas.
              </p>
              <p className="font-serif italic text-[18px] sm:text-[20px] text-[#D9B66F] mb-6">
                Descubra Psicopata.
              </p>
              <p className="font-serif text-[18px] sm:text-[20px] leading-[1.7] text-[#E9DFCF] mb-10">
                Entre na investigação. Descubra os segredos. E tente descobrir quem está realmente
                no controle.
              </p>
            </Reveal>

            {/* Observed closing button for mobile sticky bar trigger */}
            <div ref={closingButtonRef} className="w-full sm:w-[380px] mb-10">
              <Reveal>
                <AmazonButton
                  className="w-full min-h-[64px] text-[18px]"
                  behaviorId="amazon_button_3"
                  behaviorPosition={3}
                  behaviorSection="chamada_final"
                  behaviorLabel="Comprar na Amazon — chamada final"
                >
                  Comprar na Amazon
                </AmazonButton>
              </Reveal>
            </div>

            {/* Cover appearing again, small */}
            <Reveal>
              <img
                src={capaPsicopata}
                alt="Capa do ebook Psicopata, de Mariana de Oliveira."
                loading="lazy"
                width={1080}
                height={1620}
                className="max-h-[180px] w-auto object-contain rounded shadow-xl border border-[#D9B66F]/20"
              />
            </Reveal>
          </div>
        </section>

        {/* ============ S9 — AVISO DE CONTEÚDO ============ */}
        <section
          ref={sectionRefs.aviso}
          data-behavior-section="aviso_conteudo"
          data-behavior-label="Aviso de conteúdo"
          aria-labelledby="aviso-heading"
          className="bg-[#090706] py-12 sm:py-16 px-4 sm:px-6"
        >
          <div className="max-w-[620px] mx-auto">
            <div className="bg-[#160D0A] rounded-[6px] border-l-[3px] border-l-[#721B2B] p-6 sm:p-8 shadow-lg border-y border-r border-[#390D18]/40">
              <h2 className="text-[20px] sm:text-[24px] font-semibold text-[#E9DFCF] mb-3 tracking-tight">
                Aviso de conteúdo
              </h2>
              <p className="font-serif text-[16px] sm:text-[18px] leading-[1.65] text-[#B9A98D]">
                Esta obra aborda tráfico de pessoas, tortura, homicídio, violência psicológica,
                manipulação, violência sexual sugerida e automutilação.
              </p>
            </div>
          </div>
        </section>

        {/* ============ S10 — SÉRIE DINASTIA EM RISCO ============ */}
        <section
          ref={sectionRefs.serie}
          data-behavior-section="serie_dinastia"
          data-behavior-label="Série Dinastia em Risco"
          aria-labelledby="serie-heading"
          className="bg-[#160D0A] py-16 sm:py-24 px-4 sm:px-6 border-t border-[#390D18]/40"
        >
          <div className="max-w-[620px] mx-auto text-center sm:text-left">
            <Reveal>
              <h2 className="text-[32px] sm:text-[42px] leading-tight font-semibold text-gold-gradient mb-4 text-center sm:text-left">
                Série Dinastia em Risco
              </h2>
              <p className="font-serif text-[17px] sm:text-[19px] leading-[1.6] text-[#B9A98D] mb-8 text-center sm:text-left">
                Psicopata é um livro complementar da série: a história se passa entre Dinastia de
                Sal e Dinastia de Papel. Ordem de leitura:
              </p>
            </Reveal>

            <ol className="space-y-3 font-serif text-[18px] sm:text-[20px] text-[#E9DFCF] max-w-[420px] mx-auto sm:mx-0">
              <li className="flex items-center space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B58A43]/50" />
                <span>Dinastia de Vidro</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B58A43]/50" />
                <span>Dinastia de Espelhos</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B58A43]/50" />
                <span>Dinastia de Porcelana</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B58A43]/50" />
                <span>Dinastia de Seda</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B58A43]/50" />
                <span>Dinastia de Sal</span>
              </li>
              <li className="flex items-center space-x-3 font-bold text-[#D9B66F]">
                <span className="text-[#D9B66F] text-[18px]" aria-hidden="true">
                  ◆
                </span>
                <span className="text-gold-gradient font-semibold">Psicopata</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B58A43]/50" />
                <span>Dinastia de Papel</span>
              </li>
            </ol>

            {/* Único link que não leva ao Psicopata e não dispara amazon_click */}
            <div className="mt-10 pt-6 border-t border-[#390D18]/50 text-center sm:text-left">
              <a
                href={AMAZON_PRIMEIRO_URL}
                target="_blank"
                rel="noopener"
                className="font-serif text-[16px] text-[#B9A98D] hover:text-[#E9DFCF] underline underline-offset-4 decoration-[#B58A43]/40 hover:decoration-[#D9B66F] transition-colors"
              >
                Comece pelo primeiro: Dinastia de Vidro
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#090706] py-12 px-4 sm:px-6 text-center border-t border-[#390D18]/30">
          <p className="font-sans text-[12px] sm:text-[13px] leading-[1.6] text-[#B9A98D]/80 max-w-[480px] mx-auto">
            Esta é uma obra de ficção. As famílias, as empresas, o hotel e todas as pessoas do livro
            foram inventados.
          </p>
        </footer>
      </main>

      {/* MOBILE FIXED BOTTOM BAR (≤ 640px) */}
      {/* Controlled by IntersectionObserver with safe-area-inset-bottom */}
      <aside
        aria-label="Ação de leitura na Amazon"
        className={`sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#090706]/95 backdrop-blur-md border-t border-[#D9B66F]/20 px-4 pt-3 pb-3 safe-area-bottom shadow-[0_-8px_20px_rgba(0,0,0,0.8)] transition-all duration-300 ease-out ${
          showMobileBar
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-[380px] mx-auto">
          <AmazonButton
            className="w-full"
            behaviorId="amazon_button_4"
            behaviorPosition={4}
            behaviorSection="sticky_mobile"
            behaviorLabel="Ler na Amazon — barra fixa mobile"
          >
            Ler na Amazon
          </AmazonButton>
        </div>
      </aside>
    </div>
  )
}
