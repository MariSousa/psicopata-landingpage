import { useEffect, useRef, useState } from 'react'

/**
 * Discreet entrance animation driven by IntersectionObserver.
 * Elements start with class "reveal" and gain "is-visible" when they
 * enter the viewport (once). Respects prefers-reduced-motion via CSS.
 */
export function useRevealOnScroll(): (node: HTMLElement | null) => void {
  const observerRef = useRef<IntersectionObserver | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observerRef.current?.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    setReady(true)
    return () => observerRef.current?.disconnect()
  }, [])

  return (node) => {
    if (node && ready && observerRef.current) {
      observerRef.current.observe(node)
    }
  }
}
