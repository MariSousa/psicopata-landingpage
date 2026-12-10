// SEÇÃO 05 — A HISTÓRIA
// Bloco de leitura confortável sobre foto cinematográfica de investigação
// (chegadaCarter, imagem aprovada) com véu escuro; a frase final ganha
// destaque visual próprio. Sem revelar o desenrolar do livro.
import { IMAGEM_CHEGADA_CARTER, Kicker, Regra, Secao, Surge } from './base'

export default function AHistoria() {
  return (
    <Secao nome="a_historia" rotulo="A História" className="relative bg-[#100d0a] overflow-hidden">
      {/* Foto de fundo com véu carvão para a leitura */}
      <div aria-hidden="true" className="absolute inset-0">
        <img
          src={IMAGEM_CHEGADA_CARTER}
          alt=""
          loading="lazy"
          width={1200}
          height={800}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: 'center 40%' }}
        />
        <div className="absolute inset-0 bg-[#100d0a]/88" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#100d0a] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#100d0a] to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-[680px] mx-auto px-5 sm:px-8 py-24 sm:py-32 min-[900px]:py-40">
        <Surge>
          <Kicker>Julho · Norte da Tailândia</Kicker>
          <h2 className="font-serif font-semibold uppercase leading-[1.08] tracking-tight text-[#f2eadb] text-[30px] sm:text-[38px] min-[900px]:text-[44px] mt-4">
            UMA INVESTIGAÇÃO. DOIS DESAPARECIMENTOS. UMA MULHER NO CENTRO DE TUDO.
          </h2>
          <Regra className="mt-7 mb-8" />
        </Surge>

        <Surge delay={0.1}>
          <div className="font-sans text-[15px] min-[900px]:text-[16px] leading-[1.85] text-[#cfc2b2] space-y-5">
            <p>Julho, norte da Tailândia.</p>
            <p>
              Dois agentes do FBI desapareceram em Chiang Rai. Para descobrir o que aconteceu e
              reunir provas contra Sirin Wongsakul, a detetive Carter Wessoe, da Divisão de
              Homicídios de Los Angeles, é enviada à região.
            </p>
            <p>
              Herdeira de um hotel, de uma transportadora e de negócios que escondem muito mais do
              que aparentam, Sirin parece conhecer os limites das pessoas ao seu redor.
            </p>
            <p>Carter chega com uma missão: investigar Sirin sem se deixar influenciar por ela.</p>
            <p>
              Mas, em Chiang Rai, as aparências podem ser tão perigosas quanto os segredos que
              escondem.
            </p>
          </div>
        </Surge>

        {/* Frase final em destaque próprio */}
        <Surge delay={0.16}>
          <p className="font-serif italic text-[22px] sm:text-[26px] leading-[1.45] text-[#e6d5b3] mt-12 sm:mt-14 border-l-2 border-[#c6a46b]/60 pl-5 sm:pl-7">
            Mas, em Chiang Rai, as aparências podem ser tão perigosas quanto os segredos que
            escondem.
          </p>
        </Surge>
      </div>
    </Secao>
  )
}
