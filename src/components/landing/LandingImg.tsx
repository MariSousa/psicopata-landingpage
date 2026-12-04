/* eslint-disable react-hooks/exhaustive-deps */
// Imagem da landing com fallback para o original no Google Drive.
// O arquivo local (public/imagens) é a fonte principal; se ele não existir
// (download ainda não executado), a imagem original do Drive é usada.
import { useEffect, useState } from 'react'
import { LANDING_IMAGES, type LandingImageKey } from '@/landing-images'

interface LandingImgProps {
  img: LandingImageKey
  className?: string
  imgClassName?: string
  style?: React.CSSProperties
  loading?: 'lazy' | 'eager'
  fetchPriority?: 'high' | 'low' | 'auto'
}

export function LandingImg({
  img,
  className = '',
  imgClassName = '',
  style,
  loading = 'lazy',
  fetchPriority,
}: LandingImgProps) {
  const entry = LANDING_IMAGES[img]
  const [src, setSrc] = useState(entry.local)

  useEffect(() => {
    setSrc(entry.local)
  }, [entry.local])

  return (
    <img
      src={src}
      alt={entry.alt}
      className={imgClassName}
      style={style}
      loading={loading}
      decoding="async"
      {...(fetchPriority ? { fetchPriority } : {})}
      onError={() => {
        if (src !== entry.drive) setSrc(entry.drive)
      }}
    />
  )
}
