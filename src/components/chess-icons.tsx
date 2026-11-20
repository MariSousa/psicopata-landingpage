/* Decorative chess-themed SVG compositions — no human figures, objects only. */

interface IconProps {
  className?: string
}

/** Filled chess queen silhouette (object, not a person). */
export function QueenSilhouette({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M6.2 3.2c.5-.9 1.7-.4 1.6.5l-.3 2.4 1.8-1.7c.6-.6 1.7-.1 1.6.8l-.4 2.5 2-1.4c.7-.5 1.7.2 1.4 1l-.8 2.2h1.5c.9 0 1.3 1 .8 1.7l-1.9 2.4.9 1.4c.2.3.3.6.2.9l-.6 2.3h2.1c.5 0 .9.4.9.9v.9c0 .5-.4.9-.9.9H4.8a.9.9 0 0 1-.9-.9v-.9c0-.5.4-.9.9-.9h2.1l-.6-2.3c-.1-.3 0-.6.2-.9l.9-1.4-1.9-2.4c-.5-.7-.1-1.7.8-1.7h1.5L7 9.3c-.3-.8.7-1.5 1.4-1l2 1.4-.4-2.5c-.1-.9 1-1.4 1.6-.8l1.8 1.7-.3-2.4c-.1-.9 1.1-1.4 1.6-.5" />
    </svg>
  )
}

/** Slanted fallen queen — a piece that lost the game. */
export function FallenQueenSilhouette({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <g transform="rotate(72 12 12)">
        <path d="M6.2 3.2c.5-.9 1.7-.4 1.6.5l-.3 2.4 1.8-1.7c.6-.6 1.7-.1 1.6.8l-.4 2.5 2-1.4c.7-.5 1.7.2 1.4 1l-.8 2.2h1.5c.9 0 1.3 1 .8 1.7l-1.9 2.4.9 1.4c.2.3.3.6.2.9l-.6 2.3h2.1c.5 0 .9.4.9.9v.9c0 .5-.4.9-.9.9H4.8a.9.9 0 0 1-.9-.9v-.9c0-.5.4-.9.9-.9h2.1l-.6-2.3c-.1-.3 0-.6.2-.9l.9-1.4-1.9-2.4c-.5-.7-.1-1.7.8-1.7h1.5L7 9.3c-.3-.8.7-1.5 1.4-1l2 1.4-.4-2.5c-.1-.9 1-1.4 1.6-.8l1.8 1.7-.3-2.4c-.1-.9 1.1-1.4 1.6-.5" />
      </g>
    </svg>
  )
}

/** Discreet magnifying lens over a document — investigation. */
export function LensIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <circle cx="11.5" cy="14.5" r="3" />
      <path d="m14 17 3 3" />
    </svg>
  )
}

/** Two opposing arrows testing each other — psychological play. */
export function DuelIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 7h13" />
      <path d="m14 3 4 4-4 4" />
      <path d="M20 17H7" />
      <path d="m10 13-4 4 4 4" />
    </svg>
  )
}

/** Crown over a sealed envelope — secrets and power. */
export function CrownIcon({ className = '' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 8l4.5 3L12 5l4.5 6L21 8l-1.5 9h-15L3 8z" />
      <path d="M5.5 20h13" />
    </svg>
  )
}
