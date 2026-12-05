// 3. Ela é hospitaleira: oferece algo e responde à escolha do visitante.
import { useState } from 'react'
import { Emerge } from './Emerge'
import { Fala } from './Fala'
import { Vapor } from './Vapor'
import { Secao, Surge, TituloGigante } from './primitivos'

const OPCOES = [
  { nome: 'Chá de crisântemo', resposta: 'Bom. Segure com as duas mãos. Está quente.' },
  { nome: 'Capim-limão', resposta: 'O meu preferido para a varanda, quando o rio está alto.' },
  { nome: 'Sopa de arroz', resposta: 'Então você não comeu na viagem. Eu imaginei.' },
]

export function Oferta() {
  const [escolha, setEscolha] = useState<number | null>(null)
  return (
    <Secao id="oferta" nome="inicio_historia" rotulo="A oferta" className="pt-20">
      <Emerge
        src="/imagens/s/cha-chuva.webp"
        srcDesktop="/imagens/s/cha.webp"
        alt="Chá fumegante numa mesa com orquídeas, com a chuva na janela"
        posicao="50% 65%"
        className="mx-[-8%] h-[78svh] min-h-[460px]"
      />
      <div className="relative -mt-24 px-6 text-center">
        <Vapor forte={escolha !== null} className="absolute inset-x-0 -top-40 h-[440px] w-full" />
        <TituloGigante
          className="text-[clamp(3.6rem,17vw,11rem)]"
          linhas={[{ texto: 'Sente-se.', className: 'text-gold-gradient italic lowercase' }]}
        />
        <Fala
          className="mx-auto mt-6 max-w-[560px]"
          linhas={['A chuva pegou você no caminho. O que eu mando trazer?']}
        />
        <Surge className="mx-auto mt-8 flex max-w-[720px] flex-col items-center gap-1 sm:flex-row sm:justify-center sm:gap-10">
          {OPCOES.map((o, i) => (
            <button
              key={o.nome}
              type="button"
              aria-pressed={escolha === i}
              onClick={() => setEscolha(i)}
              className={`escolha ${escolha === i ? 'escolhida' : ''}`}
            >
              {o.nome}
            </button>
          ))}
        </Surge>
        <p
          aria-live="polite"
          className="fala mx-auto mt-6 min-h-[84px] max-w-[520px] !text-[#c6a46b]"
        >
          {escolha === null ? (
            ''
          ) : (
            <span key={escolha} className="entra block">
              {OPCOES[escolha].resposta}
            </span>
          )}
        </p>
      </div>
    </Secao>
  )
}
