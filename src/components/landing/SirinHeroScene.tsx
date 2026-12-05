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

export function SirinHeroScene() {
  return (
    <div
      aria-hidden="true"
      className="isolate absolute inset-0 overflow-hidden sm:left-auto sm:right-0 sm:w-[58%] lg:w-[52%]"
    >
      <FadedImage
        img="sirinHero"
        fade="none"
        className="absolute inset-0"
        position="center bottom"
        priority
        imgStyle={{
          objectFit: 'contain',
          filter: 'brightness(0.72) contrast(0.82) saturate(0.9)',
          opacity: 0.84,
        }}
      />
    </div>
  )
}
