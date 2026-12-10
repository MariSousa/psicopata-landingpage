// Migration 0008: invalida o cache do hero (chave "sirinHero").
//
// O fileId do Drive da chave sirinHero mudou para
// 1s8q6zh7Y7n82y0IVzVGzeMXwu6x0PBc9 (hook já atualizado). O registro em
// landing_image_cache guarda a foto antiga (~2 MB PNG, regravado em
// 2026-12-05), então o hook serviria a imagem velha. Removemos apenas o
// registro dessa chave: na próxima request o hook baixa a nova foto e grava
// um registro novo. Idempotente: se o registro não existe (banco vazio ou
// já invalidado), não faz nada — findFirstRecordByFilter sem resultado
// apenas devolve null. Nenhuma outra chave é tocada.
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
