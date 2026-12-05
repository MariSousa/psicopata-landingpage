// 8. O convite para a Amazon.
import { Capa } from './Capa'
import { BotaoAmazon, Secao, Surge, TituloGigante } from './primitivos'

export function Final() {
  return (
    <>
      <Secao
        id="o-livro"
        nome="revelacao_livro"
        rotulo="O livro"
        className="overflow-hidden pb-20 pt-28 text-center"
      >
        <div aria-hidden="true" className="halo absolute inset-0" />
        <div className="relative px-3">
          <TituloGigante
            className="text-[17.5vw] min-[1200px]:text-[210px]"
            linhas={[{ texto: 'Psicopata', className: 'text-gold-gradient' }]}
          />
          <p className="kicker mt-2">Dinastia em Risco · Mariana de Oliveira</p>
        </div>
        <Capa />
        <div className="relative px-6">
          <Surge>
            <p className="fala mx-auto max-w-[520px]">
              Um thriller policial narrado por duas mulheres. Comece pela porta da frente.
            </p>
          </Surge>
          <Surge atraso={0.15} className="mt-9 flex flex-col items-center">
            <BotaoAmazon
              meta={{ buttonId: 'amazon_button_final', position: 6, section: 'revelacao_livro' }}
            >
              Ler Psicopata na Amazon
            </BotaoAmazon>
          </Surge>
        </div>
      </Secao>
      <footer className="px-5 pb-12 pt-6 text-center sm:px-10">
        <details className="mx-auto max-w-[680px]">
          <summary className="kicker cursor-pointer list-none py-3">Aviso de conteúdo +</summary>
          <p className="texto mt-3 text-left text-[13px]">
            Este livro trata de tráfico de pessoas, de tortura, de homicídio, de violência
            psicológica e de manipulação, de violência sexual sugerida e nunca mostrada em cena, e
            de uma crise em que a narradora se fere. É uma obra de ficção: personagens e
            acontecimentos são inventados.
          </p>
        </details>
        <p className="kicker mt-8 opacity-60">© Mariana de Oliveira</p>
      </footer>
    </>
  )
}
