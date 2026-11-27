// Sessão anônima e estado do rastreamento comportamental da landing Psicopata.
// Sem PII: session_id é crypto.randomUUID() em sessionStorage; nova sessão
// após 30 min de inatividade. Módulo interno — consumido por behaviorTracking.ts.

export const INACTIVITY_MS = 30 * 60 * 1000 // 30 minutos encerra a sessão

// Threshold único e documentado para exposição visual (seções e botões):
// considera "vista" quando 35% do elemento entra na viewport. Exposição
// visual, não leitura — usado por section_viewed, button_viewed e duração.
export const VISIBILITY_THRESHOLD = 0.35

const SESSION_KEY = 'psicopata_behavior_session'
const ACTIVITY_KEY = 'psicopata_behavior_activity'
const MARKS_KEY_PREFIX = 'psicopata_behavior_marks_'
const TEST_FLAG_KEY_PREFIX = 'psicopata_behavior_test_'

// Parâmetro de URL controlado que marca a sessão inteira como homologação
// (?behavior_test=1). Persistido em sessionStorage junto com a sessão; TODOS os
// eventos dela levam is_test=true. Sessão SEM oppref NUNCA é teste: a marca só
// vem deste parâmetro explícito, nunca da ausência de dados de anúncio.
const TEST_PARAM = 'behavior_test'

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
  // Sessão de homologação (?behavior_test=1) — vai como is_test em todo evento.
  isTest: boolean
  // Contexto de rolagem (behaviorScroll.ts): direção atual, último ponto de
  // referência, 100% já alcançado, retornos contados.
  currentScrollDirection: 'down' | 'up' | null
  scrollRefDepthPx: number
  reachedBottom: boolean
  bottomReachedAtMs: number | null
  returnCount: number
  returnStartedAtMs: number | null
  // Contexto de exposição (behaviorExposure.ts): seção/botão atualmente em vista
  // e mapa de revisitas para o contexto do clique.
  currentSection: string
  sectionVisitCounts: Record<string, number>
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

// Marca de homologação: lida do parâmetro ?behavior_test=1 na URL corrente.
function readTestParam(): boolean {
  try {
    return window.location.search.includes(`${TEST_PARAM}=1`)
  } catch (_) {
    return false
  }
}

// is_test persistido por sessão (sessionStorage): recarregar a página com o
// mesmo session_id mantém a marca; nova sessão (nova aba/expiração) não herda.
function readStoredTestFlag(sessionId: string): boolean {
  try {
    return window.sessionStorage.getItem(TEST_FLAG_KEY_PREFIX + sessionId) === '1'
  } catch (_) {
    return false
  }
}

function writeStoredTestFlag(sessionId: string, isTest: boolean): void {
  try {
    if (isTest) {
      window.sessionStorage.setItem(TEST_FLAG_KEY_PREFIX + sessionId, '1')
    } else {
      window.sessionStorage.removeItem(TEST_FLAG_KEY_PREFIX + sessionId)
    }
  } catch {
    /* melhor esforço */
  }
}

// A marca da sessão é definida UMA vez, na criação da sessão: ?behavior_test=1
// em qualquer carga da sessão marca toda ela (recarga incluída via sessionStorage).
function resolveTestFlag(sessionId: string): boolean {
  const byParam = readTestParam()
  const stored = readStoredTestFlag(sessionId)
  const isTest = byParam || stored
  writeStoredTestFlag(sessionId, isTest)
  return isTest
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
    isTest: false,
    currentScrollDirection: null,
    scrollRefDepthPx: 0,
    reachedBottom: false,
    bottomReachedAtMs: null,
    returnCount: 0,
    returnStartedAtMs: null,
    currentSection: '',
    sectionVisitCounts: {},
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
      state.isTest = resolveTestFlag(stored.sessionId)
      restoreSessionMarks()
      return state
    }
  }

  // Sessão expirada por inatividade ou primeira carga: nova sessão.
  const sessionId = newSessionId()
  state = freshState(sessionId, now)
  state.isTest = resolveTestFlag(sessionId)
  writeStoredSession(sessionId, now)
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
      reachedBottom?: unknown
      returnCount?: unknown
      sectionVisitCounts?: unknown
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
    if (parsed.reachedBottom === true) {
      state.reachedBottom = true
    }
    if (typeof parsed.returnCount === 'number' && isFinite(parsed.returnCount)) {
      state.returnCount = parsed.returnCount
    }
    if (parsed.sectionVisitCounts && typeof parsed.sectionVisitCounts === 'object') {
      const counts: Record<string, number> = {}
      for (const [k, v] of Object.entries(parsed.sectionVisitCounts)) {
        if (typeof v === 'number' && isFinite(v)) counts[k] = v
      }
      state.sectionVisitCounts = counts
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
        reachedBottom: state.reachedBottom,
        returnCount: state.returnCount,
        sectionVisitCounts: state.sectionVisitCounts,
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
