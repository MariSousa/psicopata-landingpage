// PocketBase hook: estatísticas comportamentais INTERNAS da landing page.
// GET /backend/v1/behavior-stats — mesmo padrão de ads_stats.js:
//   - 401 sem token de usuário válido; 403 com token válido mas is_admin != true.
//   - Agregação em memória no servidor (o frontend nunca lê a collection).
//   - Filtro de período ?period=today|7d|30d|all (default all), fuso America/Sao_Paulo
//     (UTC-3, sem DST) e LITERAL DE DATA COM ESPAÇO ("2026-11-26 03:00:00.000Z"),
//     porque o PocketBase armazena datetimes assim — lição da 0.0.16.
//
// Isolamento: este hook apenas LÊ behavior_events; nenhuma chamada à OpenAI, ao
// Pixel ou à Conversions API existe neste arquivo.
routerAdd('GET', '/backend/v1/behavior-stats', (c) => {
  const auth = c.auth
  if (!auth) {
    return c.json(401, { error: 'unauthorized' })
  }
  if (auth.collection().name !== 'users' || !auth.getBool('is_admin')) {
    return c.json(403, { error: 'forbidden' })
  }

  const MAX_RECORDS = 5000
  const RECENT_LIMIT = 50
  const BRT_OFFSET_MS = -3 * 60 * 60 * 1000 // America/Sao_Paulo: UTC-3, sem DST

  const EVENT_NAMES = [
    'page_viewed',
    'scroll_depth',
    'section_viewed',
    'button_viewed',
    'button_clicked',
    'page_exit',
  ]

  // ---- Período (validado antes de qualquer leitura) ----
  let info = {}
  try {
    info = c.requestInfo()
  } catch (_) {
    info = {}
  }
  const rawQuery = info && info.query && typeof info.query === 'object' ? info.query : {}
  let period = typeof rawQuery.period === 'string' ? rawQuery.period : 'all'
  if (period !== 'today' && period !== '7d' && period !== '30d' && period !== 'all') {
    return c.json(400, { error: 'invalid_period' })
  }

  const nowMs = Date.now()
  const brtNow = new Date(nowMs + BRT_OFFSET_MS)
  const brtTodayStartUtcMs =
    Date.UTC(brtNow.getUTCFullYear(), brtNow.getUTCMonth(), brtNow.getUTCDate()) - BRT_OFFSET_MS

  let minTimestampMs = null
  if (period === 'today') {
    minTimestampMs = brtTodayStartUtcMs
  } else if (period === '7d') {
    minTimestampMs = brtTodayStartUtcMs - 6 * 24 * 60 * 60 * 1000
  } else if (period === '30d') {
    minTimestampMs = brtTodayStartUtcMs - 29 * 24 * 60 * 60 * 1000
  }

  // Formato de data COM ESPAÇO, como o PocketBase grava (lição da 0.0.16).
  let filter = "id != ''"
  if (minTimestampMs !== null) {
    const minIso = new Date(minTimestampMs).toISOString().replace('T', ' ')
    filter = `event_timestamp >= "${minIso}"`
  }

  const records = $app.findRecordsByFilter(
    'behavior_events',
    filter,
    '-event_timestamp',
    MAX_RECORDS,
    0,
  )

  // ---- Agregações em memória ----
  const totals = {}
  EVENT_NAMES.forEach((n) => {
    totals[n] = 0
  })

  const sessions = {}
  const scrollBuckets = { 25: 0, 50: 0, 75: 0, 100: 0 }
  let scrollDepthEventCount = 0
  const sections = {}
  const buttons = {} // chave "element_id|element_label" -> { elementId, elementLabel, viewed, clicked }
  const dayMap = {}
  const recent = []

  records.forEach((r, i) => {
    const name = r.getString('event_name')
    const sessionId = r.getString('session_id')
    // PocketBase lê datetimes como "2026-01-01 12:00:00.000Z" (espaço, sem T).
    const tsRaw = r.getString('event_timestamp')
    const ms = Date.parse(tsRaw.replace(' ', 'T'))
    const brtDay = new Date(ms + BRT_OFFSET_MS).toISOString().slice(0, 10)

    if (EVENT_NAMES.indexOf(name) !== -1) {
      totals[name] += 1
    }

    // Sessões: conjunto distinto de session_id, com primeiro/último evento vistos.
    if (!sessions[sessionId]) {
      sessions[sessionId] = { events: 0, firstTs: ms, lastTs: ms }
    }
    const s = sessions[sessionId]
    s.events += 1
    if (ms < s.firstTs) s.firstTs = ms
    if (ms > s.lastTs) s.lastTs = ms

    // Funil de scroll: maior bucket atingido por evento scroll_depth.
    if (name === 'scroll_depth') {
      scrollDepthEventCount += 1
      const depth = r.getInt('scroll_depth')
      if (depth >= 25) scrollBuckets[25] += 1
      if (depth >= 50) scrollBuckets[50] += 1
      if (depth >= 75) scrollBuckets[75] += 1
      if (depth >= 100) scrollBuckets[100] += 1
    }

    // Seções vistas (element_id quando presente).
    if (name === 'section_viewed') {
      const key = r.getString('element_id') || '(sem_id)'
      if (!sections[key]) {
        sections[key] = { elementId: key, label: r.getString('element_label'), count: 0 }
      }
      sections[key].count += 1
    }

    // Botões: visualizações e cliques por botão.
    if (name === 'button_viewed' || name === 'button_clicked') {
      const key = (r.getString('element_id') || '(sem_id)') + '|' + r.getString('element_label')
      if (!buttons[key]) {
        buttons[key] = {
          elementId: r.getString('element_id') || '',
          elementLabel: r.getString('element_label') || '',
          viewed: 0,
          clicked: 0,
        }
      }
      if (name === 'button_viewed') {
        buttons[key].viewed += 1
      } else {
        buttons[key].clicked += 1
      }
    }

    if (!dayMap[brtDay]) {
      dayMap[brtDay] = {
        day: brtDay,
        page_viewed: 0,
        scroll_depth: 0,
        section_viewed: 0,
        button_viewed: 0,
        button_clicked: 0,
        page_exit: 0,
      }
    }
    if (dayMap[brtDay][name] !== undefined) {
      dayMap[brtDay][name] += 1
    }

    if (i < RECENT_LIMIT) {
      recent.push({
        event_name: name,
        session_id: sessionId,
        element_id: r.getString('element_id'),
        element_label: r.getString('element_label'),
        scroll_depth: name === 'scroll_depth' ? r.getInt('scroll_depth') : null,
        event_timestamp: tsRaw,
        page_path: r.getString('page_path'),
      })
    }
  })

  const byDay = Object.keys(dayMap)
    .sort()
    .map((k) => dayMap[k])

  const sessionList = Object.keys(sessions).map((k) => ({
    sessionId: k,
    events: sessions[k].events,
    durationSeconds: Math.max(0, Math.round((sessions[k].lastTs - sessions[k].firstTs) / 1000)),
  }))
  sessionList.sort((a, b) => b.events - a.events)

  const sectionList = Object.keys(sections)
    .map((k) => sections[k])
    .sort((a, b) => b.count - a.count)

  const buttonList = Object.keys(buttons)
    .map((k) => buttons[k])
    .sort((a, b) => b.clicked - a.clicked || b.viewed - a.viewed)

  // Funil de scroll: % de eventos scroll_depth que atingiram cada profundidade.
  const scrollFunnel = { reached_25: null, reached_50: null, reached_75: null, reached_100: null }
  if (scrollDepthEventCount > 0) {
    scrollFunnel.reached_25 = scrollBuckets[25] / scrollDepthEventCount
    scrollFunnel.reached_50 = scrollBuckets[50] / scrollDepthEventCount
    scrollFunnel.reached_75 = scrollBuckets[75] / scrollDepthEventCount
    scrollFunnel.reached_100 = scrollBuckets[100] / scrollDepthEventCount
  }

  return c.json(200, {
    generatedAt: new Date().toISOString(),
    period: period,
    truncated: records.length >= MAX_RECORDS,
    totals: totals,
    sessions: {
      count: sessionList.length,
      avgEventsPerSession: sessionList.length > 0 ? records.length / sessionList.length : null,
      longestSessions: sessionList.slice(0, 10),
    },
    scrollFunnel: scrollFunnel,
    sections: sectionList.slice(0, 20),
    buttons: buttonList.slice(0, 20),
    byDay: byDay,
    recent: recent,
  })
})
