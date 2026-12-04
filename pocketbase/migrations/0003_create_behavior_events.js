// Eventos INTERNOS de comportamento da landing (separados de ads_events).
// Aditiva: não altera nem apaga dados existentes. Reversível (down remove só esta collection).
// Retenção: nenhum dado é apagado automaticamente; qualquer rotina de limpeza depende de aprovação da usuária.
migrate(
  (app) => {
    const collection = new Collection({
      name: 'behavior_events',
      type: 'base',
      // Todas as regras fechadas: sem leitura nem escrita pelo navegador. Só o servidor (hooks) acessa.
      listRule: null,
      viewRule: null,
      createRule: null,
      updateRule: null,
      deleteRule: null,
      fields: [
        { name: 'event_id', type: 'text', required: true, min: 8, max: 100 },
        { name: 'session_id', type: 'text', required: true, min: 8, max: 100 },
        { name: 'event_name', type: 'text', required: true, max: 40 },
        { name: 'element_id', type: 'text', max: 60 },
        { name: 'element_label', type: 'text', max: 120 },
        { name: 'scroll_depth', type: 'number', min: 0, max: 100 },
        { name: 'oppref', type: 'text', max: 300 },
        { name: 'page_path', type: 'text', required: true, max: 300 },
        { name: 'event_timestamp', type: 'date', required: true },
        { name: 'details', type: 'json', maxSize: 2000 },
        { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
      ],
      indexes: [
        'CREATE UNIQUE INDEX idx_behavior_events_event_id ON behavior_events (event_id)',
        'CREATE INDEX idx_behavior_events_session ON behavior_events (session_id, event_timestamp)',
        'CREATE INDEX idx_behavior_events_name ON behavior_events (event_name)',
        'CREATE INDEX idx_behavior_events_timestamp ON behavior_events (event_timestamp)',
        'CREATE INDEX idx_behavior_events_oppref ON behavior_events (oppref)',
      ],
    })
    app.save(collection)
  },
  (app) => {
    const collection = app.findCollectionByNameOrId('behavior_events')
    app.delete(collection)
  },
)
