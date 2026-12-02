// Direção da rolagem, retorno após o final e contexto do clique — rastreamento
// comportamental INTERNO da landing Psicopata. Sem Pixel, sem OpenAI, sem PII.
//
// DIREÇÃO: calculada a partir do deslocamento vertical JANELA (window.scrollY)
// com deadband de DEADBAND_PX — deslocamentos menores são ruído e não mudam a
// direção. O evento `scroll_direction_change` sai apenas ao MUDAR de direção
// (não a cada pixel), com direção, profundidade aproximada (%) e horário.
//
// RETORNO APÓS O FINAL: quando a sessão atinge 100% e depois inicia uma
// subida relevante (>= deadband), registra `scroll_return_after_bottom` com a
// profundidade no retorno, o tempo decorrido desde o 100% e o contador de
// retornos da sessão. Oscilação pequena no fim (barra de endereço, scroll
// elástico) NÃO conta — mesmo deadband.
//
// Nada aqui é contínuo: um evento por mudança de direção / por retorno.

import { getState, persistSessionMarks, touchActivity, newEventId } from '@/lib/behaviorSession'
import { queueBehaviorEvent } from '@/lib/behaviorTracking'

// Deadband: deslocamento mínimo (px) para a direção mudar de fato. Abaixo
// disso é ruído (trackpad, bounce, barra dinâmica do navegador).
export const DEADBAND_PX = 80

export interface ScrollDirectionState {
  direction: 'down' | 'up' | null
  depthPct: number
}

function maxScrollPx(): number {
  const doc = document.documentElement
  const max = Math.max(0, (doc.scrollHeight || 0) - window.innerHeight)
  return max > 0 ? max : 1
}

export function scrollDepthPct(): number {
  const max = maxScrollPx()
  const pct = (window.scrollY / max) * 100
  if (!isFinite(pct)) return 0
  return Math.max(0, Math.min(100, Math.round(pct)))
}

function safePath(): string {
  try {
    return window.location.pathname || '/'
  } catch (_) {
    return '/'
  }
}

function baseEvent(eventName: string): Record<string, unknown> | null {
  const s = getState()
  if (!s) return null
  return {
    event_id: newEventId(eventName),
    session_id: s.sessionId,
    event_name: eventName,
    page_path: safePath(),
    event_timestamp: Date.now(),
  }
}

function sendScrollEvent(payload: Record<string, unknown>): void {
  queueBehaviorEvent(payload)
  persistSessionMarks()
}

// Chamado em CADA scroll (throttled via rAF em behaviorTracking) e no final.
export function handleScrollPosition(): void {
  const s = getState()
  if (!s) return
  touchActivity()

  const y = Math.max(0, window.scrollY)
  const pct = scrollDepthPct()
  if (pct > s.maxScrollDepth) s.maxScrollDepth = pct

  const ref = s.scrollRefDepthPx
  const delta = y - ref

  if (delta >= DEADBAND_PX) {
    // Movimento descendente relevante a partir da referência.
    s.scrollRefDepthPx = y
    if (s.currentScrollDirection !== 'down') {
      s.currentScrollDirection = 'down'
      const payload = baseEvent('scroll_direction_change')
      if (payload) {
        payload.scroll_depth = pct
        payload.details = { direction: 'down', from_px: ref, to_px: y }
        sendScrollEvent(payload)
      }
    }
  } else if (delta <= -DEADBAND_PX) {
    // Movimento ascendente relevante a partir da referência.
    s.scrollRefDepthPx = y
    const wasBottom = s.reachedBottom
    if (s.currentScrollDirection !== 'up') {
      s.currentScrollDirection = 'up'
      const payload = baseEvent('scroll_direction_change')
      if (payload) {
        payload.scroll_depth = pct
        payload.details = { direction: 'up', from_px: ref, to_px: y }
        sendScrollEvent(payload)
      }
    }
    // RETORNO APÓS O FINAL: 100% já atingido e agora subida relevante.
    if (s.reachedBottom) {
      s.reachedBottom = false
      s.returnCount += 1
      s.returnStartedAtMs = Date.now()
      const payload = baseEvent('scroll_return_after_bottom')
      if (payload) {
        payload.scroll_depth = pct
        payload.details = {
          return_number: s.returnCount,
          time_since_bottom_ms: s.bottomReachedAtMs ? Date.now() - s.bottomReachedAtMs : null,
        }
        sendScrollEvent(payload)
      }
      void wasBottom
    }
  }
  // Alcançou o final da página: marca (uma vez) para o retorno — INDEPENDENTE
  // do tamanho do incremento (chegadas ao 100% em passos < deadband, típicos
  // de trackpad/momentum, também contam). O deadband continua valendo apenas
  // para a detecção de mudança de direção e para o disparo do retorno.
  if (pct >= 100 && !s.reachedBottom) {
    s.reachedBottom = true
    s.bottomReachedAtMs = Date.now()
    s.returnStartedAtMs = null
  }
  // |delta| < deadband: ruído — nenhuma direção muda, nada é emitido.
}

// Contexto do clique (item 5): reconstrói, a partir do estado da sessão, o
// cenário da rolagem no momento do clique. Consumido por behaviorTracking.
export function getClickScrollContext(): {
  reached_bottom: boolean
  had_upward_return: boolean
  depth_pct_at_click: number
  time_since_first_return_ms: number | null
  returns_count: number
} {
  const s = getState()
  const depth = typeof window !== 'undefined' ? scrollDepthPct() : 0
  if (!s) {
    return {
      reached_bottom: false,
      had_upward_return: false,
      depth_pct_at_click: depth,
      time_since_first_return_ms: null,
      returns_count: 0,
    }
  }
  return {
    reached_bottom: s.reachedBottom,
    had_upward_return: s.returnCount > 0,
    depth_pct_at_click: depth,
    time_since_first_return_ms:
      s.returnStartedAtMs !== null ? Math.max(0, Date.now() - s.returnStartedAtMs) : null,
    returns_count: s.returnCount,
  }
}
