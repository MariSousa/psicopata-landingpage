import pb from '@/lib/pocketbase/client'

// Estatísticas do painel administrativo. Rota protegida no servidor (token + is_admin).
export type AdsStatsPeriod = 'today' | '7d' | '30d' | 'all'

// Filtro por página de origem (source_url gravado pelo hook ads_event).
export type AdsStatsPage = 'all' | 'home' | 'sirin'

export interface AdsStatsDay {
  day: string // YYYY-MM-DD, dia de America/Sao_Paulo
  page_viewed: number
  contents_viewed: number
  amazon_outbound_click: number
}

export interface AdsStatsRecent {
  event_name: string
  created: string
  oppref: string
  source_path: string
}

// Linha de uma única página (usada na comparação lado a lado).
export interface AdsStatsRow {
  page_viewed: number
  contents_viewed: number
  amazon_outbound_click: number
  // Cliques ÷ visualizações da MESMA página; null quando não há visualizações.
  exitRate: number | null
  opprefByEvent: {
    page_viewed: { with: number; without: number }
    amazon_outbound_click: { with: number; without: number }
  }
}

export interface AdsStats {
  generatedAt: string
  period: AdsStatsPeriod
  page: AdsStatsPage
  truncated: boolean
  totals: {
    page_viewed: number
    contents_viewed: number
    amazon_outbound_click: number
  }
  // Cliques na Amazon / visualizações de página do MESMO período; null quando não há visualizações.
  exitRate: number | null
  // Atribuição oppref separada por tipo de evento.
  opprefByEvent: {
    page_viewed: { with: number; without: number }
    amazon_outbound_click: { with: number; without: number }
  }
  byDay: AdsStatsDay[]
  recent: AdsStatsRecent[]
  // Comparação Principal vs Sirin, sempre presente, respeitando o período.
  comparison: {
    home: AdsStatsRow
    sirin: AdsStatsRow
  }
}

export const PERIOD_OPTIONS: { value: AdsStatsPeriod; label: string }[] = [
  { value: 'today', label: 'Hoje' },
  { value: '7d', label: 'Últimos 7 dias' },
  { value: '30d', label: 'Últimos 30 dias' },
  { value: 'all', label: 'Todo o período' },
]

export const PAGE_OPTIONS: { value: AdsStatsPage; label: string }[] = [
  { value: 'all', label: 'Todas as páginas' },
  { value: 'home', label: 'Página principal (/)' },
  { value: 'sirin', label: 'Página Sirin (/sirin)' },
]

export async function fetchAdsStats(
  period: AdsStatsPeriod = 'all',
  page: AdsStatsPage = 'all',
): Promise<AdsStats> {
  return pb.send<AdsStats>(`/backend/v1/ads-stats?period=${period}&page=${page}`, {
    method: 'GET',
  })
}
