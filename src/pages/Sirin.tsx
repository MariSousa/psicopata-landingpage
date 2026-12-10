// Landing /sirin — página comercial do livro Psicopata (Dinastia em Risco).
// Estrutura preparada para seções futuras: cada seção é um componente em
// src/components/sirin-lp/ montado aqui, por ordem. Hoje só o Hero existe.
// NÃO é a página narrativa da rota /: é uma página simples, comercial e
// orientada à conversão, com a mesma identidade visual (preto/carvão, vinho,
// dourado envelhecido, marfim) e o mesmo rastreamento existente.
import { useEffect } from 'react'
import HeroSirin from '@/components/sirin-lp/HeroSirin'
import QuemEhSirin from '@/components/sirin-lp/QuemEhSirin'
import HotelGoldenTeak from '@/components/sirin-lp/HotelGoldenTeak'
import CarterWessoe from '@/components/sirin-lp/CarterWessoe'
import AHistoria from '@/components/sirin-lp/AHistoria'
import CtaHistoria from '@/components/sirin-lp/CtaHistoria'
import ConhecaPsicopata from '@/components/sirin-lp/ConhecaPsicopata'
import { trackPageView } from '@/lib/tracking'
import { initBehaviorTracking } from '@/lib/behaviorTracking'

export default function Sirin() {
  useEffect(() => {
    // page_viewed (Pixel oaiq + Conversions API) — 1×/sessão pela guarda
    // existente de sessionStorage; source_url leva o path /sirin. Quando a
    // visitante já viu a / na MESMA sessão/aba, a guarda impede um segundo
    // page_viewed (decisão de projeto: não duplicar evento).
    trackPageView()

    // Rastreamento comportamental interno (behavior_events), os mesmos módulos
    // da página / — initBehaviorTracking é idempotente (flag initialized).
    initBehaviorTracking()
  }, [])

  return (
    <div className="min-h-dvh bg-[#100d0a] text-[#f2eadb]">
      <HeroSirin />
      <QuemEhSirin />
      <HotelGoldenTeak />
      <CarterWessoe />
      <AHistoria />
      <CtaHistoria />
      <ConhecaPsicopata />
    </div>
  )
}
