migrate(
  (app) => {
    const collection = new Collection({
      name: 'ads_events',
      type: 'base',
      // Todas as regras fechadas: somente superusuário e o hook do servidor leem/gravam.
      listRule: null,
      viewRule: null,
      createRule: null,
      updateRule: null,
      deleteRule: null,
      fields: [
        { name: 'event_id', type: 'text', required: true, min: 1, max: 300 },
        { name: 'event_name', type: 'text', required: true, max: 64 },
        { name: 'oppref', type: 'text', max: 300 },
        { name: 'source_url', type: 'text', max: 500 },
        { name: 'session_id', type: 'text', max: 200 },
        { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
        { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
      ],
      indexes: [
        'CREATE UNIQUE INDEX idx_ads_events_event_id ON ads_events (event_id)',
        'CREATE INDEX idx_ads_events_created ON ads_events (created)',
      ],
    })
    app.save(collection)
  },
  (app) => {
    const collection = app.findCollectionByNameOrId('ads_events')
    app.delete(collection)
  },
)
