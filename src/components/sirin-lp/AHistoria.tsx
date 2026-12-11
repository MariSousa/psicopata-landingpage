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
            <p>Dois agentes do FBI desapareceram em Chiang Rai.</p>
            <p>
              A investigação leva a detetive Carter Wessoe até Sirin Wongsakul, herdeira de um hotel
              e de negócios que escondem muito mais do que aparentam.
            </p>
            <p>
              Entre investigação, manipulação e disputas pelo controle, Carter descobrirá que
              encontrar respostas pode ser apenas o começo.
            </p>
          </div>
        </Surge>
      </div>
    </Secao>
  )
}
