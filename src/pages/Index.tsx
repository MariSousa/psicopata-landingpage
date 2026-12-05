// Landing "Psicopata": uma visita conduzida por Sirin.
// recepção → o hotel → a oferta → Carter → um favor → sobre ela → o pedido → Amazon
import { useEffect } from 'react'
import { trackPageView } from '@/lib/tracking'
import { initBehaviorTracking } from '@/lib/behaviorTracking'
import { Recepcao } from '@/components/sirin/Recepcao'
import { Hotel } from '@/components/sirin/Hotel'
import { Oferta } from '@/components/sirin/Oferta'
import { Carter } from '@/components/sirin/Carter'
import { Favor } from '@/components/sirin/Favor'
import { SobreMim } from '@/components/sirin/SobreMim'
import { Pedido } from '@/components/sirin/Pedido'
import { Final } from '@/components/sirin/Final'
import { BarraAmazon } from '@/components/sirin/BarraAmazon'
import { Lanterna } from '@/components/sirin/Lanterna'
import { Progresso } from '@/components/sirin/Progresso'
import '@/landing.css'

export default function Index() {
  useEffect(() => {
    trackPageView()
    initBehaviorTracking()
  }, [])

  return (
    <div className="landing relative overflow-x-clip bg-[#0c0a08] text-[#f2eadb]">
      <Recepcao />
      <Hotel />
      <Oferta />
      <Carter />
      <Favor />
      <SobreMim />
      <Pedido />
      <Final />
      <BarraAmazon />
      <Lanterna />
      <Progresso />
    </div>
  )
}
