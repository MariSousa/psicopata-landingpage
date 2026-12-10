// SEÇÃO 03 — O HOTEL GOLDEN TEAK
// Colagem fotográfica editorial (imagens aprovadas do projeto: lobby,
// escritorio, chaOrquideas) — sem molduras nem cartões; as fotos se fundem no
// fundo #100d0a com degradês. Texto curto, sem tom de guia turístico.
import { Kicker, Regra, Secao, Surge, Texto } from './base'
import { Imagem } from './base'

export default function HotelGoldenTeak() {
  return (
    <Secao
      nome="hotel_golden_teak"
      rotulo="O Hotel Golden Teak"
      className="relative bg-[#17100f] py-20 sm:py-28 min-[900px]:py-36 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-[1180px] mx-auto px-5 sm:px-8">
        {/* Cabeçalho centralizado, contraponto à seção anterior */}
        <div className="max-w-[640px] mx-auto text-center">
          <Surge>
            <Kicker>Chiang Rai · Norte da Tailândia</Kicker>
            <h2 className="font-serif font-semibold uppercase leading-[1.02] tracking-tight text-[#f2eadb] text-[44px] sm:text-[58px] min-[900px]:text-[66px] mt-4">
              GOLDEN TEAK
            </h2>
            <p className="font-serif text-[19px] sm:text-[22px] leading-[1.4] text-[#e6d5b3] mt-4">
              Um hotel em Chiang Rai. Um lugar onde nem tudo é o que parece.
            </p>
            <Regra className="mt-6 mb-2 mx-auto" />
          </Surge>
        </div>

        {/* Colagem: foto alta à esquerda, duas empilhadas à direita */}
        <div className="mt-12 sm:mt-16 min-[900px]:grid min-[900px]:grid-cols-[7fr_5fr] min-[900px]:gap-10 items-center">
          <Surge delay={0.05} className="relative">
            <Imagem
              img="lobby"
              className="aspect-[4/3] min-[900px]:aspect-[5/4]"
              position="center 60%"
              fundicao="sides"
            />
          </Surge>

          <div className="mt-10 min-[900px]:mt-0 space-y-10 sm:space-y-12">
            <Surge delay={0.12}>
              <Imagem
                img="escritorio"
                className="aspect-[16/9]"
                position="center 45%"
                fundicao="sides"
              />
            </Surge>
            <Surge delay={0.18}>
              <Imagem
                img="chaOrquideas"
                className="aspect-[16/9]"
                position="center 55%"
                fundicao="sides"
              />
            </Surge>
          </div>
        </div>

        {/* Texto único, curto, após as fotos */}
        <Surge delay={0.1}>
          <Texto className="max-w-[560px] mx-auto text-center mt-12 sm:mt-16">
            <p>
              Em meio à paisagem do norte da Tailândia, o Hotel Golden Teak mantém uma aparência
              acolhedora e sofisticada. É nesse ambiente que Sirin administra seus negócios e recebe
              pessoas que nem sempre sabem onde estão se envolvendo.
            </p>
          </Texto>
        </Surge>
      </div>
    </Secao>
  )
}
