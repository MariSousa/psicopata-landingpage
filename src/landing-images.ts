// Mapa dos 10 assets originais da pasta do Drive da usuária.
// As imagens otimizadas ficam locais em public/imagens; os originais baixados
// estão preservados em src/assets/drive-originals. O proxy continua como fallback.
// Nenhum placeholder é usado em nenhuma hipótese.

export interface LandingImage {
  /** Caminho otimizado do arquivo local, servido de public/ */
  local: string
  /** URL do proxy no backend com ?name=<chave> (fallback enquanto o local não existe) */
  drive: string
  /** Texto alternativo */
  alt: string
}

// Fallback: proxy no próprio backend (pocketbase/hooks/landing_imagem.js).
// O hook espera o parâmetro `name` com a CHAVE da imagem (ex.: name=capa,
// name=lobby): ele resolve o arquivo do Drive internamente, valida os magic
// bytes, cacheia em memória e serve os bytes com o Content-Type correto — o
// navegador da visitante nunca acessa o Drive diretamente.
const D = (name: string) =>
  `${import.meta.env.VITE_POCKETBASE_URL}/backend/v1/landing-imagem?name=${name}`

export const LANDING_IMAGES = {
  // Hero: aponta direto para o proxy (fileId novo do Drive). O arquivo local
  // antigo em public/imagens não é mais usado pelo hero.
  sirinHero: {
    local: D('sirinHero'),
    drive: D('sirinHero'),
    alt: 'Mulher elegante sentada em poltrona de couro escuro, de vestido preto e xale borgonha',
  },
  lobby: {
    local: '/imagens/lobby-luxuoso-golden-teak.webp',
    drive: D('lobby'),
    alt: 'Lobby luxuoso do hotel Golden Teak em teka dourada',
  },
  corredorTemplo: {
    local: '/imagens/corredor-hotel-templo-dourado.webp',
    drive: D('corredorTemplo'),
    alt: 'Corredor de hotel com vista para templo dourado',
  },
  escritorio: {
    local: '/imagens/escritorio-executivo-dourado.webp',
    drive: D('escritorio'),
    alt: 'Escritório executivo dourado com decoração oriental',
  },
  livroHospedes: {
    local: '/imagens/corredor-vintage-livro-hospedes.webp',
    drive: D('livroHospedes'),
    alt: 'Corredor vintage com livro de hóspedes aberto',
  },
  sirinJanela: {
    local: D('sirinJanela'),
    drive: D('sirinJanela'),
    alt: 'Sirin em retrato régio sob luz dourada',
  },
  documentos: {
    local: '/imagens/documentos-segredos-lamparina.webp',
    drive: D('documentos'),
    alt: 'Documentos e segredos iluminados por uma lamparina',
  },
  chegadaCarter: {
    local: '/imagens/entrada-tropical-pos-chuva.webp',
    drive: D('chegadaCarter'),
    alt: 'Entrada tropical iluminada após a chuva, por onde Carter chega',
  },
  chaOrquideas: {
    local: '/imagens/cha-elegante-orquideas-vermelhas.webp',
    drive: D('chaOrquideas'),
    alt: 'Mesa de chá elegante com orquídeas vermelhas',
  },
  capa: {
    local: '/imagens/capa-oficial.webp',
    drive: D('capa'),
    alt: 'Capa oficial do livro Psicopata — Dinastia em Risco',
  },
  // Segunda foto oficial da Sirin (seção 02 da /sirin): só existe via proxy
  // do backend (hook landing_imagem.js) — não há arquivo local em public/.
  sirinFoto2: {
    local: D('sirinFoto2'),
    drive: D('sirinFoto2'),
    alt: 'Segunda foto oficial de Sirin Wongsakul, herdeira do Hotel Golden Teak',
  },
} satisfies Record<string, LandingImage>

export type LandingImageKey = keyof typeof LANDING_IMAGES
