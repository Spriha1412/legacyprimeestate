import { Building2, ChartNoAxesCombined, Handshake, ShieldCheck } from 'lucide-react'
import type { benefits } from '../../data/site.ts'

const icons = {
  building: Building2,
  shield: ShieldCheck,
  chart: ChartNoAxesCombined,
  handshake: Handshake,
}

export function BenefitIcon({ name }: { name: (typeof benefits)[number]['icon'] }) {
  const Icon = icons[name]
  return (
    <Icon
      size={34}
      strokeWidth={1}
      className="shrink-0 text-gold transition-colors duration-500 group-hover:text-gold-light"
      aria-hidden="true"
    />
  )
}
