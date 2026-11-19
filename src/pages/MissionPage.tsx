import { PageHero } from '../components/layout/PageHero.tsx'
import { MissionVision } from '../components/sections/MissionVision.tsx'
import { useSeo } from '../lib/useSeo.ts'

export function MissionPage() {
  useSeo({
    title: 'Mission & Vision',
    description:
      'Our mission, vision, commitment and approach to property advisory across Noida, Greater Noida and Yamuna.',
  })

  return (
    <>
      <PageHero
        eyebrow="Mission & Vision"
        title="Guided by Purpose."
        tagline="Defined by Trust."
        image="/images/house-modern"
        imageAlt="Modern residence with timber cladding and a landscaped front garden"
      />
      <MissionVision />
    </>
  )
}
