// Cena do Hero: UMA única composição de fundo. A foto da Sirin é uma camada
// absoluta que cobre a seção inteira (inset-0, object-fit cover), com o ponto
// focal deslocado à direita. Sobre ela, um degradê carvão (#100d0a) é mais
// intenso à esquerda (legibilidade do texto) e transparente à direita, e funde
// embaixo com o fundo da página. O texto do hero fica em z-index superior.
// Usa a mesma chave do mapa src/landing-images.ts (sirinHero), sem trocar asset.
import { FadedImage } from '@/components/landing/LandingParts'

// Degradê de leitura: esquerda opaca → direita transparente; base funde com o carvão.
const READING_OVERLAY = [
  'linear-gradient(to top, #100d0a 0%, rgba(16,13,10,0.7) 28%, rgba(16,13,10,0) 55%)',
  'linear-gradient(to right, #100d0a 0%, rgba(16,13,10,0.88) 32%, rgba(16,13,10,0.35) 62%, rgba(16,13,10,0) 100%)',
].join(', ')

export function SirinHeroScene() {
  return (
    <FadedImage
      img="sirinHero"
      fade="none"
      className="absolute inset-0"
      position="75% 30%"
      priority
      imgStyle={{ objectFit: 'cover' }}
      overlay={READING_OVERLAY}
    />
  )
}
