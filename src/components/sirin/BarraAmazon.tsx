// Atalho discreto para a Amazon: aparece depois da visita ao hotel e sai de cena
// sempre que outro botão está na tela ou o convite final começa.
import { useEffect, useState } from 'react'
import { LinkAmazon } from './primitivos'

export function BarraAmazon() {
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    let quadro = 0
    const medir = () => {
      quadro = 0
      const alto = window.innerHeight
      const oferta = document.getElementById('oferta')?.getBoundingClientRect()
      const livro = document.getElementById('o-livro')?.getBoundingClientRect()
      const outroBotao = Array.from(document.querySelectorAll('[data-cta]')).some((el) => {
        const r = el.getBoundingClientRect()
        return r.top < alto && r.bottom > 0
      })
      setVisivel(
        !!oferta && !!livro && oferta.top < alto * 0.4 && livro.top > alto * 0.8 && !outroBotao,
      )
    }
    const agendar = () => {
      if (!quadro) quadro = requestAnimationFrame(medir)
    }
    medir()
    window.addEventListener('scroll', agendar, { passive: true })
    window.addEventListener('resize', agendar)
    return () => {
      cancelAnimationFrame(quadro)
      window.removeEventListener('scroll', agendar)
      window.removeEventListener('resize', agendar)
    }
  }, [])

  return (
    <div className={`atalho ${visivel ? 'atalho-vivo' : ''}`} inert={!visivel}>
      <p className="kicker min-[900px]:hidden">
        Psicopata
        <span className="mt-1 block text-[#f2eadb]/60">Kindle+</span>
      </p>
      <LinkAmazon
        meta={{
          buttonId: 'amazon_barra',
          position: 4,
          section: 'barra_flutuante',
          label: 'Ler na Amazon',
        }}
        className="botao botao-atalho"
      >
        <span>Ler na Amazon</span>
        <span aria-hidden="true" className="seta">
          →
        </span>
      </LinkAmazon>
    </div>
  )
}
