import React, { useEffect, useRef, useState } from 'react'
import { trackPageView, trackContentsViewed } from '@/lib/tracking'
import { AmazonButton, SectionDivider, AMAZON_PRIMEIRO_URL } from '@/components/AmazonButton'
import capaPsicopata from '@/assets/livro-psicopata-1-f9909.jpg'

export default function Index() {
  const topButtonRef = useRef<HTMLDivElement>(null)
  const closingButtonRef = useRef<HTMLDivElement>(null)
  const excerptSectionRef = useRef<HTMLElement>(null)

  // Mobile fixed bar visibility state
  const [showMobileBar, setShowMobileBar] = useState(false)

  useEffect(() => {
    // 1. Trigger page_viewed (and server Conversions API) once per visit
    trackPageView()

    // 2. Observer for excerpt section: trigger contents_viewed at 50% visibility
    const excerptEl = excerptSectionRef.current
    let excerptObserver: IntersectionObserver | null = null
    if (excerptEl) {
      excerptObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
              trackContentsViewed()
            }
          })
        },
        { threshold: 0.5 },
      )
      excerptObserver.observe(excerptEl)
    }

    // 3. Observers for Mobile Fixed Bottom Bar (Section 9):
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
      if (excerptObserver && excerptEl) excerptObserver.unobserve(excerptEl)
      if (topObserver && topBtn) topObserver.unobserve(topBtn)
      if (closingObserver && closingBtn) closingObserver.unobserve(closingBtn)
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#0B0705] text-[#EFE6D3] selection:bg-[#E6BC6E] selection:text-[#0B0705]">
      {/* SEÇÃO 1 — TOPO (Primeira tela inteira no celular sem rolagem) */}
      <header
        className="relative overflow-hidden bg-[#0B0705] border-b border-[#1f1510]/50"
        style={{ minHeight: '100svh' }}
      >
        {/* Background blurred cover layer */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-20 filter blur-2xl scale-125 transform"
          style={{
            backgroundImage: `url('${capaPsicopata}')`,
            backgroundPosition: 'center',
            backgroundSize: 'cover',
          }}
        />
        {/* Darkening gradient over the blurred cover */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B0705]/80 via-[#0B0705]/95 to-[#0B0705] pointer-events-none"
        />

        {/* Content container: Mobile single-column (tight, <= 42vh cover), Desktop two-column */}
        <div className="relative z-10 max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 h-full min-h-[100svh] flex flex-col justify-between sm:justify-center py-4 sm:py-12">
          {/* Mobile Layout (≤ 640px) */}
          <div className="flex flex-col sm:hidden items-center justify-between flex-1 py-1 text-center">
            {/* Top Series Kicker */}
            <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#B9A98D] pt-1 leading-tight">
              DINASTIA EM RISCO · UM LIVRO DA SÉRIE, FORA DAS TEMPORADAS
            </p>

            {/* Cover: max 42vh, contain, high priority */}
            <div className="my-2 flex items-center justify-center max-h-[42vh] w-full">
              <img
                src={capaPsicopata}
                alt="Capa do ebook Psicopata, de Mariana de Oliveira: cena noturna e quente vista de uma janela sobre o rio, com um templo ao entardecer, uma tigela de latão com flor de frangipani, pétalas com gotas de sangue, uma caixa entalhada com elefantes, fotografias e um mapa de Chiang Rai sobre madeira escura, com o título Psicopata em letras douradas ao centro."
                width={1080}
                height={1620}
                fetchPriority="high"
                className="max-h-[42vh] w-auto object-contain rounded shadow-2xl drop-shadow-[0_12px_24px_rgba(0,0,0,0.85)] border border-[#E6BC6E]/20"
              />
            </div>

            {/* Title, Author, Subtitle, Button */}
            <div className="w-full flex flex-col items-center">
              <h1 className="text-[44px] leading-[1] font-bold text-gold-gradient tracking-tight mb-1">
                Psicopata
              </h1>
              <p className="text-[17px] text-[#EFE6D3] font-serif mb-1.5">Mariana de Oliveira</p>
              <p className="text-[14px] leading-[1.35] text-[#EFE6D3] font-serif max-w-[320px] mb-3">
                Uma detetive de homicídios de Los Angeles viaja a Chiang Rai para investigar uma
                herdeira que ninguém consegue provar culpada.
              </p>

              {/* Observed top button for mobile sticky bar trigger */}
              <div ref={topButtonRef} className="w-full max-w-[340px]">
                <AmazonButton className="w-full" />
              </div>

              <p className="font-sans text-[11px] text-[#B9A98D] mt-1.5 tracking-wide pb-1">
                Ebook Kindle · Thriller policial
              </p>
            </div>
          </div>

          {/* Desktop & Tablet Layout (> 640px) */}
          <div className="hidden sm:grid sm:grid-cols-12 sm:gap-10 lg:gap-14 items-center py-6">
            {/* Text left column */}
            <div className="sm:col-span-7 flex flex-col items-start text-left">
              <p className="font-sans text-[13px] uppercase tracking-[0.18em] text-[#B9A98D] mb-3">
                DINASTIA EM RISCO · UM LIVRO DA SÉRIE, FORA DAS TEMPORADAS
              </p>
              <h1 className="text-[64px] lg:text-[82px] leading-[1.02] font-bold text-gold-gradient tracking-tight mb-3">
                Psicopata
              </h1>
              <p className="text-[24px] lg:text-[28px] text-[#EFE6D3] font-serif mb-5 font-medium">
                Mariana de Oliveira
              </p>
              <p className="text-[19px] lg:text-[21px] leading-[1.6] text-[#EFE6D3] font-serif max-w-[540px] mb-8">
                Uma detetive de homicídios de Los Angeles viaja a Chiang Rai para investigar uma
                herdeira que ninguém consegue provar culpada.
              </p>

              {/* Button & Kicker */}
              <div className="w-full sm:w-auto">
                <div className="w-full sm:w-[320px]">
                  <AmazonButton className="w-full" />
                </div>
                <p className="font-sans text-[13px] text-[#B9A98D] mt-2.5 tracking-wide">
                  Ebook Kindle · Thriller policial
                </p>
              </div>
            </div>

            {/* Cover right column */}
            <div className="sm:col-span-5 flex justify-center lg:justify-end">
              <div className="relative group">
                <div
                  aria-hidden="true"
                  className="absolute -inset-1 rounded-lg bg-gradient-to-tr from-[#E6BC6E]/20 to-[#B97A2D]/10 blur-xl opacity-60"
                />
                <img
                  src={capaPsicopata}
                  alt="Capa do ebook Psicopata, de Mariana de Oliveira: cena noturna e quente vista de uma janela sobre o rio, com um templo ao entardecer, uma tigela de latão com flor de frangipani, pétalas com gotas de sangue, uma caixa entalhada com elefantes, fotografias e um mapa de Chiang Rai sobre madeira escura, com o título Psicopata em letras douradas ao centro."
                  width={1080}
                  height={1620}
                  fetchPriority="high"
                  className="relative max-h-[580px] w-auto object-contain rounded-md shadow-2xl drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)] border border-[#E6BC6E]/25"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative">
        {/* SEÇÃO 2 — SINOPSE */}
        <section
          aria-labelledby="sinopse-heading"
          className="bg-[#0B0705] py-16 sm:py-24 px-4 sm:px-6"
        >
          <div className="max-w-[620px] mx-auto">
            <h2
              id="sinopse-heading"
              className="text-[32px] sm:text-[42px] leading-tight font-semibold text-gold-gradient mb-8 sm:mb-10 text-center sm:text-left"
            >
              O que aconteceu em Chiang Rai
            </h2>

            <div className="space-y-6 text-[18px] sm:text-[20px] leading-[1.7] text-[#EFE6D3] font-serif">
              <p>
                Dois agentes do FBI foram enviados ao norte da Tailândia em abril. Em maio, depois
                de uma última mensagem, deixaram de dar notícias. Já fazia sete semanas. A analista
                que os antecedeu também não voltou: mora hoje num apartamento pago pela mulher que
                devia investigar.
              </p>
              <p>
                Essa mulher é Sirin Wongsakul, vinte e nove anos. Herdou do pai um hotel no centro
                de Chiang Rai, uma casa de massagem e uma transportadora com licença para cruzar a
                fronteira. O que o FBI sabe sobre ela é muito. O que consegue provar é pouco.
              </p>
              <p>
                A detetive Carter Wessoe, de homicídios de Los Angeles, é enviada sozinha, com o
                próprio nome, o próprio distintivo e nenhum poder de prisão. Precisa descobrir o que
                aconteceu com os dois agentes e reunir provas que se sustentem num tribunal.
              </p>
              <p>
                Em Chiang Rai, Carter conhece as mulheres que passaram pelo hotel e percebe que,
                para entender Sirin, precisa também ouvir a voz dela.
              </p>
            </div>
          </div>

          <SectionDivider />
        </section>

        {/* SEÇÃO 3 — POR QUE LER (fundo alternado #140C08) */}
        <section
          aria-labelledby="por-que-ler-heading"
          className="bg-[#140C08] py-16 sm:py-24 px-4 sm:px-6 border-t border-b border-[#23150e]/60"
        >
          <div className="max-w-[680px] mx-auto">
            <h2 id="por-que-ler-heading" className="sr-only">
              Por que ler
            </h2>

            {/* Grade 2x2 (1 coluna no celular) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
              {/* Bloco 1: Duas narradoras */}
              <div className="flex flex-col items-start bg-[#0B0705]/60 p-6 sm:p-7 rounded-[6px] border border-[#E6BC6E]/15">
                <div className="text-[#E6BC6E] mb-4" aria-hidden="true">
                  {/* Duas vozes/linhas sobrepostas */}
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                    <line x1="12" x2="12" y1="19" y2="22" />
                  </svg>
                </div>
                <h3 className="text-[24px] sm:text-[26px] font-semibold text-[#EFE6D3] mb-2">
                  Duas narradoras
                </h3>
                <p className="text-[16px] sm:text-[17px] leading-[1.6] text-[#B9A98D] font-serif">
                  Os capítulos de Carter e os de Sirin são narrados por cada uma delas, em primeira
                  pessoa.
                </p>
              </div>

              {/* Bloco 2: Investigação passo a passo */}
              <div className="flex flex-col items-start bg-[#0B0705]/60 p-6 sm:p-7 rounded-[6px] border border-[#E6BC6E]/15">
                <div className="text-[#E6BC6E] mb-4" aria-hidden="true">
                  {/* Lupa sobre documento */}
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <circle cx="11.5" cy="14.5" r="3" />
                    <path d="m14 17 3 3" />
                  </svg>
                </div>
                <h3 className="text-[24px] sm:text-[26px] font-semibold text-[#EFE6D3] mb-2">
                  Investigação passo a passo
                </h3>
                <p className="text-[16px] sm:text-[17px] leading-[1.6] text-[#B9A98D] font-serif">
                  Depoimentos, registros financeiros e contradições. O leitor acompanha o raciocínio
                  da detetive.
                </p>
              </div>

              {/* Bloco 3: Chiang Rai e a fronteira */}
              <div className="flex flex-col items-start bg-[#0B0705]/60 p-6 sm:p-7 rounded-[6px] border border-[#E6BC6E]/15">
                <div className="text-[#E6BC6E] mb-4" aria-hidden="true">
                  {/* Mapa / Rio */}
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                    <line x1="9" x2="9" y1="3" y2="18" />
                    <line x1="15" x2="15" y1="6" y2="21" />
                  </svg>
                </div>
                <h3 className="text-[24px] sm:text-[26px] font-semibold text-[#EFE6D3] mb-2">
                  Chiang Rai e a fronteira
                </h3>
                <p className="text-[16px] sm:text-[17px] leading-[1.6] text-[#B9A98D] font-serif">
                  Chiang Rai, Mae Sai e Chiang Saen, à beira do Mekong, entre hotéis, mercados
                  noturnos e estradas de carga.
                </p>
              </div>

              {/* Bloco 4: Um livro da série */}
              <div className="flex flex-col items-start bg-[#0B0705]/60 p-6 sm:p-7 rounded-[6px] border border-[#E6BC6E]/15">
                <div className="text-[#E6BC6E] mb-4" aria-hidden="true">
                  {/* Lombo de livro */}
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
                    <path d="M6 6h10" />
                    <path d="M6 10h10" />
                  </svg>
                </div>
                <h3 className="text-[24px] sm:text-[26px] font-semibold text-[#EFE6D3] mb-2">
                  Um livro da série
                </h3>
                <p className="text-[16px] sm:text-[17px] leading-[1.6] text-[#B9A98D] font-serif">
                  Passa-se entre Dinastia de Sal e Dinastia de Papel. Pode ser lido sozinho, mas
                  rende mais para quem já conhece a série.
                </p>
              </div>
            </div>
          </div>

          <SectionDivider />
        </section>

        {/* SEÇÃO 4 — TRECHO (fundo alternado #140C08) */}
        <section
          ref={excerptSectionRef}
          aria-labelledby="trecho-heading"
          className="bg-[#140C08] py-16 sm:py-24 px-4 sm:px-6 relative"
        >
          <div className="max-w-[620px] mx-auto">
            <h2
              id="trecho-heading"
              className="text-[32px] sm:text-[42px] leading-tight font-semibold text-gold-gradient mb-2 text-center"
            >
              Leia o começo
            </h2>

            <p className="font-sans text-[13px] sm:text-[14px] uppercase tracking-[0.14em] text-[#B9A98D] text-center mb-10">
              Prólogo · Sirin · Chiang Rai, sexta-feira
            </p>

            {/* Trecho composto como página de livro */}
            <div className="relative text-[18px] sm:text-[20px] leading-[1.7] text-[#EFE6D3] font-serif space-y-6">
              <p>
                Meu pai morreu numa terça-feira de agosto do ano passado, tarde da noite, no chão do
                escritório do meu avô.
              </p>
              <p>
                Eu estava sentada na poltrona de couro do canto, a que ninguém usava, com um livro
                de contabilidade aberto no colo. Ele estava atrás da mesa, conferindo os números da
                transportadora, com os óculos na ponta do nariz e um copo de uísque com gelo ao lado
                do cotovelo. Reclamou do despachante de Mae Sai. Pediu que eu lembrasse a cozinha de
                comprar mais gengibre. Depois pôs a mão no peito, do lado esquerdo, e ficou parado,
                com a boca um pouco aberta, como quem tenta lembrar uma palavra. Tentou se levantar.
                Derrubou o copo. Caiu de lado, entre a cadeira e o armário de aço, e ficou no chão,
                com o rosto virado para mim.
              </p>
              <p>Eu não me levantei logo.</p>
              <p>
                Fiquei na poltrona, com o livro no colo, olhando. Ele olhava para mim do chão. Os
                olhos dele estavam abertos e me pediam alguma coisa. A mão direita se mexia em cima
                do tapete, devagar, abrindo e fechando. O gelo do copo derramado derretia numa poça
                pequena perto da cabeça dele. O relógio de parede, que tinha sido do meu avô, fazia
                o barulho de sempre.
              </p>
              <p className="font-medium text-[#EFE6D3]">Onze minutos.</p>
              <p>
                Depois fechei o livro, pus em cima da mesa, peguei o telefone e liguei para o Lung
                Chit, que estava no pátio, e disse com a voz certa, a voz de uma filha assustada,
                que o meu pai tinha caído e não respondia.
              </p>
              <p>
                O Lung Chit subiu a escada correndo. A ambulância chegou em dezoito minutos. O
                médico disse que o coração dele tinha parado antes de bater no chão e que ninguém
                poderia ter feito nada. Eu assenti. Chorei no corredor do hospital, encostada no
                ombro do Lung Chit, e o Lung Chit chorou também, de verdade, porque tinha trabalhado
                para o meu avô e depois para o meu pai durante trinta e quatro anos e não sabia
                trabalhar para mais ninguém.
              </p>
              <p>
                No dia seguinte ao funeral, ele subiu ao escritório, ficou de pé ao lado do armário
                de aço e me perguntou o que eu queria que ele fizesse.
              </p>
              <p className="pb-16">
                Eu tinha vinte e oito anos. Desde aquele dia, ele faz o que eu quero.
              </p>

              {/* Degradê estático que some para o fundo da seção (#140C08, ~120px) */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-[140px] pointer-events-none bg-gradient-to-t from-[#140C08] via-[#140C08]/85 to-transparent"
              />
            </div>

            {/* Botão e chamada de continuação */}
            <div className="mt-8 flex flex-col items-center text-center">
              <div className="w-full sm:w-[340px]">
                <AmazonButton className="w-full" />
              </div>
              <p className="font-sans text-[13px] text-[#B9A98D] mt-3 tracking-wide">
                Continue a leitura na Amazon.
              </p>
            </div>
          </div>

          <SectionDivider />
        </section>

        {/* SEÇÃO 5 — AVISO DE CONTEÚDO (fundo alternado #0B0705) */}
        <section
          aria-labelledby="aviso-heading"
          className="bg-[#0B0705] py-14 sm:py-20 px-4 sm:px-6"
        >
          <div className="max-w-[620px] mx-auto">
            <div className="bg-[#140C08] rounded-[6px] border-l-[3px] border-l-[#8B1116] p-6 sm:p-8 shadow-lg border-y border-r border-[#24130d]/50">
              <h2
                id="aviso-heading"
                className="text-[22px] sm:text-[26px] font-semibold text-[#EFE6D3] mb-3 tracking-tight"
              >
                Aviso de conteúdo
              </h2>
              <p className="text-[16px] sm:text-[18px] leading-[1.65] text-[#B9A98D] font-serif">
                Este livro trata de tráfico de pessoas, de tortura, de homicídio, de violência
                psicológica e de manipulação, de violência sexual sugerida e nunca mostrada em cena,
                e de uma crise em que a narradora se fere.
              </p>
            </div>
          </div>

          <SectionDivider />
        </section>

        {/* SEÇÃO 6 — A SÉRIE (fundo alternado #140C08) */}
        <section
          aria-labelledby="serie-heading"
          className="bg-[#140C08] py-16 sm:py-24 px-4 sm:px-6"
        >
          <div className="max-w-[620px] mx-auto text-center sm:text-left">
            <h2
              id="serie-heading"
              className="text-[32px] sm:text-[42px] leading-tight font-semibold text-gold-gradient mb-4 text-center sm:text-left"
            >
              Dinastia em Risco
            </h2>
            <p className="text-[17px] sm:text-[19px] leading-[1.6] text-[#B9A98D] font-serif mb-8 text-center sm:text-left">
              Psicopata é um livro da série, fora das temporadas. Ordem de leitura:
            </p>

            {/* Lista vertical, só texto, sem links */}
            <ol className="space-y-3 font-serif text-[18px] sm:text-[20px] text-[#EFE6D3] max-w-[420px] mx-auto sm:mx-0">
              <li className="flex items-center space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B9A98D]/40" />
                <span>Dinastia de Vidro</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B9A98D]/40" />
                <span>Dinastia de Espelhos</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B9A98D]/40" />
                <span>Dinastia de Porcelana</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B9A98D]/40" />
                <span>Dinastia de Seda</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B9A98D]/40" />
                <span>Dinastia de Sal</span>
              </li>
              {/* Psicopata destacado em ouro com marcador dourado */}
              <li className="flex items-center space-x-3 font-bold text-[#E6BC6E]">
                <span className="text-[#E6BC6E] text-[18px]" aria-hidden="true">
                  ◆
                </span>
                <span className="text-gold-gradient font-semibold">Psicopata</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B9A98D]/40" />
                <span>Dinastia de Papel</span>
              </li>
            </ol>

            {/* Único link que não leva ao Psicopata e não dispara amazon_click */}
            <div className="mt-10 pt-6 border-t border-[#23150e]/60 text-center sm:text-left">
              <a
                href={AMAZON_PRIMEIRO_URL}
                target="_blank"
                rel="noopener"
                className="font-serif text-[16px] text-[#B9A98D] hover:text-[#EFE6D3] underline underline-offset-4 decoration-[#B9A98D]/40 hover:decoration-[#E6BC6E] transition-colors"
              >
                Comece pelo primeiro: Dinastia de Vidro
              </a>
            </div>
          </div>

          <SectionDivider />
        </section>

        {/* SEÇÃO 7 — PERGUNTAS RÁPIDAS (fundo alternado #0B0705) */}
        <section
          aria-labelledby="perguntas-heading"
          className="bg-[#0B0705] py-16 sm:py-24 px-4 sm:px-6"
        >
          <div className="max-w-[620px] mx-auto">
            <h2
              id="perguntas-heading"
              className="text-[32px] sm:text-[42px] leading-tight font-semibold text-gold-gradient mb-10 text-center sm:text-left"
            >
              Perguntas rápidas
            </h2>

            {/* Perguntas nativas com details/summary sem JS */}
            <div className="space-y-4">
              <details className="group border-b border-[#E6BC6E]/20 pb-4">
                <summary className="flex items-center justify-between cursor-pointer py-2 text-[20px] sm:text-[22px] font-semibold text-[#EFE6D3] hover:text-[#E6BC6E] transition-colors">
                  <span>Preciso ler os outros livros antes?</span>
                  <span
                    aria-hidden="true"
                    className="ml-4 text-[#E6BC6E] transition-transform duration-200 group-open:rotate-180 flex-shrink-0"
                  >
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-[17px] sm:text-[18px] leading-[1.65] text-[#B9A98D] font-serif pr-6">
                  Não é obrigatório. Psicopata se sustenta sozinho, mas é mais bem aproveitado por
                  quem já conhece a série.
                </p>
              </details>

              <details className="group border-b border-[#E6BC6E]/20 pb-4">
                <summary className="flex items-center justify-between cursor-pointer py-2 text-[20px] sm:text-[22px] font-semibold text-[#EFE6D3] hover:text-[#E6BC6E] transition-colors">
                  <span>Em que ponto da série ele se passa?</span>
                  <span
                    aria-hidden="true"
                    className="ml-4 text-[#E6BC6E] transition-transform duration-200 group-open:rotate-180 flex-shrink-0"
                  >
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-[17px] sm:text-[18px] leading-[1.65] text-[#B9A98D] font-serif pr-6">
                  Entre Dinastia de Sal e Dinastia de Papel.
                </p>
              </details>

              <details className="group border-b border-[#E6BC6E]/20 pb-4">
                <summary className="flex items-center justify-between cursor-pointer py-2 text-[20px] sm:text-[22px] font-semibold text-[#EFE6D3] hover:text-[#E6BC6E] transition-colors">
                  <span>O livro é pesado?</span>
                  <span
                    aria-hidden="true"
                    className="ml-4 text-[#E6BC6E] transition-transform duration-200 group-open:rotate-180 flex-shrink-0"
                  >
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-[17px] sm:text-[18px] leading-[1.65] text-[#B9A98D] font-serif pr-6">
                  Trata de tráfico de pessoas, tortura e homicídio. A violência sexual é sugerida e
                  nunca mostrada em cena. Veja o aviso de conteúdo acima.
                </p>
              </details>

              <details className="group border-b border-[#E6BC6E]/20 pb-4">
                <summary className="flex items-center justify-between cursor-pointer py-2 text-[20px] sm:text-[22px] font-semibold text-[#EFE6D3] hover:text-[#E6BC6E] transition-colors">
                  <span>Como leio o ebook?</span>
                  <span
                    aria-hidden="true"
                    className="ml-4 text-[#E6BC6E] transition-transform duration-200 group-open:rotate-180 flex-shrink-0"
                  >
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-[17px] sm:text-[18px] leading-[1.65] text-[#B9A98D] font-serif pr-6">
                  No aplicativo gratuito Kindle, no celular, no tablet ou no computador, ou em
                  qualquer leitor Kindle.
                </p>
              </details>
            </div>
          </div>

          <SectionDivider />
        </section>

        {/* SEÇÃO 8 — FECHAMENTO */}
        <footer
          aria-labelledby="fechamento-heading"
          className="bg-[#0B0705] py-20 sm:py-28 px-4 sm:px-6 text-center"
        >
          <div className="max-w-[620px] mx-auto flex flex-col items-center">
            <h2
              id="fechamento-heading"
              className="text-[48px] sm:text-[68px] leading-[1.05] font-bold text-gold-gradient tracking-tight mb-2"
            >
              Psicopata
            </h2>
            <p className="text-[22px] sm:text-[26px] text-[#EFE6D3] font-serif mb-1">
              Mariana de Oliveira
            </p>
            <p className="text-[16px] sm:text-[18px] text-[#B9A98D] font-serif mb-8">
              Um livro da série Dinastia em Risco.
            </p>

            {/* Observed closing button for mobile sticky bar trigger */}
            <div ref={closingButtonRef} className="w-full sm:w-[340px] mb-12">
              <AmazonButton className="w-full" />
            </div>

            {/* Rodapé de ficção */}
            <p className="font-sans text-[12px] sm:text-[13px] leading-[1.6] text-[#B9A98D]/80 max-w-[480px]">
              Esta é uma obra de ficção. As famílias, as empresas, o hotel e todas as pessoas do
              livro foram inventados.
            </p>
          </div>
        </footer>
      </main>

      {/* SEÇÃO 9 — BARRA FIXA MOBILE (≤ 640px) */}
      {/* Controlada por IntersectionObserver com safe-area-inset-bottom */}
      <aside
        aria-label="Ação de leitura na Amazon"
        className={`sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0B0705]/95 backdrop-blur-md border-t border-[#E6BC6E]/20 px-4 pt-3 pb-3 safe-area-bottom shadow-[0_-8px_20px_rgba(0,0,0,0.8)] transition-all duration-240 ease-out ${
          showMobileBar
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-[380px] mx-auto">
          <AmazonButton className="w-full" />
        </div>
      </aside>
    </div>
  )
}
