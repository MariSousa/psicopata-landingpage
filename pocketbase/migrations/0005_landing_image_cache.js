// Migration 0005: collection de cache das imagens da landing page.
//
// A página / carrega suas 10 imagens do hook /backend/v1/landing-imagem?name=
// que hoje baixa cada arquivo do Google Drive a cada request (~1,5s por
// imagem por visitante). Esta collection guarda uma cópia de cada imagem no
// próprio banco: o hook serve do cache e só acessa o Drive no cache frio.
//
// Os bytes ficam num campo `file` (maxSelect 1) — é o único mecanismo binário
// da collection API e não depende de shell/upload externo: o hook grava o
// registro via API interna com bytes derivados da resposta do Drive.
// NÃO destrutiva: cria apenas esta collection; não toca em users nem nas
// coleções existentes (ads_events, behavior_events).
migrate(
  (app) => {
    // Idempotente: se já existe (apply repetido), sai sem mexer.
    try {
      app.findCollectionByNameOrId('landing_image_cache')
      return
    } catch (_) {}

    const collection = new Collection({
      name: 'landing_image_cache',
      type: 'base',
      // Sem acesso público pela API REST: o conteúdo é servido apenas pelo hook
      // (superuser interno). Regras fechadas.
      listRule: null,
      viewRule: null,
      createRule: null,
      updateRule: null,
      deleteRule: null,
      fields: [
        { name: 'chave', type: 'text', required: true, min: 1, max: 100 },
        {
          name: 'arquivo',
          type: 'file',
          maxSelect: 1,
          maxSize: 8388608,
          mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
        },
        { name: 'content_type', type: 'text', required: true, min: 1, max: 100 },
        { name: 'size', type: 'number', required: true, onlyInt: true, min: 1 },
        { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
        { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
      ],
      indexes: ['CREATE UNIQUE INDEX idx_landing_image_cache_chave ON landing_image_cache (chave)'],
    })
    app.save(collection)
  },
  (app) => {
    try {
      const collection = app.findCollectionByNameOrId('landing_image_cache')
      app.delete(collection)
    } catch (_) {}
  },
)
