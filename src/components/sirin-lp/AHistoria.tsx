// SEÇÃO 05 — A HISTÓRIA
// Bloco de leitura confortável sobre foto cinematográfica de investigação
// (chegadaCarter, imagem aprovada) com véu escuro; a frase final ganha
// destaque visual próprio. Sem revelar o desenrolar do livro.
import { IMAGEM_CHEGADA_CARTER, Kicker, Regra, Secao, Surge } from './base'

export default function AHistoria() {
  return (
    <Secao nome="a_historia" rotulo="A História" className="relative bg-[#100d0a] overflow-hidden">
      {/* Foto de fundo com véu carvão reforçado para a leitura (foto preservada) */}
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
        {/* Reforço escuro atrás da coluna de texto (contraste) */}
        <div className="absolute inset-0 bg-[#100d0a]/30" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 90% 70% at 50% 45%, rgba(12,9,8,0.55) 0%, rgba(12,9,8,0.25) 55%, transparent 80%)',
          }}
        />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#100d0a] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#100d0a] to-transparent" />
      </div>

      {/* Coluna de leitura: mais estreita em desktop, respiração maior */}
      <div className="relative z-10 w-full max-w-[620px] mx-auto px-6 sm:px-8 py-24 sm:py-32 min-[900px]:py-40">
        <Surge>
          <Kicker>Julho · Norte da Tailândia</Kicker>
          <h2 className="font-serif font-semibold uppercase leading-[1.08] tracking-tight text-[#f5efe1] text-[32px] sm:text-[40px] min-[900px]:text-[46px] mt-4">
            UMA INVESTIGAÇÃO. DOIS DESAPARECIMENTOS. UMA MULHER NO CENTRO DE TUDO.
          </h2>
          <Regra className="mt-7 mb-9" />
        </Surge>

        <Surge delay={0.1}>
          <div className="font-sans text-[16px] min-[900px]:text-[17.5px] leading-[1.9] text-[#e0d6c6] space-y-7">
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
          </div>
        </Surge>

        {/* Frase final em destaque próprio */}
        <Surge delay={0.16}>
          <p className="font-serif italic text-[24px] sm:text-[28px] leading-[1.45] text-[#ecd9b4] mt-12 sm:mt-14 border-l-2 border-[#c6a46b]/70 pl-5 sm:pl-7">
            Mas, em Chiang Rai, as aparências podem ser tão perigosas quanto os segredos que
            escondem.
          </p>
        </Surge>
      </div>
    </Secao>
  )
}
