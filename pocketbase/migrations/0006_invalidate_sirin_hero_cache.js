// Migration 0006: invalida o cache do hero (chave "sirinHero").
//
// O fileId do Drive da chave sirinHero foi trocado. Sem esta migration, o hook
// landing_imagem.js serviria a foto antiga guardada em landing_image_cache.
// Removemos só o registro dessa chave: na próxima request o hook baixa a nova
// imagem do Drive e grava um novo registro. Idempotente: se não há registro
// (banco vazio ou já removido), não faz nada. Nenhuma outra chave é tocada.
migrate(
  (app) => {
    let rec = null
    try {
      rec = app.findFirstRecordByFilter('landing_image_cache', "chave = 'sirinHero'")
    } catch (_) {
      rec = null
    }
    if (rec) {
      app.delete(rec)
    }
  },
  (app) => {
    // Sem reversão: o cache é regenerado sob demanda pelo hook.
  },
)
