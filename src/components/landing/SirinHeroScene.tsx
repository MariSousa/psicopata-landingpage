// Cena do Hero: a Sirin aparece UMA única vez, como recorte vertical com canal
// alfa, ocupando a área à direita do hero (desktop) ou o topo do hero (mobile).
// A foto não recebe filtro de cor: iluminação e tons originais são preservados.
// A integração com o fundo carvão (#100d0a) vem de uma máscara CSS combinada:
// transparência gradual à esquerda e embaixo, sem bordas retangulares, sem moldura.
// Nenhuma imagem nova: usa a mesma chave do mapa src/landing-images.ts.
import { FadedImage } from '@/components/landing/LandingParts'

// Duas camadas de máscara, interseccionadas: a foto só aparece onde ambas são opacas.
const SIRIN_MASK = [
  'linear-gradient(to right, transparent 0%, black 30%)',
  'linear-gradient(to bottom, black 58%, transparent 100%)',
].join(', ')

export function SirinHeroScene() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <FadedImage
        img="sirinHero"
        fade="none"
        className="absolute inset-x-0 top-0 h-[72%] sm:left-[40%] sm:right-0 sm:h-full"
        position="center bottom"
        priority
        imgStyle={{ objectFit: 'contain' }}
        maskStyle={{
          maskImage: SIRIN_MASK,
          WebkitMaskImage: SIRIN_MASK,
          maskComposite: 'intersect',
          WebkitMaskComposite: 'source-in',
        }}
      />
    </div>
  )
}
