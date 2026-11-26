import pb from '@/lib/pocketbase/client'

// Estatísticas do painel administrativo. Rota protegida no servidor (token + is_admin).
export type AdsStatsPeriod = 'today' | '7d' | '30d' | 'all'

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

export interface AdsStats {
  generatedAt: string
  period: AdsStatsPeriod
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
}

export const PERIOD_OPTIONS: { value: AdsStatsPeriod; label: string }[] = [
  { value: 'today', label: 'Hoje' },
  { value: '7d', label: 'Últimos 7 dias' },
  { value: '30d', label: 'Últimos 30 dias' },
  { value: 'all', label: 'Todo o período' },
]

export async function fetchAdsStats(period: AdsStatsPeriod = 'all'): Promise<AdsStats> {
  return pb.send<AdsStats>(`/backend/v1/ads-stats?period=${period}`, { method: 'GET' })
}
