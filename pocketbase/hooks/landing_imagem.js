// PocketBase hook: proxy de imagens da landing page.
// GET /backend/v1/landing-imagem?name=<chave>
//
// A pasta public/imagens não pode ser preenchida neste ambiente (escrita de
// binários bloqueada) e links diretos do Google Drive não carregam no
// navegador da visitante. Este hook é a fonte das imagens.
//
// Fluxo (desde 0.0.38): primeiro procura a imagem na collection
// landing_image_cache (migration 0005, campo file "arquivo"). Hit: serve os
// bytes direto do banco, sem nenhuma chamada ao Drive (~1,5s economizados por
// request). Miss: baixa do Drive, valida magic bytes, grava o registro no
// cache (falha de gravação é tolerada — a resposta nunca quebra por causa do
// cache) e serve. O cache antigo via $app.store não existe mais (limitação da
// JSVM: "Cannot convert undefined or null to object" — não usar para isso).
//
// IMPORTANTE (escopo do JSVM): nenhum símbolo top-level é referenciado dentro
// do callback — todo o estado (mapa de imagens, cache) vive no próprio handler.

routerAdd('GET', '/backend/v1/landing-imagem', (c) => {
  const IMAGES = {
    sirinHero: '1s8q6zh7Y7n82y0IVzVGzeMXwu6x0PBc9',
    lobby: '1y1U_PX3uEGFsvZcEZjyJeFkJUCTW4GSl',
    corredorTemplo: '1GKXZFH1kbyP2jEbumxlrnatk_vHxx6u_',
    escritorio: '1BsMHqvxPfM9wTZ_uf8dYu5MQ6zdEMNAC',
    livroHospedes: '1c-sB-NFa8pmoPet4648EduFgspmXca5u',
    sirinJanela: '1z6YavpATz7UyHjF4FP9GxAtpOxm5yDvB',
    documentos: '1Qklz2fIg-mJumUFJonrZudjV6hwP3YfZ',
    chegadaCarter: '1V53dZjWEpQbiOggaGhRwGSiIi8HAjT4d',
    chaOrquideas: '1eajmpngOgxzGMTRs7s66HOmeBpWqjVVr',
    capa: '1QAHZtGLdNqjGvH0WTcu4gprFGDdlReNb',
    // Landing /sirin (experimento A/B): imagem oficial da personagem Sirin.
    sirinLp: '1trHwLA7PAsAKpT8rPuvIqLutY_LUBSnd',
    // Segunda foto oficial da Sirin (seção 02 "Quem é Sirin Wongsakul?").
    sirinFoto2: '1kUhRYely86QZYlmdIXubT89laigW1ZQO',
  }

  let name = ''
  try {
    const qi = c.requestInfo().query || {}
    name = typeof qi.name === 'string' ? qi.name.trim() : ''
  } catch (_) {
    name = ''
  }
  if (!name || !Object.prototype.hasOwnProperty.call(IMAGES, name)) {
    throw new NotFoundError('imagem não encontrada')
  }

  // 1) Cache: serve direto do banco quando o registro existe.
  try {
    let rec = null
    try {
      rec = $app.findFirstRecordByFilter('landing_image_cache', 'chave = "' + name + '"')
    } catch (_) {
      rec = null
    }
    if (rec) {
      const filename = rec.getString('arquivo')
      if (filename) {
        let bytes = null
        let fsys = null
        let reader = null
        try {
          fsys = $app.newFilesystem()
          reader = fsys.getReader(rec.baseFilesPath() + '/' + filename)
          bytes = toBytes(reader)
        } finally {
          try {
            if (reader) reader.close()
          } catch (_) {}
          try {
            if (fsys) fsys.close()
          } catch (_) {}
        }
        if (bytes && bytes.length) {
          console.log('landing-imagem cache-hit ' + name + ' bytes=' + bytes.length)
          try {
            c.response().header().set('Cache-Control', 'public, max-age=604800, immutable')
          } catch (_) {}
          return c.blob(200, rec.getString('content_type'), bytes)
        }
        console.log('landing-imagem cache read vazia name=' + name + ' — cai no miss')
      }
    }
  } catch (cacheErr) {
    console.log(
      'landing-imagem cache read exception name=' +
        name +
        ' err=' +
        (cacheErr && cacheErr.message ? cacheErr.message : String(cacheErr)),
    )
  }

  console.log('landing-imagem cache-miss ' + name)

  // 2) Miss: baixa do Drive.
  let bytes = null
  try {
    const res = $http.send({
      url: 'https://drive.usercontent.google.com/download?id=' + IMAGES[name] + '&export=download',
      method: 'GET',
      headers: {},
      timeout: 30,
    })
    const status = res && typeof res.statusCode === 'number' ? res.statusCode : 0
    if (status !== 200 || !res.body || !res.body.length) {
      console.log(`landing-imagem drive fetch failed name=${name} status=${status}`)
      throw new NotFoundError('imagem indisponível')
    }
    // Array de números simples: formato aceito por c.blob e por
    // $filesystem.fileFromBytes no JSVM.
    bytes = Array.from(res.body)
  } catch (fetchErr) {
    if (fetchErr instanceof NotFoundError) throw fetchErr
    console.log(
      'landing-imagem fetch exception name=' +
        name +
        ' err=' +
        (fetchErr && fetchErr.message ? fetchErr.message : String(fetchErr)),
    )
    throw new NotFoundError('imagem indisponível')
  }

  // 3) Valida magic bytes: JPEG FFD8FF, PNG 89504E47…, WEBP RIFF…WEBP.
  let contentType = ''
  try {
    if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
      contentType = 'image/jpeg'
    } else if (
      bytes.length >= 8 &&
      bytes[0] === 0x89 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x4e &&
      bytes[3] === 0x47 &&
      bytes[4] === 0x0d &&
      bytes[5] === 0x0a &&
      bytes[6] === 0x1a &&
      bytes[7] === 0x0a
    ) {
      contentType = 'image/png'
    } else if (
      bytes.length >= 12 &&
      bytes[0] === 0x52 &&
      bytes[1] === 0x49 &&
      bytes[2] === 0x46 &&
      bytes[3] === 0x46 &&
      bytes[8] === 0x57 &&
      bytes[9] === 0x45 &&
      bytes[10] === 0x42 &&
      bytes[11] === 0x50
    ) {
      contentType = 'image/webp'
    }
  } catch (magicErr) {
    console.log(
      'landing-imagem magic exception name=' +
        name +
        ' err=' +
        (magicErr && magicErr.message ? magicErr.message : String(magicErr)),
    )
    throw new NotFoundError('imagem indisponível')
  }

  if (!contentType) {
    console.log(`landing-imagem invalid magic bytes name=${name} len=${bytes.length}`)
    throw new NotFoundError('imagem indisponível')
  }

  // 4) Grava o registro no cache (tolerante: falha não quebra a resposta).
  try {
    const ext =
      contentType === 'image/jpeg' ? '.jpg' : contentType === 'image/png' ? '.png' : '.webp'
    const col = $app.findCollectionByNameOrId('landing_image_cache')
    const rec = new Record(col)
    rec.set('chave', name)
    rec.set('arquivo', $filesystem.fileFromBytes(bytes, name + ext))
    rec.set('content_type', contentType)
    rec.set('size', bytes.length)
    $app.save(rec)
    console.log('landing-imagem cache-stored name=' + name + ' bytes=' + bytes.length)
  } catch (storeErr) {
    console.log(
      'landing-imagem cache write exception name=' +
        name +
        ' err=' +
        (storeErr && storeErr.message ? storeErr.message : String(storeErr)),
    )
  }

  console.log(`landing-imagem served name=${name} bytes=${bytes.length} type=${contentType}`)

  // 5) Serve os bytes: c.blob(status, contentType, bytes). Cache-Control
  // reduz inclusive os hits no banco em recargas do navegador.
  try {
    c.response().header().set('Cache-Control', 'public, max-age=604800, immutable')
  } catch (_) {}
  return c.blob(200, contentType, bytes)
})
