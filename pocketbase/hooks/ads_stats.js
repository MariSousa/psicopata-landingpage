// PocketBase hook: private statistics for the admin panel (/admin).
// GET /backend/v1/ads-stats — requires a users token whose record has is_admin = true.
// Checked server-side on every request; ads_events itself has no public API rules.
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

  const records = $app.findRecordsByFilter('ads_events', "id != ''", '-created', MAX_RECORDS, 0)

  const totals = { page_viewed: 0, contents_viewed: 0, amazon_outbound_click: 0 }
  const dayMap = {}
  const recent = []
  let withOppref = 0
  let withoutOppref = 0

  records.forEach((r, i) => {
    const name = r.getString('event_name')
    const created = r.getString('created')
    const oppref = r.getString('oppref')
    const day = created.slice(0, 10)

    if (EVENTS.indexOf(name) !== -1) {
      totals[name] += 1
      if (!dayMap[day]) {
        dayMap[day] = { day: day, page_viewed: 0, contents_viewed: 0, amazon_outbound_click: 0 }
      }
      dayMap[day][name] += 1
    }

    if (oppref) {
      withOppref += 1
    } else {
      withoutOppref += 1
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

  return c.json(200, {
    generatedAt: new Date().toISOString(),
    truncated: records.length >= MAX_RECORDS,
    totals: totals,
    // contents_viewed só existe no Pixel; o backend ainda não recebe esse evento (zero até lá).
    clickRate: totals.page_viewed > 0 ? totals.amazon_outbound_click / totals.page_viewed : null,
    oppref: { with: withOppref, without: withoutOppref },
    byDay: byDay,
    recent: recent,
  })
})
