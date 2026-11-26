import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { fetchAdsStats, type AdsStats } from '@/services/adsStats'
import pb from '@/lib/pocketbase/client'

const EVENT_LABELS: Record<string, string> = {
  page_viewed: 'Visualizações de página',
  contents_viewed: 'Conteúdo visualizado',
  amazon_outbound_click: 'Cliques na Amazon',
}

function formatPercent(value: number | null): string {
  if (value === null) return '—'
  return `${(value * 100).toFixed(1)}%`
}

export default function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [stats, setStats] = useState<AdsStats | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  async function load() {
    setLoading(true)
    setError('')
    try {
      setStats(await fetchAdsStats())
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
    void load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function handleLogout() {
    pb.authStore.clear()
    onLogout()
  }

  return (
    <div className="mx-auto w-full max-w-4xl p-6 flex flex-col gap-8">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Painel administrativo</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => void load()} disabled={loading}>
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
          <section aria-labelledby="totais" className="flex flex-col gap-3">
            <h2 id="totais" className="text-lg font-semibold">
              Totais
            </h2>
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
                <dt className="text-sm text-muted-foreground">Taxa de clique</dt>
                <dd className="text-2xl font-semibold">{formatPercent(stats.clickRate)}</dd>
              </div>
            </dl>
            <p className="text-sm text-muted-foreground">
              Conteúdo visualizado é medido apenas pelo Pixel; por isso pode aparecer zerado aqui.
            </p>
          </section>

          <section aria-labelledby="oppref" className="flex flex-col gap-3">
            <h2 id="oppref" className="text-lg font-semibold">
              Atribuição (oppref)
            </h2>
            <p>
              Com oppref: {stats.oppref.with} · Sem oppref: {stats.oppref.without}
            </p>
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
                  <caption className="sr-only">Eventos por dia</caption>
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
                          {d.day}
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
                        <td className="py-2 pr-4">{r.created}</td>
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
