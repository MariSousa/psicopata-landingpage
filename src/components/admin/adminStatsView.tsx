import type { AdsStatsRow } from '@/services/adsStats'

// Fuso America/Sao_Paulo: UTC-3, sem horário de verão.
export const BRT_OFFSET_MS = -3 * 60 * 60 * 1000

const BRT_DAY = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Sao_Paulo',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
})

const BRT_DAY_TIME = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Sao_Paulo',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

// PocketBase devolve "2026-01-01 12:00:00.000Z" (espaço, sem T).
function toMs(dateStr: string): number {
  return Date.parse(dateStr.replace(' ', 'T'))
}

/** "31/12/2025" — dia do registro em America/Sao_Paulo. */
export function formatDay(dateStr: string): string {
  const ms = toMs(dateStr)
  if (!Number.isFinite(ms)) return dateStr
  return BRT_DAY.format(new Date(ms + BRT_OFFSET_MS))
}

/** "31/12/2025 22:15" — data e hora em America/Sao_Paulo. */
export function formatDateTime(dateStr: string): string {
  const ms = toMs(dateStr)
  if (!Number.isFinite(ms)) return dateStr
  return BRT_DAY_TIME.format(new Date(ms))
}

export function formatPercent(value: number | null): string {
  if (value === null) return '—'
  return `${(value * 100).toFixed(1)}%`
}

/** Cartão de indicador reutilizável do painel. */
export function KpiCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-md border p-4">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-2xl font-semibold">{value}</dd>
    </div>
  )
}

/** Tabela de comparação lado a lado: Principal vs Sirin, por página. */
export function ComparisonTable({ home, sirin }: { home: AdsStatsRow; sirin: AdsStatsRow }) {
  const rows: { label: string; home: string; sirin: string }[] = [
    {
      label: 'Visualizações',
      home: String(home.page_viewed),
      sirin: String(sirin.page_viewed),
    },
    {
      label: 'Cliques Amazon',
      home: String(home.amazon_outbound_click),
      sirin: String(sirin.amazon_outbound_click),
    },
    {
      label: 'Taxa de saída',
      home: formatPercent(home.exitRate),
      sirin: formatPercent(sirin.exitRate),
    },
    {
      label: 'Cliques com oppref',
      home: String(home.opprefByEvent.amazon_outbound_click.with),
      sirin: String(sirin.opprefByEvent.amazon_outbound_click.with),
    },
    {
      label: 'Cliques sem oppref',
      home: String(home.opprefByEvent.amazon_outbound_click.without),
      sirin: String(sirin.opprefByEvent.amazon_outbound_click.without),
    },
  ]

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <caption className="sr-only">
          Comparação entre a página principal (/) e a página Sirin (/sirin), no período selecionado
        </caption>
        <thead>
          <tr className="border-b text-left">
            <th scope="col" className="py-2 pr-4">
              Indicador
            </th>
            <th scope="col" className="py-2 pr-4">
              Principal (/)
            </th>
            <th scope="col" className="py-2 pr-4">
              Sirin (/sirin)
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b">
              <th scope="row" className="py-2 pr-4 text-left font-normal">
                {r.label}
              </th>
              <td className="py-2 pr-4">{r.home}</td>
              <td className="py-2 pr-4">{r.sirin}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
