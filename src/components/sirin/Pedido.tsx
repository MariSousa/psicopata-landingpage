// 7. Ela pede um favor ao visitante.
import { Emerge } from './Emerge'
import { Fala } from './Fala'
import { Secao, TituloGigante } from './primitivos'

export function Pedido() {
  return (
    <Secao id="pedido" nome="duas_narradoras" rotulo="O pedido" className="pt-24 text-center">
      <Emerge
        src="/imagens/s/sirin-xadrez.webp"
        alt="Sirin atrás de um tabuleiro de xadrez, olhando para você"
        posicao="33% 50%"
        posicaoDesktop="50% 40%"
        className="mx-[-8%] h-[76svh] min-h-[460px] min-[900px]:h-[105svh]"
      />
      <div className="relative -mt-28 px-6">
        <p className="kicker">Agora eu peço</p>
        <TituloGigante
          className="mt-4 text-[clamp(3.4rem,15.5vw,11rem)]"
          linhas={[
            { texto: 'Uma coisa' },
            { texto: 'só.', className: 'text-gold-gradient italic lowercase' },
          ]}
        />
        <Fala
          className="mx-auto mt-8 max-w-[620px]"
          linhas={[
            'Ela também vai contar esta história.',
            'Ouça a minha parte até o fim antes de escolher em quem acreditar.',
          ]}
        />
      </div>
    </Secao>
  )
}
