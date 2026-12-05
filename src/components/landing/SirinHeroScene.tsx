import { FadedImage } from '@/components/landing/LandingParts'

const READING_OVERLAY = [
  // Escurece a base da imagem para aproximá-la do fundo da página.
  'linear-gradient(to bottom, rgba(16,13,10,0) 48%, rgba(16,13,10,0.22) 64%, rgba(16,13,10,0.58) 82%, #100d0a 100%)',
  // Mantém o contraste do texto à esquerda.
  'linear-gradient(to right, #100d0a 0%, rgba(16,13,10,0.88) 32%, rgba(16,13,10,0.35) 62%, rgba(16,13,10,0) 100%)',
].join(', ')

// Dissolve a cena inteira antes do limite inferior do hero.
const SCENE_FADE =
  'linear-gradient(to bottom, #000 0%, #000 68%, rgba(0,0,0,0.72) 80%, rgba(0,0,0,0.25) 93%, transparent 100%)'

export function SirinHeroScene() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        maskImage: SCENE_FADE,
        WebkitMaskImage: SCENE_FADE,
      }}
    >
      <FadedImage
        img="sirinHero"
        fade="none"
        className="absolute inset-0"
        position="75% 30%"
        priority
        imgStyle={{ objectFit: 'cover' }}
        overlay={READING_OVERLAY}
      />
    </div>
  )
}
