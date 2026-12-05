// 1. Ela recebe o visitante.
import { Chuva } from './Chuva'
import { Fusao } from './Emerge'
import { LinkAmazon, Secao } from './primitivos'

export function Recepcao() {
  return (
    <Secao
      id="inicio"
      nome="hero_sirin"
      rotulo="Recepção"
      className="h-[100svh] min-h-[600px] overflow-hidden"
    >
      <div className="emerge-inicial absolute inset-x-[-6%] top-0 h-[88%] min-[900px]:inset-x-auto min-[900px]:right-[-4%] min-[900px]:h-full min-[900px]:w-[78%]">
        <Fusao
          src="/imagens/s/sirin-recebe.webp"
          srcDesktop="/imagens/s/hero-d.webp"
          alt="Sirin Wongsakul recebendo você no salão do hotel"
          posicao="50% 8%"
          posicaoDesktop="62% 22%"
          prioridade
          className="h-full w-full"
        />
      </div>
      <Chuva />

      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-4 px-5 py-3 sm:px-10">
        <p className="kicker">Psicopata</p>
        <LinkAmazon
          meta={{
            buttonId: 'amazon_topo',
            position: 1,
            section: 'hero_sirin',
            label: 'Ler no Kindle+',
          }}
          className="kicker py-3 underline decoration-[#c6a46b]/40 underline-offset-4"
        >
          Ler no Kindle+
        </LinkAmazon>
      </header>

      <div className="relative z-10 flex h-full flex-col justify-end px-5 pb-8 sm:px-10 min-[900px]:justify-center">
        <p className="kicker entra" style={{ animationDelay: '.8s' }}>
          Chiang Rai, Tailândia
        </p>
        <h1 className="titulo-gigante mt-3 text-[clamp(3.4rem,17vw,6.5rem)] min-[900px]:text-[clamp(5rem,10vw,11rem)]">
          <span className="mascara">
            <span className="sobe" style={{ animationDelay: '1s' }}>
              Você{' '}
            </span>
          </span>
          <span className="mascara">
            <span className="sobe" style={{ animationDelay: '1.12s' }}>
              chegou.{' '}
            </span>
          </span>
          <span className="mascara pl-[0.6em]">
            <span
              className="sobe text-gold-gradient italic lowercase"
              style={{ animationDelay: '1.28s' }}
            >
              entre.
            </span>
          </span>
        </h1>
        <p className="fala entra mt-5 max-w-[420px]" style={{ animationDelay: '1.6s' }}>
          Eu sou Sirin. A casa é minha.
        </p>
        <p className="kicker entra mt-8" style={{ animationDelay: '2s' }}>
          Role devagar ↓
        </p>
      </div>
    </Secao>
  )
}
