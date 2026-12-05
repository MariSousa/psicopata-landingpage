// 4. Ela fala da Carter (sem falar do caso).
import { useEffect, useRef } from 'react'
import { trackContentsViewed } from '@/lib/tracking'
import { Emerge } from './Emerge'
import { Fala } from './Fala'
import { BotaoAmazon, Secao, Surge, TituloGigante } from './primitivos'

export function Carter() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          trackContentsViewed()
          obs.disconnect()
        }
      },
      { threshold: 0.5 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <Secao id="carter" nome="chegada_carter" rotulo="Carter" className="py-16 sm:py-28">
      <div className="mx-auto max-w-[1300px] min-[900px]:grid min-[900px]:grid-cols-2 min-[900px]:items-center">
        <Emerge
          src="/imagens/s/corredor-livro.webp"
          alt="Livro de hóspedes aberto, com uma chave, num corredor do hotel"
          posicao="50% 75%"
          className="mx-[-8%] h-[84svh] min-h-[480px] min-[900px]:mx-0 min-[900px]:h-[110svh]"
        />
        <div className="relative -mt-24 px-6 sm:px-10 min-[900px]:mt-0">
          <p className="kicker">No meu livro de hóspedes</p>
          <TituloGigante
            className="mt-4 text-[clamp(4rem,20vw,9rem)] min-[900px]:text-[clamp(4rem,7.6vw,8rem)]"
            linhas={[
              { texto: 'Carter' },
              { texto: 'Wessoe', className: 'text-gold-gradient pl-[0.4em]' },
            ]}
          />
          <div ref={ref}>
            <Fala
              className="mt-8 max-w-[520px]"
              linhas={[
                'Cabelo escuro, preso para trás. Nenhuma maquiagem.',
                'Olha para as coisas como se tivessem feito uma pergunta, e ela esperasse o resto.',
                'A maioria dos rostos eu leio em três segundos.',
                'O dela eu ainda estou lendo.',
              ]}
            />
          </div>
          <Surge className="mt-9">
            <BotaoAmazon
              linha
              nota="Na Amazon · Kindle+"
              meta={{ buttonId: 'amazon_carter', position: 2, section: 'chegada_carter' }}
            >
              Conhecer a Carter
            </BotaoAmazon>
          </Surge>
        </div>
      </div>
    </Secao>
  )
}
