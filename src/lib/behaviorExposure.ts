// Duração de exposição visual e seções revisitadas — rastreamento comportamental
// INTERNO da landing Psicopata. Sem Pixel, sem OpenAI, sem PII.
//
// O QUE É MEDIDO (e o que NÃO é): exposição VISUAL — o tempo em que ≥35% do
// elemento está dentro da viewport (mesmo threshold do section_viewed/
// button_viewed), EXCETO quando a aba está oculta. NÃO é leitura, não é
// atenção ocular: uma seção visível numa tela secundária ou não olhada conta
// igual. Documentado aqui porque o dado alimenta o futuro painel.
//
// COMO: para cada elemento rastreado, um IntersectionObserver registra quando
// ele passa do threshold (entra/sai da vista). O tempo é ACUMULADO em intervalos
// separados (cada intervalo começa na entrada e termina na saída/pausa), sem
// timers contínuos e sem dupla contagem: um único relógio por elemento, pausado
// quando oculto.
//
// QUANDO ENVIA: nada contínuo. `exposure_update` sai quando o elemento SAI da
// vista (uma batida por saída, com o total acumulado até então) e no page_exit
// (beacon) para o que ainda está em vista. Dedup por event_id único no backend.
//
// REVISITAS: `section_revisited` ao reentrar numa seção já visualizada — só
// quando houve SAÍDA real entre as entradas; permanecer dentro não repete.

import {
  getState,
  persistSessionMarks,
  newEventId,
  VISIBILITY_THRESHOLD,
} from '@/lib/behaviorSession'
import { queueBehaviorEvent } from '@/lib/behaviorTracking'

export const EXPOSURE_MIN_MS = 250 // abaixo disso, ruído (passagem rápida)
export const EXPOSURE_MIN_INCREMENT_MS = 500 // delta mínimo para justificar batida

interface TrackedEntry {
  kind: 'section' | 'button'
  id: string
  label: string
  element: Element
  visible: boolean
  accumulatedMs: number
  intervalStartMs: number | null
  lastSentMs: number
  visitNo: number // seções: 1 = primeira vista; 2+ = revisitas
}

const tracked = new Map<Element, TrackedEntry>()
let sharedObserver: IntersectionObserver | null = null
let visibilityHooked = false

function isTabVisible(): boolean {
  try {
    return document.visibilityState === 'visible'
  } catch (_) {
    return true
  }
}

// Pausa/retoma TODOS os relógios quando a aba oculta/volta: o tempo oculto não
// é exposição visual. Chamado pelo behaviorTracking (visibilitychange).
export function pauseAllExposure(): void {
  const t = Date.now()
  tracked.forEach((e) => {
    if (e.visible && e.intervalStartMs !== null) {
      e.accumulatedMs += t - e.intervalStartMs
      e.intervalStartMs = null
    }
  })
}

export function resumeAllExposure(): void {
  const t = Date.now()
  tracked.forEach((e) => {
    if (e.visible && e.intervalStartMs === null) {
      e.intervalStartMs = t
    }
  })
}

// Fecha o intervalo corrente e acumula (sem enviar).
function closeInterval(e: TrackedEntry): void {
  if (e.intervalStartMs !== null) {
    e.accumulatedMs += Math.max(0, Date.now() - e.intervalStartMs)
    e.intervalStartMs = null
  }
}

function openInterval(e: TrackedEntry): void {
  if (e.visible && e.intervalStartMs === null && isTabVisible()) {
    e.intervalStartMs = Date.now()
  }
}

function buildPayload(
  e: TrackedEntry,
  eventName: 'exposure_update' | 'section_revisited',
  extra?: Record<string, unknown>,
): Record<string, unknown> | null {
  const s = getState()
  if (!s) return null
  const total = e.accumulatedMs + (e.intervalStartMs !== null ? Date.now() - e.intervalStartMs : 0)
  const base: Record<string, unknown> = {
    event_id: newEventId(eventName),
    session_id: s.sessionId,
    event_name: eventName,
    page_path: safePath(),
    event_timestamp: Date.now(),
    element_id: e.id,
    element_label: e.label,
    visible_duration_ms: Math.max(0, Math.round(total)),
  }
  if (extra) base.details = extra
  return base
}

function safePath(): string {
  try {
    return window.location.pathname || '/'
  } catch (_) {
    return '/'
  }
}

// Batida ao SAIR da vista (ou na pausa da aba): um exposure_update com o total
// acumulado. Só envia se houver delta relevante desde a última batida — evita
// ruído de entradas/saídas de poucos ms (o threshold 0.35 oscila pouco).
function sendExposureUpdate(e: TrackedEntry, reason: 'exit_view' | 'tab_hidden' | 'flush'): void {
  closeInterval(e)
  const delta = e.accumulatedMs - e.lastSentMs
  if (delta < EXPOSURE_MIN_INCREMENT_MS && reason !== 'flush') return
  e.lastSentMs = e.accumulatedMs
  const payload = buildPayload(e, 'exposure_update', { reason })
  if (payload) queueBehaviorEvent(payload)
}

// Flush usado no page_exit/aba oculta (sendBeacon): fecha tudo que está em
// vista e devolve os payloads de exposure para o behaviorTracking anexar ao
// beacon já em curso (sem segundo POST, sem perder o tempo visível do que
// estava na tela). Só devolve quem tem tempo NOVO desde a última batida —
// ocultar/retornar a aba repetidamente não gera eventos duplicados.
export function collectPendingExposureBeacons(): Record<string, unknown>[] {
  const payloads: Record<string, unknown>[] = []
  tracked.forEach((e) => {
    closeInterval(e)
    if (e.accumulatedMs < EXPOSURE_MIN_MS) return
    if (e.accumulatedMs <= e.lastSentMs) return // nada novo desde a última batida
    e.lastSentMs = e.accumulatedMs
    const payload = buildPayload(e, 'exposure_update', { reason: 'flush' })
    if (payload) payloads.push(payload)
  })
  return payloads
}

function handleIntersect(entries: IntersectionObserverEntry[]): void {
  const s = getState()
  if (!s) return
  entries.forEach((entry) => {
    const e = tracked.get(entry.target)
    if (!e) return
    const meets = entry.isIntersecting && entry.intersectionRatio >= VISIBILITY_THRESHOLD
    if (meets === e.visible) return

    if (meets) {
      // ENTRA na vista.
      e.visible = true
      e.visitNo += 1
      if (e.kind === 'section') {
        // Primeira entrada é o section_viewed (behaviorTracking); entradas
        // seguintes são revisitas. Só há revisita se houve SAÍDA real entre
        // as entradas (permanecer dentro não repete — aqui só entra quem saiu).
        if (e.visitNo > 1) {
          const visit = e.visitNo // 2 = 1ª revisita
          s.sectionVisitCounts[e.id] = visit
          s.currentSection = e.id
          const payload = buildPayload(e, 'section_revisited', {
            visit_number: visit,
            section: e.id,
          })
          if (payload) queueBehaviorEvent(payload)
          persistSessionMarks()
        } else {
          s.currentSection = e.id
        }
      }
      openInterval(e)
    } else {
      // SAI da vista: fecha o relógio e envia o exposure_update desta batida.
      e.visible = false
      if (e.kind === 'section' && s.currentSection === e.id) {
        s.currentSection = ''
      }
      sendExposureUpdate(e, 'exit_view')
    }
  })
}

function ensureSharedObserver(): IntersectionObserver | null {
  if (typeof IntersectionObserver === 'undefined') return null
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(handleIntersect, { threshold: VISIBILITY_THRESHOLD })
  }
  return sharedObserver
}

// ---- Registro (chamado por behaviorTracking no mount de seções/botões) ----

export function trackExposureSection(el: Element, sectionId: string, label: string): void {
  const observer = ensureSharedObserver()
  if (!observer || tracked.has(el)) return
  tracked.set(el, {
    kind: 'section',
    id: sectionId,
    label,
    element: el,
    visible: false,
    accumulatedMs: 0,
    intervalStartMs: null,
    lastSentMs: 0,
    visitNo: 0,
  })
  observer.observe(el)
  hookVisibility()
}

export function trackExposureButton(el: Element, buttonId: string, label: string): void {
  const observer = ensureSharedObserver()
  if (!observer || tracked.has(el)) return
  tracked.set(el, {
    kind: 'button',
    id: buttonId,
    label,
    element: el,
    visible: false,
    accumulatedMs: 0,
    intervalStartMs: null,
    lastSentMs: 0,
    visitNo: 0,
  })
  observer.observe(el)
  hookVisibility()
}

// A pausa/retoma por visibilitychange fica no behaviorTracking (único listener,
// junto com o page_exit). hookVisibility existe só para compat do registro —
// o listener real é anexado por attachLifecycleTracking().
export function hookVisibility(): void {
  /* listener centralizado no behaviorTracking */
}

// ---- Contexto de clique (item 5) — lido pelo behaviorTracking ----

// Exposição acumulada por elemento até o momento do clique (element_id -> ms).
export function getClickExposureSnapshot(): Record<string, number> {
  const exposure: Record<string, number> = {}
  tracked.forEach((e) => {
    const total =
      e.accumulatedMs +
      (e.visible && e.intervalStartMs !== null ? Date.now() - e.intervalStartMs : 0)
    if (total > 0) exposure[e.id] = Math.max(0, Math.round(total))
  })
  return exposure
}

// Testes/limpeza (HMR): desconecta tudo.
export function resetExposureTracking(): void {
  if (sharedObserver) sharedObserver.disconnect()
  tracked.clear()
}
