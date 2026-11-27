// PocketBase hook: ingestão de eventos comportamentais INTERNOS da landing page.
// POST /backend/v1/behavior-event — rota pública (sem auth), igual ao padrão de ads-event.
//
// Isolamento total da OpenAI: este hook NÃO chama o Pixel nem a Conversions API.
// Nenhuma linha deste arquivo depende de OPENAI_CONVERSIONS_API_KEY ou faz $http.send.
//
// Validação estrita: eventos malformados são rejeitados com 400 e mensagem clara.
// Deduplicação: índice único em event_id (migration 0003); duplicata tratada como
// no-op silencioso (204), mesmo padrão de ads_event.js.
// Persistência só pelo backend (collection com todas as regras nulas).
// Falha de persistência nunca interrompe a resposta: erro logado de forma segura.
routerAdd('POST', '/backend/v1/behavior-event', (c) => {
  let body = {}
  try {
    body = c.requestInfo().body || {}
  } catch (_) {
    return c.json(400, { error: 'corpo_da_requisicao_invalido' })
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return c.json(400, { error: 'corpo_da_requisicao_invalido' })
  }

  const fail = (field, message) =>
    c.json(400, { error: 'validation_failed', field: field, message: message })

  const str = (v) => (typeof v === 'string' ? v.trim() : '')

  // ---- Allow-list explícita de eventos (o frontend não injeta tipos arbitrários) ----
  const ALLOWED_EVENTS = [
    'page_viewed',
    'scroll_depth',
    'section_viewed',
    'button_viewed',
    'button_clicked',
    'page_exit',
    // Etapa 2 — exposição, direção da rolagem, retorno e revisitas:
    'scroll_direction_change',
    'scroll_return_after_bottom',
    'section_revisited',
    'exposure_update',
  ]

  const eventId = str(body.event_id)
  const sessionId = str(body.session_id)
  const eventName = str(body.event_name)

  if (!eventId) return fail('event_id', 'obrigatorio')
  if (eventId.length < 8 || eventId.length > 100)
    return fail('event_id', 'deve_ter_entre_8_e_100_caracteres')
  if (!sessionId) return fail('session_id', 'obrigatorio')
  if (sessionId.length < 8 || sessionId.length > 100)
    return fail('session_id', 'deve_ter_entre_8_e_100_caracteres')
  if (!eventName) return fail('event_name', 'obrigatorio')
  if (ALLOWED_EVENTS.indexOf(eventName) === -1) return fail('event_name', 'evento_nao_permitido')

  // ---- page_path: obrigatório; somente o caminho, sem host, sem query, sem hash (sem UTM/PII) ----
  const rawPath = typeof body.page_path === 'string' ? body.page_path.trim() : ''
  if (rawPath === '') {
    return fail('page_path', 'obrigatorio')
  }
  const pagePath =
    rawPath
      .split('#')[0]
      .split('?')[0]
      .replace(/^[a-z][a-z0-9+.-]*:\/\/[^/]*/i, '')
      .slice(0, 300) || '/'

  // ---- element_id / element_label: opcionais, com limite de tamanho ----
  let elementId = str(body.element_id)
  if (elementId.length > 60) return fail('element_id', 'maximo_60_caracteres')
  let elementLabel = str(body.element_label)
  if (elementLabel.length > 120) return fail('element_label', 'maximo_120_caracteres')

  // ---- scroll_depth: número 0–100; obrigatório no evento scroll_depth ----
  let scrollDepth = null
  if (body.scroll_depth !== undefined && body.scroll_depth !== null) {
    if (typeof body.scroll_depth !== 'number' || !isFinite(body.scroll_depth)) {
      return fail('scroll_depth', 'deve_ser_numero')
    }
    if (body.scroll_depth < 0 || body.scroll_depth > 100) {
      return fail('scroll_depth', 'deve_estar_entre_0_e_100')
    }
    scrollDepth = body.scroll_depth
  }
  if (eventName === 'scroll_depth' && scrollDepth === null) {
    return fail('scroll_depth', 'obrigatorio_para_evento_scroll_depth')
  }

  // ---- visible_duration_ms: número >= 0 (ms acumulados de exposição visual) ----
  let visibleDurationMs = null
  if (body.visible_duration_ms !== undefined && body.visible_duration_ms !== null) {
    if (typeof body.visible_duration_ms !== 'number' || !isFinite(body.visible_duration_ms)) {
      return fail('visible_duration_ms', 'deve_ser_numero')
    }
    if (body.visible_duration_ms < 0) {
      return fail('visible_duration_ms', 'deve_ser_maior_ou_igual_a_zero')
    }
    visibleDurationMs = Math.round(body.visible_duration_ms)
  }
  if (eventName === 'exposure_update' && visibleDurationMs === null) {
    return fail('visible_duration_ms', 'obrigatorio_para_evento_exposure_update')
  }

  // ---- oppref: opaco, passado como está (nunca decodificado), igual ao ads_event ----
  let oppref = typeof body.oppref === 'string' && body.oppref.trim() !== '' ? body.oppref : ''
  if (oppref.length > 300) return fail('oppref', 'maximo_300_caracteres')

  // ---- is_test: bool; o FRONTEND decide (parâmetro de URL controlado).
  // Nunca derivado da ausência de oppref: sessão sem oppref NÃO é teste.
  const isTest = body.is_test === true

  // ---- event_timestamp: obrigatório e parseável ----
  let tsMs = null
  if (typeof body.event_timestamp === 'number' && isFinite(body.event_timestamp)) {
    tsMs = body.event_timestamp
  } else if (typeof body.event_timestamp === 'string' && body.event_timestamp.trim() !== '') {
    const parsed = Date.parse(body.event_timestamp.trim())
    if (isNaN(parsed)) return fail('event_timestamp', 'data_invalida')
    tsMs = parsed
  } else {
    return fail('event_timestamp', 'obrigatorio')
  }
  // Format stored exactly like PocketBase stores datetimes (space, not T).
  const eventTimestamp = new Date(tsMs).toISOString().replace('T', ' ')

  // ---- details: JSON opcional; deve ser objeto/array simples e caber no campo (2000 bytes) ----
  let detailsJson = ''
  if (body.details !== undefined && body.details !== null) {
    if (typeof body.details !== 'object' || Array.isArray(body.details)) {
      return fail('details', 'deve_ser_objeto')
    }
    try {
      detailsJson = JSON.stringify(body.details)
    } catch (_) {
      return fail('details', 'nao_serializavel')
    }
    if (detailsJson.length > 2000) {
      return fail('details', 'maximo_2000_bytes')
    }
    if (detailsJson === 'null') {
      detailsJson = ''
    }
  }

  // ---- Persistência (server-side only) ----
  try {
    const collection = $app.findCollectionByNameOrId('behavior_events')
    const record = new Record(collection)
    record.set('event_id', eventId)
    record.set('session_id', sessionId)
    record.set('event_name', eventName)
    if (elementId) record.set('element_id', elementId)
    if (elementLabel) record.set('element_label', elementLabel)
    if (scrollDepth !== null) record.set('scroll_depth', scrollDepth)
    if (visibleDurationMs !== null) record.set('visible_duration_ms', visibleDurationMs)
    if (oppref) record.set('oppref', oppref)
    if (isTest) record.set('is_test', true)
    record.set('page_path', pagePath)
    record.set('event_timestamp', eventTimestamp)
    if (detailsJson) record.set('details', detailsJson)
    $app.save(record)
  } catch (err) {
    const msg = err && err.message ? String(err.message) : ''
    if (msg.indexOf('UNIQUE') !== -1) {
      // Deduplicação: mesmo event_id já persistido — no-op silencioso (204), igual ads_event.js.
      console.log(`behavior_events duplicate ignored event=${eventName}`)
      return c.noContent(204)
    }
    // Log genérico e seguro: sem event_id, session_id, oppref ou payload.
    console.error('behavior_events persistence failure (evento descartado, sem efeito colateral)')
    return c.noContent(204)
  }

  return c.noContent(204)
})
