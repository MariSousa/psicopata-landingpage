// Mapa dos 10 assets originais da pasta do Drive da usuária.
// Cada imagem é resolvida primeiro do arquivo LOCAL (public/imagens, baixado
// pelo script `npm run download:imagens`) e, na ausência dele, do PROXY no
// backend (`/backend/v1/landing-imagem`, hook pocketbase/hooks/landing_imagem.js),
// que busca do Drive e serve os bytes pelo próprio site.
// Nenhum placeholder é usado em nenhuma hipótese.

export interface LandingImage {
  /** Caminho do arquivo local, servido de public/ */
  local: string
  /** URL do arquivo original no Google Drive (fallback enquanto o local não existe) */
  drive: string
  /** Texto alternativo */
  alt: string
}

// Fallback: proxy no próprio backend (pocketbase/hooks/landing_imagem.js).
// O hook baixa o arquivo do Drive com os mesmos IDs, valida os magic bytes,
// cacheia em memória e serve os bytes com o Content-Type correto — o
// navegador da visitante nunca acessa o Drive diretamente.
const D = (id: string) =>
  `${import.meta.env.VITE_POCKETBASE_URL}/backend/v1/landing-imagem?id=${id}`

export const LANDING_IMAGES = {
  sirinHero: {
    local: '/imagens/elegancia-sob-a-chuva-noturna.png',
    drive: D('1sHhEU9Doqb83-koxe_biyqtON2Vw0dBm'),
    alt: 'Sirin Wongsakul, elegante sob a chuva noturna em Chiang Rai',
  },
  lobby: {
    local: '/imagens/lobby-luxuoso-golden-teak.png',
    drive: D('1y1U_PX3uEGFsvZcEZjyJeFkJUCTW4GSl'),
    alt: 'Lobby luxuoso do hotel Golden Teak em teka dourada',
  },
  corredorTemplo: {
    local: '/imagens/corredor-hotel-templo-dourado.png',
    drive: D('1GKXZFH1kbyP2jEbumxlrnatk_vHxx6u_'),
    alt: 'Corredor de hotel com vista para templo dourado',
  },
  escritorio: {
    local: '/imagens/escritorio-executivo-dourado.png',
    drive: D('1BsMHqvxPfM9wTZ_uf8dYu5MQ6zdEMNAC'),
    alt: 'Escritório executivo dourado com decoração oriental',
  },
  livroHospedes: {
    local: '/imagens/corredor-vintage-livro-hospedes.png',
    drive: D('1c-sB-NFa8pmoPet4648EduFgspmXca5u'),
    alt: 'Corredor vintage com livro de hóspedes aberto',
  },
  sirinJanela: {
    local: '/imagens/mulher-contemplativa-janela-chuvosa.webp',
    drive: D('1_9mitNgu3EhzYD_kV6oWoW4gvkxtc_9k'),
    alt: 'Sirin contemplativa diante de uma janela chuvosa',
  },
  documentos: {
    local: '/imagens/documentos-segredos-lamparina.png',
    drive: D('1Qklz2fIg-mJumUFJonrZudjV6hwP3YfZ'),
    alt: 'Documentos e segredos iluminados por uma lamparina',
  },
  chegadaCarter: {
    local: '/imagens/entrada-tropical-pos-chuva.webp',
    drive: D('1V53dZjWEpQbiOggaGhRwGSiIi8HAjT4d'),
    alt: 'Entrada tropical iluminada após a chuva, por onde Carter chega',
  },
  chaOrquideas: {
    local: '/imagens/cha-elegante-orquideas-vermelhas.webp',
    drive: D('1eajmpngOgxzGMTRs7s66HOmeBpWqjVVr'),
    alt: 'Mesa de chá elegante com orquídeas vermelhas',
  },
  capa: {
    local: '/imagens/capa-oficial.jpg',
    drive: D('1QAHZtGLdNqjGvH0WTcu4gprFGDdlReNb'),
    alt: 'Capa oficial do livro Psicopata — Dinastia em Risco',
  },
} satisfies Record<string, LandingImage>

export type LandingImageKey = keyof typeof LANDING_IMAGES
