// Cena do Hero: a Sirin aparece UMA única vez, como recorte com canal alfa
// (PNG transparente) sobre o fundo escuro da página. Sem cópia desfocada e sem
// máscara sobre a personagem, para não haver segunda silhueta nem borda.
// Camadas (de baixo para cima):
//  1. Sirin — o PNG recortado, com parallax suave.
//  2. Grade de cor — luz quente dourada e véu borgonha em soft-light, com máscara
//     radial centrada na personagem: a tinta se extingue antes das bordas do contêiner.
//  3. Vinheta — escurece as bordas e funde a cena no fundo #100d0a (mesma cor da base,
//     então a borda do contêiner fica invisível).
//  4. Legibilidade — degradê à esquerda e em baixo, para o texto do hero.
//  5. Granulação — ruído SVG inline, com a mesma máscara radial da grade.
// Nenhuma imagem nova: usa a mesma chave do mapa src/landing-images.ts.
import { FadedImage } from '@/components/landing/LandingParts'

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")"

// Máscara que concentra grade e granulação ao redor da Sirin e as dissolve
// antes das bordas do contêiner, para não desenhar retângulo.
const CENTER_MASK = 'radial-gradient(ellipse 52% 60% at 55% 40%, #000 15%, transparent 78%)'

export function SirinHeroScene() {
  return (
    <div
      aria-hidden="true"
      className="isolate absolute inset-0 overflow-hidden sm:left-auto sm:right-0 sm:w-[58%] lg:w-[52%]"
    >
      {/* 1. Sirin: recorte único com alfa, sem máscara nem cópia desfocada */}
      <FadedImage
        img="sirinHero"
        fade="none"
        className="absolute inset-0"
        position="center top"
        parallax={26}
        priority
      />

      {/* 2. Grade de cor: luz quente e véu borgonha sobre a personagem e o ambiente */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(198,164,107,0.16) 0%, rgba(92,26,36,0.22) 100%)',
          mixBlendMode: 'soft-light',
          maskImage: CENTER_MASK,
          WebkitMaskImage: CENTER_MASK,
        }}
      />

      {/* 3. Vinheta cinematográfica: termina na cor exata do fundo da página */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 75% at 55% 40%, transparent 40%, rgba(16,13,10,0.78) 100%)',
        }}
      />

      {/* 4. Legibilidade do texto e fusão com o fundo */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, #100d0a 10%, rgba(16,13,10,0.5) 42%, rgba(16,13,10,0) 68%), linear-gradient(to bottom, rgba(16,13,10,0.4) 0%, rgba(16,13,10,0) 22%, rgba(16,13,10,0) 62%, #100d0a 100%)',
        }}
      />

      {/* 5. Granulação de filme, comum a toda a cena */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage: GRAIN,
          mixBlendMode: 'overlay',
          maskImage: CENTER_MASK,
          WebkitMaskImage: CENTER_MASK,
        }}
      />
    </div>
  )
}
