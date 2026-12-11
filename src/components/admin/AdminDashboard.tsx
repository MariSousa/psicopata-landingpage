import { useEffect, useState } from 'react'
import {
  fetchAdsStats,
  PAGE_OPTIONS,
  PERIOD_OPTIONS,
  type AdsStats,
  type AdsStatsPage,
  type AdsStatsPeriod,
} from '@/services/adsStats'
import pb from '@/lib/pocketbase/client'
import { Button } from '@/components/ui/button'

const EVENT_LABELS: Record<string, string> = {
  page_viewed: 'Visualizações',
  contents_viewed: 'Conteúdo visualizado',
  amazon_outbound_click: 'Cliques Amazon',
}

const PERIOD_LABELS: Record<AdsStatsPeriod, string> = {
  today: 'Hoje',
  '7d': 'Últimos 7 dias',
  '30d': 'Últimos 30 dias',
  all: 'Todo o período',
}

// PocketBase devolve "2026-01-01 12:00:00.000Z" (espaço, sem T).
function toMs(dateStr: string): number {
  return Date.parse(dateStr.replace(' ', 'T'))
}

/** "31/12/2025" — dia do registro em America/Sao_Paulo. */
function formatDay(dateStr: string): string {
  const ms = toMs(dateStr)
  if (!Number.isFinite(ms)) return dateStr
  return BRT_DAY.format(new Date(ms + BRT_OFFSET_MS))
}

/** "31/12/2025 22:15" — data e hora em America/Sao_Paulo. */
function formatDateTime(dateStr: string): string {
  const ms = toMs(dateStr)
  if (!Number.isFinite(ms)) return dateStr
  return BRT_DAY_TIME.format(new Date(ms))
}

function formatPercent(value: number | null): string {
  if (value === null) return '—'
  return `${(value * 100).toFixed(1)}%`
}

// Fuso America/Sao_Paulo: UTC-3, sem horário de verão.
const BRT_OFFSET_MS = -3 * 60 * 60 * 1000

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

export default function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [stats, setStats] = useState<AdsStats | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [period, setPeriod] = useState<AdsStatsPeriod>('all')
  const [page, setPage] = useState<AdsStatsPage>('all')

  async function load(currentPeriod: AdsStatsPeriod, currentPage: AdsStatsPage) {
    setLoading(true)
    setError('')
    try {
      setStats(await fetchAdsStats(currentPeriod, currentPage))
    } catch (err) {
      const status = (err as { status?: number })?.status
      if (status === 401 || status === 403) {
        pb.authStore.clear()
        onLogout()
        return
      }
      setError('Não foi possível carregar as estatísticas.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void load('all', 'all')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function handlePeriodChange(next: AdsStatsPeriod) {
    setPeriod(next)
    void load(next, page)
  }

  function handlePageChange(next: AdsStatsPage) {
    setPage(next)
    void load(period, next)
  }

  function handleLogout() {
    pb.authStore.clear()
    onLogout()
  }

  const pageOptions = PAGE_OPTIONS

  return (
    <div className="mx-auto w-full max-w-4xl p-6 flex flex-col gap-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Painel administrativo</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => void load(period, page)} disabled={loading}>
            Atualizar
          </Button>
          <Button variant="ghost" onClick={handleLogout}>
            Sair
          </Button>
        </div>
      </header>

      {loading && !stats && <p role="status">Carregando estatísticas…</p>}
      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}

      {stats && (
        <>
          <section aria-labelledby="periodo" className="flex flex-col gap-3">
            <h2 id="periodo" className="text-lg font-semibold">
              Período e página
            </h2>
            <div role="group" aria-label="Selecionar período" className="flex flex-wrap gap-2">
              {PERIOD_OPTIONS.map((opt) => (
                <Button
                  key={opt.value}
                  variant={period === opt.value ? 'default' : 'outline'}
                  size="sm"
                  aria-pressed={period === opt.value}
                  onClick={() => handlePeriodChange(opt.value)}
                >
                  {opt.label}
                </Button>
              ))}
            </div>
            <div role="group" aria-label="Selecionar página" className="flex flex-wrap gap-2">
              {pageOptions.map((opt) => (
                <Button
                  key={opt.value}
                  variant={page === opt.value ? 'default' : 'outline'}
                  size="sm"
                  aria-pressed={page === opt.value}
                  onClick={() => handlePageChange(opt.value)}
                >
                  {opt.label}
                </Button>
              ))}
            </div>
            {stats.truncated && (
              <p
                role="alert"
                className="rounded-md border border-amber-600/40 bg-amber-500/10 px-4 py-2 text-sm text-amber-700 dark:text-amber-400"
              >
                Os indicadores consideram apenas os 5.000 registros mais recentes.
              </p>
            )}
          </section>

          <section aria-labelledby="totais" className="flex flex-col gap-3">
            <h2 id="totais" className="text-lg font-semibold">
              Totais
            </h2>
            <p className="text-sm text-muted-foreground">
              Exibindo: {PERIOD_LABELS[stats.period]} ·{' '}
              {pageOptions.find((o) => o.value === page)?.label}
            </p>
            <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {Object.keys(EVENT_LABELS).map((key) => (
                <div key={key} className="rounded-md border p-4">
                  <dt className="text-sm text-muted-foreground">{EVENT_LABELS[key]}</dt>
                  <dd className="text-2xl font-semibold">
                    {stats.totals[key as keyof AdsStats['totals']]}
                  </dd>
                </div>
              ))}
              <div className="rounded-md border p-4">
                <dt className="text-sm text-muted-foreground">Taxa de saída para Amazon</dt>
                <dd className="text-2xl font-semibold">{formatPercent(stats.exitRate)}</dd>
              </div>
            </dl>
            <p className="text-sm text-muted-foreground">
              Cliques na Amazon ÷ visualizações de página do mesmo período
              {page !== 'all' ? ' desta página.' : ', somando as duas páginas.'}
            </p>
            <p className="text-sm text-muted-foreground">
              Essa métrica representa cliques no link da Amazon, não compras confirmadas.
            </p>
          </section>

          <section aria-labelledby="oppref" className="flex flex-col gap-3">
            <h2 id="oppref" className="text-lg font-semibold">
              Atribuição (oppref)
            </h2>
            <dl className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-md border p-4">
                <dt className="text-sm text-muted-foreground">Visualizações com oppref</dt>
                <dd className="text-2xl font-semibold">{stats.opprefByEvent.page_viewed.with}</dd>
              </div>
              <div className="rounded-md border p-4">
                <dt className="text-sm text-muted-foreground">Visualizações sem oppref</dt>
                <dd className="text-2xl font-semibold">
                  {stats.opprefByEvent.page_viewed.without}
                </dd>
              </div>
              <div className="rounded-md border p-4">
                <dt className="text-sm text-muted-foreground">Cliques na Amazon com oppref</dt>
                <dd className="text-2xl font-semibold">
                  {stats.opprefByEvent.amazon_outbound_click.with}
                </dd>
              </div>
              <div className="rounded-md border p-4">
                <dt className="text-sm text-muted-foreground">Cliques na Amazon sem oppref</dt>
                <dd className="text-2xl font-semibold">
                  {stats.opprefByEvent.amazon_outbound_click.without}
                </dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="comparacao" className="flex flex-col gap-3">
            <h2 id="comparacao" className="text-lg font-semibold">
              Comparação entre páginas
            </h2>
            <p className="text-sm text-muted-foreground">
              Calculada por página, respeitando o período selecionado. A taxa de saída de cada
              coluna divide os cliques da página pelas visualizações da mesma página.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <caption className="sr-only">
                  Comparação entre a página principal e a página Sirin,{' '}
                  {PERIOD_LABELS[stats.period]}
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
                  <ComparisonRow
                    label="Visualizações"
                    home={stats.comparison.home.page_viewed}
                    sirin={stats.comparison.sirin.page_viewed}
                  />
                  <ComparisonRow
                    label="Cliques Amazon"
                    home={stats.comparison.home.amazon_outbound_click}
                    sirin={stats.comparison.sirin.amazon_outbound_click}
                  />
                  <ComparisonRow
                    label="Taxa de saída"
                    home={formatPercent(stats.comparison.home.exitRate)}
                    sirin={formatPercent(stats.comparison.sirin.exitRate)}
                  />
                  <ComparisonRow
                    label="Cliques com oppref"
                    home={stats.comparison.home.opprefByEvent.amazon_outbound_click.with}
                    sirin={stats.comparison.sirin.opprefByEvent.amazon_outbound_click.with}
                  />
                  <ComparisonRow
                    label="Cliques sem oppref"
                    home={stats.comparison.home.opprefByEvent.amazon_outbound_click.without}
                    sirin={stats.comparison.sirin.opprefByEvent.amazon_outbound_click.without}
                  />
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="dias" className="flex flex-col gap-3">
            <h2 id="dias" className="text-lg font-semibold">
              Por dia
            </h2>
            {stats.byDay.length === 0 ? (
              <p className="text-muted-foreground">Nenhum evento registrado ainda.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <caption className="sr-only">
                    Eventos por dia (fuso America/Sao_Paulo), {PERIOD_LABELS[stats.period]}
                  </caption>
                  <thead>
                    <tr className="border-b text-left">
                      <th scope="col" className="py-2 pr-4">
                        Dia
                      </th>
                      <th scope="col" className="py-2 pr-4">
                        Visualizações
                      </th>
                      <th scope="col" className="py-2 pr-4">
                        Conteúdo
                      </th>
                      <th scope="col" className="py-2 pr-4">
                        Cliques Amazon
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.byDay.map((d) => (
                      <tr key={d.day} className="border-b">
                        <th scope="row" className="py-2 pr-4 text-left font-normal">
                          {formatDay(`${d.day} 12:00:00.000Z`)}
                        </th>
                        <td className="py-2 pr-4">{d.page_viewed}</td>
                        <td className="py-2 pr-4">{d.contents_viewed}</td>
                        <td className="py-2 pr-4">{d.amazon_outbound_click}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section aria-labelledby="recentes" className="flex flex-col gap-3">
            <h2 id="recentes" className="text-lg font-semibold">
              Eventos recentes
            </h2>
            {stats.recent.length === 0 ? (
              <p className="text-muted-foreground">Nenhum evento registrado ainda.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <caption className="sr-only">Últimos eventos registrados</caption>
                  <thead>
                    <tr className="border-b text-left">
                      <th scope="col" className="py-2 pr-4">
                        Quando
                      </th>
                      <th scope="col" className="py-2 pr-4">
                        Evento
                      </th>
                      <th scope="col" className="py-2 pr-4">
                        Oppref
                      </th>
                      <th scope="col" className="py-2 pr-4">
                        Página
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recent.map((r, i) => (
                      <tr key={`${r.created}-${i}`} className="border-b">
                        <td className="py-2 pr-4">{formatDateTime(r.created)}</td>
                        <td className="py-2 pr-4">{EVENT_LABELS[r.event_name] ?? r.event_name}</td>
                        <td className="py-2 pr-4">{r.oppref || '—'}</td>
                        <td className="py-2 pr-4">{r.source_path}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  )
}

function ComparisonRow({
  label,
  home,
  sirin,
}: {
  label: string
  home: string | number
  sirin: string | number
}) {
  return (
    <tr className="border-b">
      <th scope="row" className="py-2 pr-4 text-left font-normal">
        {label}
      </th>
      <td className="py-2 pr-4">{home}</td>
      <td className="py-2 pr-4">{sirin}</td>
    </tr>
  )
}
