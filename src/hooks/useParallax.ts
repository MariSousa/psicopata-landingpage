import { useEffect, useRef } from 'react'

/**
 * Parallax vertical sutil: translate3d limitado a ±strength px, atualizado
 * via requestAnimationFrame durante a rolagem. Desativado em
 * prefers-reduced-motion, em ponteiros touch (celular/tablet) e em
 * dispositivos low-end (<= 2 núcleos) — nesses casos o elemento fica estático.
 */
export function useParallax<T extends HTMLElement>(strength = 32) {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || strength === 0) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarse = window.matchMedia('(pointer: coarse)')
    const cores = navigator.hardwareConcurrency ?? 4
    if (reduced.matches || coarse.matches || cores <= 2) return

    let frame = 0
    const update = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const span = vh + rect.height
      if (span <= 0) return
      // -1 (elemento abaixo da viewport) .. 1 (já passou pela viewport)
      const progress = ((vh - rect.top) / span) * 2 - 1
      const offset = Math.max(-strength, Math.min(strength, progress * strength))
      el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    update()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
      el.style.transform = ''
    }
  }, [strength])

  return ref
}
