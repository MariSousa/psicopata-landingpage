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

// Track page_viewed once per visit
export function trackPageView(): void {
  try {
    const hasTracked = window.sessionStorage.getItem('psicopata_page_viewed')
    if (hasTracked === 'true') {
      return
    }
  } catch {
    /* intentionally ignored */
  }

  const visitId = getVisitId()

  // 1. Pixel event
  try {
    if (typeof window.oaiq === 'function') {
      window.oaiq('measure', 'page_viewed', { type: 'contents' }, { event_id: visitId })
    }
  } catch (err) {
    console.warn('[pixel] page_viewed error:', err)
  }

  try {
    window.sessionStorage.setItem('psicopata_page_viewed', 'true')
  } catch {
    /* intentionally ignored */
  }

  // 2. Fire-and-forget server Conversions API call
  try {
    const backendBase = import.meta.env.VITE_POCKETBASE_URL || ''
    const endpoint = `${backendBase}/backend/v1/ads-event`
    fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        event_id: visitId,
        source_url: window.location.href,
      }),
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
export function trackAmazonOutboundClick(): void {
  try {
    if (typeof window.oaiq !== 'function') {
      return
    }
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
    window.oaiq(
      'measure',
      'custom',
      { type: 'custom' },
      {
        custom_event_name: 'amazon_outbound_click',
        event_id: eventId,
      },
    )
  } catch (err) {
    console.warn('[pixel] amazon_outbound_click error:', err)
  }
}

// Track amazon_click for every click on "Ler na Amazon" buttons without preventing navigation
export function trackAmazonClick(): void {
  try {
    const uniqueId = `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
    if (typeof window.oaiq === 'function') {
      window.oaiq(
        'measure',
        'custom',
        { type: 'custom' },
        {
          custom_event_name: 'amazon_click',
          event_id: `amazon_click_${uniqueId}`,
        },
      )
    }
  } catch (err) {
    console.warn('[pixel] amazon_click error:', err)
  }
}
