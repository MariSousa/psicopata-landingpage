// Helper for ChatGPT pixel (oaiq) and Conversions API integration
declare global {
  interface Window {
    oaiq?: (...args: unknown[]) => void
  }
}

// Deterministic or UUID visit identifier generated once per session
let cachedVisitId: string | null = null

export function getVisitId(): string {
  if (cachedVisitId) {
    return cachedVisitId
  }

  try {
    const stored = window.sessionStorage.getItem('psicopata_visit_id')
    if (stored) {
      cachedVisitId = stored
      return stored
    }
  } catch (_) {
    // sessionStorage not available or throws
  }

  let newId: string
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    try {
      newId = crypto.randomUUID()
    } catch (_) {
      newId = `visit_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`
    }
  } else {
    newId = `visit_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`
  }

  cachedVisitId = newId
  try {
    window.sessionStorage.setItem('psicopata_visit_id', newId)
  } catch {
    /* intentionally ignored */
  }

  return newId
}

// First-party cookie that keeps oppref across visits and redirects.
const OPPREF_COOKIE = '__oppref'
const OPPREF_COOKIE_MAX_AGE = 30 * 24 * 60 * 60 // 30 days, in seconds

// Stores the oppref received in the URL. Only non-empty values are written,
// so an empty or missing parameter never overwrites an existing cookie.
function persistOpprefCookie(value: string): void {
  try {
    document.cookie =
      `${OPPREF_COOKIE}=${encodeURIComponent(value)}; ` +
      `Max-Age=${OPPREF_COOKIE_MAX_AGE}; Path=/; Secure; SameSite=Lax`
  } catch {
    /* intentionally ignored */
  }
}

// Decodes a cookie value; falls back to the raw value when it cannot be decoded.
function decodeOpprefCookie(raw: string): string {
  try {
    return decodeURIComponent(raw)
  } catch {
    return raw
  }
}

// Saves the oppref from the current URL on every page load (module load),
// independent of the once-per-session event guards.
try {
  const urlMatch = window.location.search.match(/[?&]oppref=([^&]*)/)
  if (urlMatch && urlMatch[1] !== '') {
    persistOpprefCookie(urlMatch[1])
  }
} catch {
  /* intentionally ignored */
}

// Capture oppref from the URL (?oppref=...) or from the __oppref first-party
// cookie when available. The URL value is returned as-is (never decoded);
// the cookie value is decoded on read. Empty string when absent; never blocks an event.
export function getOppref(): string {
  try {
    const search = window.location.search
    const match = search.match(/[?&]oppref=([^&]*)/)
    if (match && match[1] !== '') {
      return match[1]
    }
  } catch {
    /* intentionally ignored */
  }
  try {
    const cookieMatch = document.cookie.match(/(?:^|;\s*)__oppref=([^;]*)/)
    if (cookieMatch && cookieMatch[1] !== '') {
      const decoded = decodeOpprefCookie(cookieMatch[1])
      if (decoded !== '') {
        return decoded
      }
    }
  } catch {
    /* intentionally ignored */
  }
  return ''
}

// FNV-1a (32 bits) em hex — hash determinístico usado para compor o event_id
// de page_viewed por sessão + rota, estável entre recarregamentos da mesma aba.
function hashString(input: string): string {
  let h = 0x811c9dc5
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return (h >>> 0).toString(16).padStart(8, '0')
}

// Caminho normalizado da rota atual ("/" ou "/sirin"): sem barra final
// duplicada e sem query string. Usado na guarda por rota e no event_id.
function currentRoutePath(): string {
  let path = '/'
  try {
    path = window.location.pathname || '/'
  } catch {
    path = '/'
  }
  if (path.length > 1 && path.endsWith('/')) {
    path = path.replace(/\/+$/, '')
    if (path === '') path = '/'
  }
  return path
}

// Track page_viewed uma vez por sessão E POR ROTA: "/" e "/sirin" registram
// uma visualização cada; recarregar a mesma rota não registra de novo.
export function trackPageView(): void {
  const routePath = currentRoutePath()
  const guardKey = `psicopata_page_viewed:${routePath}`

  try {
    const hasTracked = window.sessionStorage.getItem(guardKey)
    if (hasTracked === 'true') {
      return
    }
  } catch {
    /* intentionally ignored */
  }

  const visitId = getVisitId()
  // event_id determinístico por sessão+rota (deduplicação Pixel <-> CAPI):
  // visita diferente ou rota diferente => event_id diferente.
  const eventId = `${visitId}_${hashString(`${visitId}|${routePath}`)}`

  // 1. Pixel event
  try {
    if (typeof window.oaiq === 'function') {
      window.oaiq('measure', 'page_viewed', { type: 'contents' }, { event_id: eventId })
    }
  } catch (err) {
    console.warn('[pixel] page_viewed error:', err)
  }

  try {
    window.sessionStorage.setItem(guardKey, 'true')
  } catch {
    /* intentionally ignored */
  }

  // 2. Fire-and-forget server Conversions API call
  try {
    const backendBase = import.meta.env.VITE_POCKETBASE_URL || ''
    const oppref = getOppref()
    const payload: Record<string, string> = {
      event_id: eventId,
      event_name: 'page_viewed',
      source_url: window.location.href,
    }
    if (oppref) {
      payload.oppref = oppref
    }
    const endpoint = `${backendBase}/backend/v1/ads-event`
    fetch(endpoint, {
      method: 'POST',
      // keepalive: o envio termina mesmo se a aba navegar para a Amazon.
      keepalive: true,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    }).catch(() => {
      // Fire-and-forget, never breaks the user flow
    })
  } catch (_) {
    // Silent catch
  }
}

// Track contents_viewed once per visit when excerpt is 50% visible
export function trackContentsViewed(): void {
  try {
    const hasTracked = window.sessionStorage.getItem('psicopata_contents_viewed')
    if (hasTracked === 'true') {
      return
    }
  } catch {
    /* intentionally ignored */
  }

  try {
    if (typeof window.oaiq === 'function') {
      window.oaiq('measure', 'contents_viewed', { type: 'contents' })
    }
    window.sessionStorage.setItem('psicopata_contents_viewed', 'true')
  } catch (err) {
    console.warn('[pixel] contents_viewed error:', err)
  }
}

// Track amazon_outbound_click once per real click on any link to Amazon.
// Each click gets its own event_id; never called on page load, never prevents navigation.
// The SAME event_id is sent to the Pixel and to the Conversions API (server),
// so OpenAI can deduplicate the two channels. The event fires even without oppref.
export function trackAmazonOutboundClick(): void {
  let eventId: string
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    try {
      eventId = crypto.randomUUID()
    } catch (_) {
      eventId = `outbound_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`
    }
  } else {
    eventId = `outbound_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`
  }

  // 1. Pixel event
  try {
    if (typeof window.oaiq === 'function') {
      window.oaiq(
        'measure',
        'custom',
        { type: 'custom' },
        {
          custom_event_name: 'amazon_outbound_click',
          event_id: eventId,
        },
      )
    }
  } catch (err) {
    console.warn('[pixel] amazon_outbound_click error:', err)
  }

  // 2. Fire-and-forget server Conversions API call, with the same event_id.
  // Sent regardless of oppref: its absence never discards the event.
  try {
    const backendBase = import.meta.env.VITE_POCKETBASE_URL || ''
    const oppref = getOppref()
    const payload: Record<string, string> = {
      event_id: eventId,
      event_name: 'amazon_outbound_click',
      source_url: window.location.href,
    }
    if (oppref) {
      payload.oppref = oppref
    }
    const endpoint = `${backendBase}/backend/v1/ads-event`
    fetch(endpoint, {
      method: 'POST',
      // keepalive: o envio termina mesmo se a aba navegar para a Amazon.
      keepalive: true,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    }).catch(() => {
      // Fire-and-forget, never breaks navigation to Amazon
    })
  } catch (_) {
    // Silent catch
  }
}
