import pb from '@/lib/pocketbase/client'

// Estatísticas do painel administrativo. Rota protegida no servidor (token + is_admin).
export interface AdsStatsDay {
  day: string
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
  truncated: boolean
  totals: {
    page_viewed: number
    contents_viewed: number
    amazon_outbound_click: number
  }
  clickRate: number | null
  oppref: { with: number; without: number }
  byDay: AdsStatsDay[]
  recent: AdsStatsRecent[]
}

export async function fetchAdsStats(): Promise<AdsStats> {
  return pb.send<AdsStats>('/backend/v1/ads-stats', { method: 'GET' })
}
