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
    $http.send({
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
  } catch (err) {
    console.error('Failed to forward ads-event to OpenAI:', err)
  }

  return c.noContent(204)
})
