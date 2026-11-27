// Rastreamento comportamental INTERNO da landing page Psicopata.
// Envia eventos apenas para POST /backend/v1/behavior-event (PocketBase, Skip Cloud).
//
// ISOLAMENTO GARANTIDO POR AUSÊNCIA: este módulo nunca importa tracking.ts
// (Pixel oaiq / Conversions API), nunca chama window.oaiq e nunca toca a rota
// /backend/v1/ads-event. Nenhum evento comportamental chega à OpenAI.
//
// LGPD: nenhum dado pessoal — sem nome, e-mail, telefone, IP como identificador,
// fingerprinting ou conteúdo digitado. Só identificadores aleatórios de sessão.
//
// Regras:
//  - session_id: crypto.randomUUID() em sessionStorage (behaviorSession.ts);
//    nova sessão após 30 min de inatividade; is_test=true em todo evento da
//    sessão marcada com ?behavior_test=1 (behaviorSession.ts).
//  - scroll_depth: marcos 25/50/75/100, no máximo uma vez cada por sessão;
//    altura real do documento + viewport; resize não reenvia marco já enviado.
//  - section_viewed / button_viewed: primeira exposição por sessão via
//    IntersectionObserver (threshold único e documentado: 0.35, em
//    behaviorSession.ts).
//  - exposure_update / section_revisited: behaviorExposure.ts (duração de
//    exposição visual com pausa em aba oculta; revisitas).
//  - scroll_direction_change / scroll_return_after_bottom: behaviorScroll.ts
//    (deadband de 80 px; nada contínuo).
//  - button_clicked: interno apenas; o evento publicitário amazon_outbound_click
//    continua disparando pelo onClick original do AmazonButton; navegação nunca
//    bloqueada ou atrasada (nenhum await, envio fire-and-forget); o registro
//    comportamental é ENRIQUECIDO com contexto (item 5) que NUNCA vai à OpenAI.
//  - page_exit: pagehide + visibilitychange; navigator.sendBeacon com fallback
//    fetch keepalive; melhor esforço — falha nunca interrompe o visitante.

import {
  ensureSession,
  getState,
  persistSessionMarks,
  touchActivity,
  safePathname,
  backendBase,
  getOpprefValue,
  newEventId,
  VISIBILITY_THRESHOLD,
} from '@/lib/behaviorSession'
import {
  collectPendingExposureBeacons,
  getClickExposureSnapshot,
  pauseAllExposure,
  resumeAllExposure,
  trackExposureButton,
  trackExposureSection,
} from '@/lib/behaviorExposure'
import { getClickScrollContext, handleScrollPosition } from '@/lib/behaviorScroll'

// ---------------------------------------------------------------------------
// Constantes
// ---------------------------------------------------------------------------

const ENDPOINT_PATH = '/backend/v1/behavior-event'

const SCROLL_MARKS = [25, 50, 75, 100] as const

interface ButtonMeta {
  buttonId: string
  position: number
  label: string
  section: string
}

let sectionObserver: IntersectionObserver | null = null

// ---------------------------------------------------------------------------
// Envio (não bloqueante, falha silenciosa, sem tocar Pixel/OpenAI)
// ---------------------------------------------------------------------------

// Monta o corpo COMPLETO de um evento comportamental (com session, is_test,
// oppref e timestamp). Usado pelo envio normal e pelo beacon.
function buildBehaviorBody(
  s: ReturnType<typeof ensureSession>,
  eventName: string,
  payload: {
    element_id?: string
    element_label?: string
    scroll_depth?: number
    visible_duration_ms?: number
    details?: Record<string, unknown>
  },
): Record<string, unknown> {
  const body: Record<string, unknown> = {
    event_id: newEventId(eventName),
    session_id: s.sessionId,
    event_name: eventName,
    page_path: safePathname(),
    event_timestamp: Date.now(),
  }
  if (payload.element_id) body.element_id = payload.element_id
  if (payload.element_label) body.element_label = payload.element_label
  if (typeof payload.scroll_depth === 'number') body.scroll_depth = payload.scroll_depth
  if (typeof payload.visible_duration_ms === 'number') {
    body.visible_duration_ms = Math.round(payload.visible_duration_ms)
  }
  const oppref = getOpprefValue()
  if (oppref) body.oppref = oppref
  if (s.isTest) body.is_test = true
  if (payload.details) body.details = payload.details
  return body
}

// Fila para eventos gerados por módulos que não podem depender deste (evita
// import cíclico): behaviorExposure/behaviorScroll chamam queueBehaviorEvent.
const queued: Record<string, unknown>[] = []
let queueScheduled = false

export function queueBehaviorEvent(payload: Record<string, unknown>): void {
  try {
    const s = ensureSession()
    if (s.isTest) payload.is_test = true
    const oppref = getOpprefValue()
    if (oppref && payload.oppref === undefined) payload.oppref = oppref
  } catch (_) {
    return
  }
  queued.push(payload)
  if (queueScheduled) return
  queueScheduled = true
  window.setTimeout(() => {
    queueScheduled = false
    const batch = queued.splice(0, queued.length)
    batch.forEach((p) => sendBehaviorEventRaw(p))
  }, 0)
}

function sendBehaviorEventRaw(body: Record<string, unknown>): void {
  const endpoint = `${backendBase()}${ENDPOINT_PATH}`
  try {
    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => {
      // Fire-and-forget: falha de rastreamento nunca prejudica navegação/clique.
    })
  } catch (_) {
    /* silencioso */
  }
}

function sendBehaviorEvent(payload: {
  event_name: string
  element_id?: string
  element_label?: string
  scroll_depth?: number
  details?: Record<string, unknown>
}): void {
  const s = ensureSession()
  const body = buildBehaviorBody(s, payload.event_name, payload)
  sendBehaviorEventRaw(body)
}

// page_exit via sendBeacon (melhor esforço no encerramento), com fallback
// fetch keepalive quando sendBeacon não está disponível ou falha.
function sendBehaviorEventBeacon(payload: Record<string, unknown>): void {
  const endpoint = `${backendBase()}${ENDPOINT_PATH}`
  try {
    if (typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' })
      if (navigator.sendBeacon(endpoint, blob)) return
    }
  } catch (_) {
    /* cai no fallback */
  }
  try {
    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {
      /* melhor esforço */
    })
  } catch (_) {
    /* silencioso */
  }
}

// ---------------------------------------------------------------------------
// Scroll depth — marcos 25/50/75/100, uma vez cada por sessão
// + direção/retorno (behaviorScroll.ts), no MESMO throttle de rAF
// ---------------------------------------------------------------------------

function computeScrollDepth(): number {
  try {
    const doc = document.documentElement
    const scrollTop = window.scrollY || doc.scrollTop || 0
    const viewportH = window.innerHeight
    const fullH = Math.max(doc.scrollHeight, doc.offsetHeight)
    const scrollable = fullH - viewportH
    if (scrollable <= 0) return 100 // página mais curta que a viewport
    return Math.min(100, Math.max(0, Math.round((scrollTop / scrollable) * 100)))
  } catch (_) {
    return 0
  }
}

let scrollFrameScheduled = false
function onScrollCheck(): void {
  const s = getState()
  if (!s) return
  const depth = computeScrollDepth()
  if (depth > s.maxScrollDepth) s.maxScrollDepth = depth
  for (const mark of SCROLL_MARKS) {
    if (depth >= mark && !s.scrollMarks.has(mark)) {
      s.scrollMarks.add(mark)
      sendBehaviorEvent({
        event_name: 'scroll_depth',
        scroll_depth: mark,
        details: { mark },
      })
    }
  }
  // Direção da rolagem, retorno após o final (deadband 80 px, nada contínuo).
  handleScrollPosition()
  persistSessionMarks()
}

function onScrollFrame(): void {
  scrollFrameScheduled = false
  onScrollCheck()
}

function attachScrollTracking(): void {
  const s = getState()
  if (!s || s.listenersAttached) return
  window.addEventListener(
    'scroll',
    () => {
      if (scrollFrameScheduled) return
      scrollFrameScheduled = true
      window.requestAnimationFrame(onScrollFrame)
    },
    { passive: true },
  )
  // resize/orientação: recalcula profundidade mas NÃO reenvia marco já
  // enviado (dedup por sessão em scrollMarks; oscilações não duplicam).
  window.addEventListener('resize', onScrollFrame, { passive: true })
}

// ---------------------------------------------------------------------------
// Section viewed / button viewed — IntersectionObserver, 1ª vez por sessão
// ---------------------------------------------------------------------------

function handleSectionEntry(entries: IntersectionObserverEntry[]): void {
  const s = getState()
  if (!s) return
  entries.forEach((entry) => {
    if (entry.isIntersecting && entry.intersectionRatio >= VISIBILITY_THRESHOLD) {
      const sectionId = entry.target.getAttribute('data-behavior-section') || entry.target.id
      if (sectionId && !s.sections.has(sectionId)) {
        s.sections.add(sectionId)
        s.lastSection = sectionId
        s.currentSection = sectionId
        sendBehaviorEvent({
          event_name: 'section_viewed',
          element_id: sectionId,
          element_label: entry.target.getAttribute('data-behavior-label') || '',
          details: { section: sectionId },
        })
        persistSessionMarks()
      }
      sectionObserver?.unobserve(entry.target)
    }
  })
}

function ensureSectionObserver(): IntersectionObserver | null {
  if (typeof IntersectionObserver === 'undefined') return null
  if (!sectionObserver) {
    sectionObserver = new IntersectionObserver(handleSectionEntry, {
      threshold: VISIBILITY_THRESHOLD,
    })
  }
  return sectionObserver
}

// Registra uma seção real da landing para observação. Chamado pelo Index no
// mount de cada <section data-behavior-section="...">. Ignora seção cuja
// visualização já foi enviada nesta sessão (dedup client-side).
export function registerBehaviorSection(el: Element | null): void {
  if (!el) return
  try {
    ensureSession()
  } catch (_) {
    return
  }
  const observer = ensureSectionObserver()
  const s = getState()
  if (!observer || !s) return
  const sectionId = el.getAttribute('data-behavior-section') || el.id
  if (!sectionId || s.sections.has(sectionId)) return
  observer.observe(el)
  // Exposição + revisitas (behaviorExposure.ts) — mesmo threshold 0.35.
  trackExposureSection(el, sectionId, el.getAttribute('data-behavior-label') || '')
}

function attachButtonVisibility(el: Element, meta: ButtonMeta): void {
  if (typeof IntersectionObserver === 'undefined') return
  const buttonObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= VISIBILITY_THRESHOLD) {
          buttonObserver.disconnect()
          const s = getState()
          if (s && !s.buttons.has(`viewed:${meta.buttonId}`)) {
            s.buttons.add(`viewed:${meta.buttonId}`)
            s.lastButton = meta.buttonId
            sendBehaviorEvent({
              event_name: 'button_viewed',
              element_id: meta.buttonId,
              element_label: meta.label,
              details: { position: meta.position, section: meta.section },
            })
            persistSessionMarks()
          }
        }
      })
    },
    { threshold: VISIBILITY_THRESHOLD },
  )
  buttonObserver.observe(el)
}

// Registra um botão Amazon para observação de exposição (button_viewed) e
// duração de exposição. Chamado pelo AmazonButton no mount; não altera o href
// nem o clique.
export function registerBehaviorButton(el: Element | null, meta: ButtonMeta): void {
  if (!el) return
  try {
    ensureSession()
  } catch (_) {
    return
  }
  const s = getState()
  if (!s) return
  el.setAttribute('data-behavior-button', meta.buttonId)
  el.setAttribute('data-behavior-position', String(meta.position))
  el.setAttribute('data-behavior-section', meta.section)
  if (!s.buttons.has(`viewed:${meta.buttonId}`)) {
    attachButtonVisibility(el, meta)
  }
  // Duração de exposição do botão (behaviorExposure.ts) — sempre, mesmo após
  // o button_viewed já enviado (a duração continua acumulando).
  trackExposureButton(el, meta.buttonId, meta.label)
}

// ---------------------------------------------------------------------------
// Button clicked — interno, síncrono, fire-and-forget, sem await
// ---------------------------------------------------------------------------

export function trackBehaviorButtonClick(meta: ButtonMeta): void {
  try {
    ensureSession()
  } catch (_) {
    return // nunca bloqueia o clique/navegação
  }
  const s = getState()
  if (!s) return
  s.lastClickedButton = meta.buttonId
  s.lastButton = meta.buttonId
  touchActivity()
  persistSessionMarks()
  // Contexto do clique (item 5): reconstrução da jornada — NUNCA vai à OpenAI,
  // permanece somente na collection behavior_events.
  const scrollCtx = getClickScrollContext()
  const exposureSnapshot = getClickExposureSnapshot()
  sendBehaviorEvent({
    event_name: 'button_clicked',
    element_id: meta.buttonId,
    element_label: meta.label,
    scroll_depth: scrollCtx.depth_pct_at_click,
    details: {
      position: meta.position,
      section: meta.section,
      scroll_context: {
        reached_bottom: scrollCtx.reached_bottom,
        had_upward_return: scrollCtx.had_upward_return,
        depth_pct_at_click: scrollCtx.depth_pct_at_click,
        time_since_first_return_ms: scrollCtx.time_since_first_return_ms,
        returns_count: scrollCtx.returns_count,
      },
      sections_revisited_before_click: Object.keys(s.sectionVisitCounts).filter(
        (id) => s.sectionVisitCounts[id] >= 2,
      ),
      revisit_counts: { ...s.sectionVisitCounts },
      exposure_ms_snapshot: exposureSnapshot,
    },
  })
}

// ---------------------------------------------------------------------------
// page_exit — pagehide + visibilitychange, melhor esforço
// ---------------------------------------------------------------------------

function exitTypeName(kind: 'pagehide' | 'hidden' | 'inactive'): string {
  if (kind === 'pagehide') return 'pagehide_detected'
  if (kind === 'hidden') return 'visibility_hidden'
  return 'inactive_timeout'
}

function buildPageExitBody(
  kind: 'pagehide' | 'hidden' | 'inactive',
): Record<string, unknown> | null {
  const s = getState()
  if (!s) return null
  const now = Date.now()
  const body: Record<string, unknown> = {
    event_id: newEventId('page_exit'),
    session_id: s.sessionId,
    event_name: 'page_exit',
    page_path: safePathname(),
    event_timestamp: now,
    is_test: s.isTest,
    details: {
      exit_type: exitTypeName(kind),
      max_scroll_depth: s.maxScrollDepth,
      last_section: s.lastSection,
      last_button: s.lastButton,
      last_clicked_button: s.lastClickedButton,
      last_activity_ms: s.lastActivityMs,
      elapsed_ms: now - s.entryMs,
    },
  }
  const oppref = getOpprefValue()
  if (oppref) body.oppref = oppref
  return body
}

function sendPageExit(kind: 'pagehide' | 'hidden' | 'inactive'): void {
  const body = buildPageExitBody(kind)
  if (!body) return
  // Fecha e coleta a exposição pendente (o que ainda está em vista) e anexa
  // ao MESMO beacon — sem segundo POST, sem perder o tempo visível.
  try {
    const exposurePayloads = collectPendingExposureBeacons()
    if (exposurePayloads.length > 0) body.batch = exposurePayloads
  } catch (_) {
    /* melhor esforço */
  }
  sendBehaviorEventBeacon(body)
}

function attachLifecycleTracking(): void {
  const s = getState()
  if (!s || s.listenersAttached) return
  s.listenersAttached = true

  window.addEventListener('pagehide', () => sendPageExit('pagehide'), { passive: true })

  document.addEventListener(
    'visibilitychange',
    () => {
      if (document.visibilityState === 'hidden') {
        // Pausa TODOS os relógios de exposição antes de sair — o tempo oculto
        // não é exposição e o flush abaixo captura o que acumulou até aqui.
        pauseAllExposure()
        sendPageExit('hidden')
        // A aba pode nunca voltar: agenda encerramento por inatividade
        // (30 min). Se voltar a ficar visível, o timer é cancelado.
        const cur = getState()
        if (cur?.inactivityTimer) window.clearTimeout(cur.inactivityTimer)
        if (cur) {
          cur.inactivityTimer = window.setTimeout(
            () => {
              const t = getState()
              if (t) t.inactivityTimer = null
              sendPageExit('inactive')
            },
            30 * 60 * 1000,
          )
        }
      } else {
        resumeAllExposure()
        const cur = getState()
        if (cur?.inactivityTimer) {
          window.clearTimeout(cur.inactivityTimer)
          cur.inactivityTimer = null
        }
      }
    },
    { passive: true },
  )

  // Atividade leve atualiza lastActivityMs (base do inactive_timeout).
  ;['scroll', 'pointerdown', 'keydown', 'touchstart'].forEach((ev) => {
    window.addEventListener(ev, touchActivity, { passive: true })
  })
}

// ---------------------------------------------------------------------------
// API pública principal
// ---------------------------------------------------------------------------

// Inicializa a sessão, o rastreamento de scroll e o ciclo de vida de saída.
// Idempotente (seguro contra HMR/remount): chamadas repetidas não reanexam
// listeners nem reenviam page_viewed.
export function initBehaviorTracking(): void {
  try {
    const s = ensureSession()
    if (s.initialized) return
    s.initialized = true
    sendBehaviorEvent({ event_name: 'page_viewed' })
    attachScrollTracking()
    attachLifecycleTracking()
  } catch (_) {
    /* rastreamento nunca quebra a página */
  }
}
