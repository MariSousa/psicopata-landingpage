// Hook de revelação no scroll usado pela landing principal (/) em
// src/pages/Index.tsx. O wrapper Reveal chama observe(node) como ref callback;
// quando o elemento entra na viewport, ganha a classe de visibilidade.
// Fallback sem IntersectionObserver: revela direto (nunca esconde conteúdo).
import { useCallback } from 'react'

const VISIBLE_CLASS = 'is-visible'

export function useRevealOnScroll() {
  const observe = useCallback((node: Element | null) => {
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      node.classList.add(VISIBLE_CLASS)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(VISIBLE_CLASS)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(node)

    // Cleanup do ref callback: React chama com null ao desmontar/trocar o node.
    return () => {
      observer.disconnect()
    }
  }, [])

  return observe
}
