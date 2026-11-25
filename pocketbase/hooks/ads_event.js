// PocketBase hook: Conversions API for ChatGPT Ads
// Responds on POST /backend/v1/ads-event
routerAdd('POST', '/backend/v1/ads-event', (c) => {
  const secret = $os.getenv('OPENAI_CONVERSIONS_API_KEY')
  if (!secret) {
    return c.noContent(204)
  }

  let body = {}
  try {
    body = c.requestInfo().body || {}
  } catch (_) {
    return c.noContent(204)
  }

  const eventId = typeof body.event_id === 'string' ? body.event_id : ''
  const sourceUrl = typeof body.source_url === 'string' ? body.source_url : ''

  if (!eventId) {
    return c.noContent(204)
  }

  try {
    const res = $http.send({
      url: 'https://bzr.openai.com/v1/events?pid=VtZ7XnV961uCzroSC6VzLK',
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secret}`,
        'Content-Type': 'application/json',
      },
      data: JSON.stringify({
        validate_only: false,
        events: [
          {
            id: eventId,
            type: 'page_viewed',
            timestamp_ms: Date.now(),
            source_url: sourceUrl,
            action_source: 'web',
            data: {
              type: 'contents',
            },
          },
        ],
      }),
      timeout: 5,
    })

    // Server-side logging only: status + ok/not-ok + sanitized error message.
    // Never log the secret, auth headers, personal data or the full payload.
    const status = res && typeof res.statusCode === 'number' ? res.statusCode : 0
    const ok = status >= 200 && status < 300
    console.log(`openai conversions api status=${status} result=${ok ? 'aceita' : 'rejeitada'}`)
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
