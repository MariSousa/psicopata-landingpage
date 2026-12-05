// Migration 0009: invalida o cache da dobra "janela" (chave "sirinJanela").
//
// O fileId do Drive da chave sirinJanela mudou para
// 1z6YavpATz7UyHjF4FP9GxAtpOxm5yDvB (hook e landing-images já atualizados).
// O registro em landing_image_cache guarda a foto antiga, e a collection não
// guarda o fileId de origem, então o hook serviria a imagem velha. Removemos
// apenas o registro dessa chave: na próxima request o hook baixa a nova foto
// e grava um registro novo. Idempotente: se o registro não existe, não faz
// nada. Nenhuma outra chave é tocada.
migrate(
  (app) => {
    let rec = null
    try {
      rec = app.findFirstRecordByFilter('landing_image_cache', "chave = 'sirinJanela'")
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
