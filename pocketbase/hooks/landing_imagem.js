// PocketBase hook: proxy de imagens da landing page.
// GET /backend/v1/landing-imagem?name=<chave>
//
// A pasta public/imagens não pode ser preenchida neste ambiente (escrita de
// binários bloqueada) e links diretos do Google Drive não carregam no
// navegador da visitante. Este hook é a fonte das imagens: baixa o arquivo do
// Drive, valida os magic bytes e devolve os bytes com o Content-Type correto,
// servidos pelo próprio backend. Cache em memória para não baixar do Drive a
// cada request.
//
// IMPORTANTE (escopo do JSVM): nenhum símbolo top-level é referenciado dentro
// do callback — todo o estado (mapa de imagens, cache) vive no próprio handler.

routerAdd('GET', '/backend/v1/landing-imagem', (c) => {
  const IMAGES = {
    sirinHero: '1sHhEU9Doqb83-koxe_biyqtON2Vw0dBm',
    lobby: '1y1U_PX3uEGFsvZcEZjyJeFkJUCTW4GSl',
    corredorTemplo: '1GKXZFH1kbyP2jEbumxlrnatk_vHxx6u_',
    escritorio: '1BsMHqvxPfM9wTZ_uf8dYu5MQ6zdEMNAC',
    livroHospedes: '1c-sB-NFa8pmoPet4648EduFgspmXca5u',
    sirinJanela: '1_9mitNgu3EhzYD_kV6oWoW4gvkxtc_9k',
    documentos: '1Qklz2fIg-mJumUFJonrZudjV6hwP3YfZ',
    chegadaCarter: '1V53dZjWEpQbiOggaGhRwGSiIi8HAjT4d',
    chaOrquideas: '1eajmpngOgxzGMTRs7s66HOmeBpWqjVVr',
    capa: '1QAHZtGLdNqjGvH0WTcu4gprFGDdlReNb',
  }

  // Cache em memória por processo, guardado no store do app para sobreviver
  // entre requests: nome -> { bytes, contentType }.
  const CACHE_KEY = 'landing_imagem_cache'
  let cache
  try {
    cache = $app.store(CACHE_KEY)
  } catch (_) {
    $app.store(CACHE_KEY, {})
    cache = $app.store(CACHE_KEY)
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

  // 1) Cache: serve os bytes já baixados, sem tocar no Drive.
  let cached = null
  try {
    cached = cache.data ? cache.data[name] : null
  } catch (cacheErr) {
    console.log(
      'landing-imagem cache read exception name=' +
        name +
        ' err=' +
        (cacheErr && cacheErr.message ? cacheErr.message : String(cacheErr)),
    )
  }
  if (cached && cached.bytes && cached.bytes.length) {
    return c.blob(200, cached.bytes, cached.contentType)
  }

  // 2) Drive: baixa o arquivo.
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
    bytes = res.body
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

  // 4) Cache write.
  try {
    cache.data[name] = { bytes: bytes, contentType: contentType }
  } catch (storeErr) {
    console.log(
      'landing-imagem cache write exception name=' +
        name +
        ' err=' +
        (storeErr && storeErr.message ? storeErr.message : String(storeErr)),
    )
  }

  console.log(`landing-imagem served name=${name} bytes=${bytes.length} type=${contentType}`)

  // 5) Serve os bytes. O corpo vai como string binária (1 byte = 1 char),
  //    construção que o JSVM aceita sem converter undefined/null.
  let binary = ''
  const CHUNK = 8192
  for (let i = 0; i < bytes.length; i += CHUNK) {
    binary += String.fromCharCode.apply(null, bytes.slice(i, i + CHUNK))
  }
  return c.blob(200, binary, contentType)
})
