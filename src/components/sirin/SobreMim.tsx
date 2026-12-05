// 6. Ela fala dela.
import { Emerge } from './Emerge'
import { Fala } from './Fala'
import { Relogio } from './Relogio'
import { BotaoAmazon, Secao, Surge, TituloGigante } from './primitivos'

export function SobreMim() {
  return (
    <>
      <Secao
        id="sobre-mim"
        nome="documentos_segredos"
        rotulo="Sobre Sirin"
        className="pt-16 sm:pt-28"
      >
        <div className="mx-auto max-w-[1400px] min-[900px]:grid min-[900px]:grid-cols-2 min-[900px]:items-center">
          <Emerge
            src="/imagens/s/hero-m.webp"
            alt="Sirin sentada, com uma xícara de chá, diante da janela chuvosa"
            posicao="50% 25%"
            className="mx-[-8%] h-[92svh] min-h-[520px] min-[900px]:order-2 min-[900px]:mx-0 min-[900px]:h-[115svh]"
          />
          <div className="relative -mt-28 px-6 sm:px-10 min-[900px]:mt-0">
            <TituloGigante
              className="text-[clamp(3.8rem,18vw,9rem)] min-[900px]:text-[clamp(4rem,7.6vw,8rem)]"
              linhas={[{ texto: 'E eu?' }]}
            />
            <Fala
              className="mt-8 max-w-[500px]"
              linhas={[
                'Gosto de números. Eles não mentem para mim.',
                'Gosto de olhar rostos. Aprendi com o meu avô.',
                'Lembro de tudo o que me contam. Não é difícil.',
              ]}
            />
          </div>
        </div>
      </Secao>
      <Secao
        id="onze-minutos"
        nome="onze_minutos"
        rotulo="Onze minutos"
        className="pb-16 pt-16 sm:pb-28"
      >
        <Emerge
          src="/imagens/s/escritorio-m.webp"
          srcDesktop="/imagens/s/escritorio-d.webp"
          alt="O escritório antigo, atrás da recepção"
          className="mx-[-8%] mt-16 h-[85svh] min-h-[500px] min-[900px]:h-[105svh]"
        />
        <div className="relative -mt-36 px-6 text-center">
          <Fala
            className="mx-auto max-w-[560px]"
            linhas={['Quando o meu pai caiu no chão deste escritório, eu não me levantei logo.']}
          />
          <Relogio />
          <TituloGigante
            className="mt-8 text-[clamp(4rem,19vw,14rem)]"
            linhas={[
              { texto: 'Onze' },
              { texto: 'minutos.', className: 'text-gold-gradient italic lowercase' },
            ]}
          />
          <Surge atraso={0.4}>
            <p className="fala mt-6">Agora você sabe uma coisa sobre mim.</p>
          </Surge>
          <Surge atraso={0.5} className="mt-9 flex flex-col items-center">
            <BotaoAmazon
              linha
              nota="Na Amazon · Kindle+"
              meta={{ buttonId: 'amazon_onze_minutos', position: 3, section: 'onze_minutos' }}
            >
              Ouvir o resto da história
            </BotaoAmazon>
          </Surge>
        </div>
      </Secao>
    </>
  )
}
