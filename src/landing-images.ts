// Mapa dos 10 assets originais da pasta do Drive da usuária.
// Cada imagem é resolvida primeiro do arquivo LOCAL (public/imagens, baixado
// pelo script `npm run download:imagens`) e, na ausência dele, do PROXY no
// backend (`/backend/v1/landing-imagem`, hook pocketbase/hooks/landing_imagem.js),
// que busca do Drive e serve os bytes pelo próprio site.
// Nenhum placeholder é usado em nenhuma hipótese.

export interface LandingImage {
  /** Caminho do arquivo local, servido de public/ */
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
  sirinHero: {
    local: '/imagens/elegancia-sob-a-chuva-noturna.png',
    drive: D('sirinHero'),
    alt: 'Sirin Wongsakul, elegante sob a chuva noturna em Chiang Rai',
  },
  lobby: {
    local: '/imagens/lobby-luxuoso-golden-teak.png',
    drive: D('lobby'),
    alt: 'Lobby luxuoso do hotel Golden Teak em teka dourada',
  },
  corredorTemplo: {
    local: '/imagens/corredor-hotel-templo-dourado.png',
    drive: D('corredorTemplo'),
    alt: 'Corredor de hotel com vista para templo dourado',
  },
  escritorio: {
    local: '/imagens/escritorio-executivo-dourado.png',
    drive: D('escritorio'),
    alt: 'Escritório executivo dourado com decoração oriental',
  },
  livroHospedes: {
    local: '/imagens/corredor-vintage-livro-hospedes.png',
    drive: D('livroHospedes'),
    alt: 'Corredor vintage com livro de hóspedes aberto',
  },
  sirinJanela: {
    local: '/imagens/mulher-contemplativa-janela-chuvosa.webp',
    drive: D('sirinJanela'),
    alt: 'Sirin contemplativa diante de uma janela chuvosa',
  },
  documentos: {
    local: '/imagens/documentos-segredos-lamparina.png',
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
    local: '/imagens/capa-oficial.jpg',
    drive: D('capa'),
    alt: 'Capa oficial do livro Psicopata — Dinastia em Risco',
  },
} satisfies Record<string, LandingImage>

export type LandingImageKey = keyof typeof LANDING_IMAGES
