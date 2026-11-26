// PocketBase hook: private statistics for the admin panel (/admin).
// GET /backend/v1/ads-stats — requires a users token whose record has is_admin = true.
// Checked server-side on every request; ads_events itself has no public API rules.
// Optional query params: period= today | 7d | 30d | all (default all).
//
// All date handling uses the America/Sao_Paulo timezone (UTC-3, no DST since 2019):
// "today" is the calendar day in BRT and the daily grouping buckets records by BRT day.
routerAdd('GET', '/backend/v1/ads-stats', (c) => {
  const auth = c.auth
  if (!auth) {
    return c.json(401, { error: 'unauthorized' })
  }
  if (auth.collection().name !== 'users' || !auth.getBool('is_admin')) {
    return c.json(403, { error: 'forbidden' })
  }

  const MAX_RECORDS = 5000
  const RECENT_LIMIT = 50
  const EVENTS = ['page_viewed', 'contents_viewed', 'amazon_outbound_click']
  const BRT_OFFSET_MS = -3 * 60 * 60 * 1000 // America/Sao_Paulo: UTC-3, no DST

  // ---- Period filter (server-side, applied BEFORE aggregation) ----
  let info = {}
  try {
    info = c.requestInfo()
  } catch (_) {
    info = {}
  }
  const rawQuery = info && info.query && typeof info.query === 'object' ? info.query : {}
  let rawPeriod = rawQuery.period
  if (typeof rawPeriod !== 'string') {
    rawPeriod = 'all'
  }
  const period = rawPeriod

  if (period !== 'today' && period !== '7d' && period !== '30d' && period !== 'all') {
    return c.json(400, { error: 'invalid_period' })
  }

  const nowMs = Date.now()
  // Midnight in BRT of "today" = start of the current BRT calendar day.
  const brtNow = new Date(nowMs + BRT_OFFSET_MS)
  const brtTodayStartUtcMs =
    Date.UTC(brtNow.getUTCFullYear(), brtNow.getUTCMonth(), brtNow.getUTCDate()) - BRT_OFFSET_MS

  let minCreatedMs = null
  if (period === 'today') {
    minCreatedMs = brtTodayStartUtcMs
  } else if (period === '7d') {
    // Includes the current BRT day plus the previous 6 (7 BRT calendar days).
    minCreatedMs = brtTodayStartUtcMs - 6 * 24 * 60 * 60 * 1000
  } else if (period === '30d') {
    minCreatedMs = brtTodayStartUtcMs - 29 * 24 * 60 * 60 * 1000
  }

  // Records never exist in the future, so an open-ended upper bound is correct here.
  let filter = "id != ''"
  if (minCreatedMs !== null) {
    const minIso = new Date(minCreatedMs).toISOString().replace('T', ' ')
    filter = `created >= "${minIso}"`
  }

  const records = $app.findRecordsByFilter('ads_events', filter, '-created', MAX_RECORDS, 0)

  const totals = { page_viewed: 0, contents_viewed: 0, amazon_outbound_click: 0 }
  const dayMap = {}
  const recent = []
  // Attribution split by event type (requirement 6).
  const attribution = {
    page_viewed: { with: 0, without: 0 },
    amazon_outbound_click: { with: 0, without: 0 },
  }

  records.forEach((r, i) => {
    const name = r.getString('event_name')
    // PocketBase datetimes read as "2026-01-01 12:00:00.000Z" (space, no T): normalize for Date.parse.
    const created = r.getString('created')
    const ms = Date.parse(created.replace(' ', 'T'))
    const oppref = r.getString('oppref')

    // BRT calendar day (YYYY-MM-DD) for the daily grouping.
    const brtDay = new Date(ms + BRT_OFFSET_MS).toISOString().slice(0, 10)

    if (EVENTS.indexOf(name) !== -1) {
      totals[name] += 1
      if (!dayMap[brtDay]) {
        dayMap[brtDay] = {
          day: brtDay,
          page_viewed: 0,
          contents_viewed: 0,
          amazon_outbound_click: 0,
        }
      }
      dayMap[brtDay][name] += 1
    }

    if (name === 'page_viewed' || name === 'amazon_outbound_click') {
      if (oppref) {
        attribution[name].with += 1
      } else {
        attribution[name].without += 1
      }
    }

    if (i < RECENT_LIMIT) {
      recent.push({
        event_name: name,
        created: created,
        oppref: oppref,
        source_path: r.getString('source_url'),
      })
    }
  })

  const byDay = Object.keys(dayMap)
    .sort()
    .map((k) => dayMap[k])

  const exitRate = totals.page_viewed > 0 ? totals.amazon_outbound_click / totals.page_viewed : null

  return c.json(200, {
    generatedAt: new Date().toISOString(),
    period: period,
    truncated: records.length >= MAX_RECORDS,
    totals: totals,
    // Cliques na Amazon divididos pelas visualizações do MESMO período; null quando não há visualizações.
    exitRate: exitRate,
    opprefByEvent: attribution,
    byDay: byDay,
    recent: recent,
  })
})
