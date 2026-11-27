// Sessão anônima e estado do rastreamento comportamental da landing Psicopata.
// Sem PII: session_id é crypto.randomUUID() em sessionStorage; nova sessão
// após 30 min de inatividade. Módulo interno — consumido por behaviorTracking.ts.

export const INACTIVITY_MS = 30 * 60 * 1000 // 30 minutos encerra a sessão

const SESSION_KEY = 'psicopata_behavior_session'
const ACTIVITY_KEY = 'psicopata_behavior_activity'
const MARKS_KEY_PREFIX = 'psicopata_behavior_marks_'

export interface BehaviorState {
  sessionId: string
  sessionStartedAt: number
  // Marcos/elementos já enviados nesta sessão (deduplicação client-side)
  scrollMarks: Set<number>
  sections: Set<string>
  buttons: Set<string>
  lastActivityMs: number
  entryMs: number
  maxScrollDepth: number
  lastSection: string
  lastButton: string
  lastClickedButton: string
  // Ciclo de vida (evita reanexar listeners em remount/HMR)
  initialized: boolean
  listenersAttached: boolean
  inactivityTimer: number | null
}

let state: BehaviorState | null = null

export function getState(): BehaviorState | null {
  return state
}

export function backendBase(): string {
  try {
    return String(import.meta.env.VITE_POCKETBASE_URL || '')
  } catch (_) {
    return ''
  }
}

export function safePathname(): string {
  try {
    return window.location.pathname || '/'
  } catch (_) {
    return '/'
  }
}

function newSessionId(): string {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID()
    }
  } catch (_) {
    /* fallback abaixo */
  }
  return `sess_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`
}

// sessionStorage sobrevive a recargas da mesma aba e morre ao fechar a aba —
// exatamente o ciclo de uma sessão de landing page. Sem cookies, sem PII.
function readStoredSession(): { sessionId: string; activityMs: number } | null {
  try {
    const sessionId = window.sessionStorage.getItem(SESSION_KEY)
    const activityRaw = window.sessionStorage.getItem(ACTIVITY_KEY)
    if (!sessionId || !activityRaw) return null
    const activityMs = Number(activityRaw)
    if (!isFinite(activityMs)) return null
    return { sessionId, activityMs }
  } catch (_) {
    return null
  }
}

function writeStoredSession(sessionId: string, activityMs: number): void {
  try {
    window.sessionStorage.setItem(SESSION_KEY, sessionId)
    window.sessionStorage.setItem(ACTIVITY_KEY, String(activityMs))
  } catch {
    /* sessionStorage indisponível — sessão fica só na memória do módulo */
  }
}

// oppref lido do mesmo mecanismo da v0.0.13 (URL primeiro, cookie __oppref
// decodificado depois), SEM importar tracking.ts — sem dependência com o
// módulo publicitário, mesma semântica.
export function getOpprefValue(): string {
  try {
    const match = window.location.search.match(/[?&]oppref=([^&]*)/)
    if (match && match[1] !== '') return match[1]
  } catch (_) {
    /* segue para o cookie */
  }
  try {
    const cookieMatch = document.cookie.match(/(?:^|;\s*)__oppref=([^;]*)/)
    if (cookieMatch && cookieMatch[1] !== '') {
      try {
        return decodeURIComponent(cookieMatch[1])
      } catch {
        return cookieMatch[1]
      }
    }
  } catch (_) {
    /* sem oppref */
  }
  return ''
}

function freshState(sessionId: string, now: number): BehaviorState {
  return {
    sessionId,
    sessionStartedAt: now,
    scrollMarks: new Set(),
    sections: new Set(),
    buttons: new Set(),
    lastActivityMs: now,
    entryMs: now,
    maxScrollDepth: 0,
    lastSection: '',
    lastButton: '',
    lastClickedButton: '',
    initialized: false,
    listenersAttached: false,
    inactivityTimer: null,
  }
}

export function ensureSession(): BehaviorState {
  const now = Date.now()
  if (state && now - state.lastActivityMs < INACTIVITY_MS) {
    state.lastActivityMs = now
    writeStoredSession(state.sessionId, now)
    return state
  }

  // Sem estado em memória: tenta recuperar a sessão ainda fresca do
  // sessionStorage (recarga da mesma aba), restaurando os marcos já enviados.
  if (!state) {
    const stored = readStoredSession()
    if (stored && now - stored.activityMs < INACTIVITY_MS) {
      state = freshState(stored.sessionId, now)
      state.entryMs = now
      restoreSessionMarks()
      return state
    }
  }

  // Sessão expirada por inatividade ou primeira carga: nova sessão.
  state = freshState(newSessionId(), now)
  writeStoredSession(state.sessionId, now)
  return state
}

// Após recarga da mesma aba, a mesma session_id volta, mas os conjuntos de
// dedup morrem com o módulo — o sessionStorage guarda o que já foi enviado
// para não reenviar marcos da mesma sessão.
function restoreSessionMarks(): void {
  if (!state) return
  try {
    const raw = window.sessionStorage.getItem(MARKS_KEY_PREFIX + state.sessionId)
    if (!raw) return
    const parsed = JSON.parse(raw) as {
      scrollMarks?: unknown[]
      sections?: unknown[]
      buttons?: unknown[]
      entryMs?: unknown
      maxScrollDepth?: unknown
    } | null
    if (!parsed) return
    state.scrollMarks = new Set(
      Array.isArray(parsed.scrollMarks)
        ? parsed.scrollMarks.filter((n): n is number => typeof n === 'number')
        : [],
    )
    state.sections = new Set(
      Array.isArray(parsed.sections)
        ? parsed.sections.filter((s): s is string => typeof s === 'string')
        : [],
    )
    state.buttons = new Set(
      Array.isArray(parsed.buttons)
        ? parsed.buttons.filter((s): s is string => typeof s === 'string')
        : [],
    )
    if (typeof parsed.entryMs === 'number' && isFinite(parsed.entryMs)) {
      state.entryMs = parsed.entryMs
    }
    if (typeof parsed.maxScrollDepth === 'number' && isFinite(parsed.maxScrollDepth)) {
      state.maxScrollDepth = parsed.maxScrollDepth
    }
  } catch (_) {
    /* dedup é melhor esforço */
  }
}

export function persistSessionMarks(): void {
  if (!state) return
  try {
    window.sessionStorage.setItem(
      MARKS_KEY_PREFIX + state.sessionId,
      JSON.stringify({
        scrollMarks: [...state.scrollMarks],
        sections: [...state.sections],
        buttons: [...state.buttons],
        entryMs: state.entryMs,
        maxScrollDepth: state.maxScrollDepth,
      }),
    )
  } catch {
    /* melhor esforço */
  }
}

export function touchActivity(): void {
  if (state) {
    state.lastActivityMs = Date.now()
  }
}

export function newEventId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`
}
