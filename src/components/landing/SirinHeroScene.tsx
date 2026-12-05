// Cena do Hero: uma única fotografia cinematográfica da Sirin, sem moldura.
// Camadas (de baixo para cima):
//  1. Ambiente — a mesma fotografia, ampliada, desfocada e escurecida. Preenche
//     todo o quadro com a mesma luz e a mesma cor, então não há borda a ver.
//  2. Sirin nítida — máscara radial + máscara de topo: a foto se dissolve no
//     ambiente desfocado, sem contorno retangular.
//  3. Grade de cor — luz quente dourada e véu borgonha em soft-light, para que
//     a personagem receba a mesma temperatura do ambiente.
//  4. Vinheta — escurece as bordas e funde a cena no fundo #100d0a.
//  5. Legibilidade — degradê à esquerda e em baixo, para o texto do hero.
//  6. Granulação — ruído SVG inline, igual em toda a cena.
// Nenhuma imagem nova: usa a mesma chave do mapa src/landing-images.ts.
import { LandingImg } from '@/components/landing/LandingImg'
import { FadedImage } from '@/components/landing/LandingParts'

const SHARP_MASK =
  'radial-gradient(ellipse 75% 62% at 50% 40%, #000 50%, rgba(0,0,0,0.7) 76%, transparent 100%)'
const TOP_MASK = 'linear-gradient(to bottom, transparent 0%, #000 22%, #000 70%, transparent 100%)'

const AMBIENT_FILTER = 'blur(20px) brightness(0.42) saturate(0.85) sepia(0.18)'

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")"

export function SirinHeroScene() {
  return (
    <div
      aria-hidden="true"
      className="isolate absolute inset-0 overflow-hidden sm:left-auto sm:right-0 sm:w-[58%] lg:w-[52%]"
    >
      {/* 1. Ambiente: mesma luz, desfocada, sem bordas visíveis */}
      <div className="absolute inset-0 overflow-hidden">
        <LandingImg
          img="sirinHero"
          imgClassName="absolute inset-0 w-full h-full object-cover object-[center_top] scale-110"
          style={{ filter: AMBIENT_FILTER }}
        />
      </div>

      {/* 2. Sirin nítida, dissolvida nas bordas */}
      <FadedImage
        img="sirinHero"
        fade="none"
        className="absolute inset-0"
        position="center top"
        parallax={26}
        priority
        imgStyle={{
          maskImage: `${SHARP_MASK}, ${TOP_MASK}`,
          WebkitMaskImage: `${SHARP_MASK}, ${TOP_MASK}`,
          maskComposite: 'intersect',
          WebkitMaskComposite: 'source-in',
        }}
      />

      {/* 3. Grade de cor: luz quente e véu borgonha sobre a personagem e o ambiente */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(198,164,107,0.16) 0%, rgba(92,26,36,0.22) 100%)',
          mixBlendMode: 'soft-light',
        }}
      />

      {/* 4. Vinheta cinematográfica */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 75% at 55% 40%, transparent 40%, rgba(11,7,5,0.78) 100%)',
        }}
      />

      {/* 5. Legibilidade do texto e fusão com o fundo */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, #100d0a 10%, rgba(16,13,10,0.5) 42%, rgba(16,13,10,0) 68%), linear-gradient(to bottom, rgba(16,13,10,0.4) 0%, rgba(16,13,10,0) 22%, rgba(16,13,10,0) 62%, #100d0a 100%)',
        }}
      />

      {/* 6. Granulação de filme, comum a toda a cena */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{ backgroundImage: GRAIN, mixBlendMode: 'overlay' }}
      />
    </div>
  )
}
