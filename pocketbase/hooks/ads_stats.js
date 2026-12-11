// PocketBase hook: private statistics for the admin panel (/admin).
// GET /backend/v1/ads-stats — requires a users token whose record has is_admin = true.
// Checked server-side on every request; ads_events itself has no public API rules.
// Optional query params:
//   period= today | 7d | 30d | all (default all)
//   page=   all | home | sirin (default all)
//     all  = consolidated (every source_url, same behavior as before)
//     home = only source_url = '/'
//     sirin = only source_url = '/sirin'
// The response also ALWAYS includes a `comparison` block (home vs sirin),
// independent of the selected page filter.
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

  // ---- Page filter (server-side, also applied BEFORE aggregation) ----
  let rawPage = rawQuery.page
  if (typeof rawPage !== 'string') {
    rawPage = 'all'
  }
  const pageFilter = rawPage

  if (pageFilter !== 'all' && pageFilter !== 'home' && pageFilter !== 'sirin') {
    return c.json(400, { error: 'invalid_page' })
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

  // Page filter uses the existing source_url field (the ads-event hook stores the
  // pure path there; query strings are never persisted). "all" keeps every record.
  if (pageFilter === 'home') {
    filter += ` && source_url = '/'`
  } else if (pageFilter === 'sirin') {
    filter += ` && source_url = '/sirin'`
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

  // ---- Side-by-side comparison ----
  // Uses the period filter WITHOUT the page filter, so the comparison table
  // always shows both columns regardless of the selected page mode.
  let periodFilter = "id != ''"
  if (minCreatedMs !== null) {
    const minIso = new Date(minCreatedMs).toISOString().replace('T', ' ')
    periodFilter = `created >= "${minIso}"`
  }

  const homeFilter = periodFilter + ` && source_url = '/'`
  const sirinFilter = periodFilter + ` && source_url = '/sirin'`

  // Sempre recomputa as duas páginas com a MESMA fórmula, sem misturar
  // visualizações de uma com cliques da outra.
  const homeRecords = $app.findRecordsByFilter('ads_events', homeFilter, '-created', MAX_RECORDS, 0)
  const sirinRecords = $app.findRecordsByFilter(
    'ads_events',
    sirinFilter,
    '-created',
    MAX_RECORDS,
    0,
  )
  // Sempre recomputa as duas páginas com a MESMA fórmula, sem misturar
  // visualizações de uma com cliques da outra (lógica inline: o JSVM do
  // PocketBase não acessa funções de nível superior dentro de callbacks).
  const buildStatsRow = (records) => {
    const row = {
      page_viewed: 0,
      contents_viewed: 0,
      amazon_outbound_click: 0,
      exitRate: null,
      opprefByEvent: {
        page_viewed: { with: 0, without: 0 },
        amazon_outbound_click: { with: 0, without: 0 },
      },
    }
    records.forEach((r) => {
      const name = r.getString('event_name')
      if (
        name === 'page_viewed' ||
        name === 'contents_viewed' ||
        name === 'amazon_outbound_click'
      ) {
        row[name] += 1
      }
      if (name === 'page_viewed' || name === 'amazon_outbound_click') {
        if (r.getString('oppref')) {
          row.opprefByEvent[name].with += 1
        } else {
          row.opprefByEvent[name].without += 1
        }
      }
    })
    row.exitRate = row.page_viewed > 0 ? row.amazon_outbound_click / row.page_viewed : null
    return row
  }

  const comparisonRows = {
    home: buildStatsRow(homeRecords),
    sirin: buildStatsRow(sirinRecords),
  }

  return c.json(200, {
    generatedAt: new Date().toISOString(),
    period: period,
    page: pageFilter,
    truncated: records.length >= MAX_RECORDS,
    totals: totals,
    // Cliques na Amazon divididos pelas visualizações do MESMO período; null quando não há visualizações.
    exitRate: exitRate,
    opprefByEvent: attribution,
    byDay: byDay,
    recent: recent,
    comparison: comparisonRows,
  })
})
