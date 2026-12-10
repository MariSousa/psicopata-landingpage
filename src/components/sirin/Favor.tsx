// 5. Ela oferece mais um favor.
import { Emerge } from './Emerge'
import { Fala } from './Fala'
import { Secao, TituloGigante } from './primitivos'

export function Favor() {
  return (
    <Secao
      id="favor"
      nome="par_escritorio_livro"
      rotulo="Mais um favor"
      className="py-16 text-center"
    >
      <div className="relative z-10 px-6">
        <TituloGigante
          className="text-[clamp(3.4rem,15vw,10rem)]"
          linhas={[
            { texto: 'Deixe eu' },
            { texto: 'cuidar', className: 'text-gold-gradient italic lowercase' },
            { texto: 'de você.' },
          ]}
        />
      </div>
      <Emerge
        src="/imagens/s/saeng-chan.webp"
        alt="Entrada iluminada da casa de massagem Saeng Chan sob a chuva"
        posicao="58% 50%"
        posicaoDesktop="50% 50%"
        className="mx-[-8%] -mt-6 h-[72svh] min-h-[440px] min-[900px]:h-[100svh]"
      />
      <Fala
        className="relative mx-auto -mt-20 max-w-[600px] px-6"
        linhas={[
          'Você veio de longe. A duas quadras há quem cuide das suas costas.',
          'O meu motorista leva e traz.',
          'Você não paga nada.',
        ]}
      />
    </Secao>
  )
}
