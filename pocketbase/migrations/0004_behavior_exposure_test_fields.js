// Migração 0004 — ADITIVA. Campos novos para a etapa 2 do rastreamento
// comportamental, sem tocar em dados ou campos existentes:
//  - visible_duration_ms: duração acumulada de exposição visual (ms) do
//    elemento (seção ou botão), medida com o mesmo threshold 0.35 e pausada
//    quando a aba fica oculta. Exposição visual, não leitura/atenção ocular.
//  - is_test: true em eventos de sessões marcadas como homologação
//    (?behavior_test=1). Sessão SEM oppref NUNCA é classificada como teste.
// Eventos novos (allow-list no hook behavior_event.js): scroll_direction_change,
// scroll_return_after_bottom, section_revisited, exposure_update.
// Reversível: down remove apenas os campos adicionados.
migrate(
  (app) => {
    const col = app.findCollectionByNameOrId('behavior_events')
    if (!col.fields.getByName('visible_duration_ms')) {
      col.fields.add(new NumberField({ name: 'visible_duration_ms', min: 0 }))
    }
    if (!col.fields.getByName('is_test')) {
      col.fields.add(new BoolField({ name: 'is_test' }))
    }
    col.addIndex('idx_behavior_events_is_test', false, 'is_test', '')
    app.save(col)
  },
  (app) => {
    const col = app.findCollectionByNameOrId('behavior_events')
    col.removeIndex('idx_behavior_events_is_test')
    ;['visible_duration_ms', 'is_test'].forEach((name) => {
      const f = col.fields.getByName(name)
      if (f) col.fields.remove(f)
    })
    app.save(col)
  },
)
