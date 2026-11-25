// PocketBase hook: Conversions API for ChatGPT Ads
// Responds on POST /backend/v1/ads-event
routerAdd('POST', '/backend/v1/ads-event', (c) => {
  const secret = $os.getenv('OPENAI_CONVERSIONS_API_KEY')
  if (!secret) {
    console.log('discard reason=missing_secret')
    return c.noContent(204)
  }

  let body = {}
  try {
    body = c.requestInfo().body || {}
  } catch (_) {
    console.log('discard reason=body_parse_error')
    return c.noContent(204)
  }

  const eventId = typeof body.event_id === 'string' ? body.event_id : ''
  const sourceUrl = typeof body.source_url === 'string' ? body.source_url : ''
  // oppref is passed through as-is (opaque attribution id); never decoded or modified.
  const oppref = typeof body.oppref === 'string' && body.oppref.trim() !== '' ? body.oppref : ''

  // Explicit allow-list: the frontend cannot inject arbitrary event types.
  const ALLOWED_EVENTS = {
    page_viewed: {
      type: 'page_viewed',
      data: { type: 'contents' },
    },
    amazon_outbound_click: {
      type: 'custom',
      custom_event_name: 'amazon_outbound_click',
      data: { type: 'custom' },
    },
  }

  const eventName = typeof body.event_name === 'string' ? body.event_name : ''
  const spec = ALLOWED_EVENTS[eventName]

  if (!eventId) {
    console.log('discard reason=missing_event_id')
    return c.noContent(204)
  }
  if (!spec) {
    console.log(`discard reason=unknown_event_name name=${eventName || '(vazio)'}`)
    return c.noContent(204)
  }

  console.log(`event accepted for forwarding event=${eventName}`)

  try {
    const payload = {
      validate_only: false,
      events: [
        {
          id: eventId,
          type: spec.type,
          timestamp_ms: Date.now(),
          source_url: sourceUrl,
          action_source: 'web',
          data: spec.data,
        },
      ],
    }
    if (spec.custom_event_name) {
      payload.events[0].custom_event_name = spec.custom_event_name
    }
    if (oppref) {
      payload.events[0].oppref = oppref
    }

    const res = $http.send({
      url: 'https://bzr.openai.com/v1/events?pid=VtZ7XnV961uCzroSC6VzLK',
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secret}`,
        'Content-Type': 'application/json',
      },
      data: JSON.stringify(payload),
      timeout: 5,
    })

    // Server-side logging only: status + ok/not-ok + sanitized error message.
    // Never log the secret, auth headers, personal data or the full payload.
    const status = res && typeof res.statusCode === 'number' ? res.statusCode : 0
    const ok = status >= 200 && status < 300
    console.log(
      `openai conversions api event=${eventName} status=${status} result=${ok ? 'aceita' : 'rejeitada'}`,
    )
    if (!ok) {
      let errBody = ''
      try {
        if (res && Array.isArray(res.body)) {
          errBody = String.fromCharCode.apply(null, res.body)
        } else if (res && typeof res.raw === 'string') {
          errBody = res.raw
        }
      } catch (_) {
        errBody = ''
      }
      if (errBody.length > 300) {
        errBody = errBody.slice(0, 300)
      }
      errBody = errBody.replace(/Bearer\s+[A-Za-z0-9._\-]+/gi, '[REDACTED]')
      console.error(
        `openai conversions api error (truncated, sanitized): ${errBody || '(corpo vazio)'}`,
      )
    }
  } catch (err) {
    const msg = err && err.message ? String(err.message) : String(err)
    console.error(`openai conversions api transport failure (aceita=não): ${msg}`)
  }

  return c.noContent(204)
})
