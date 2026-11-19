import { AboutSection } from '../components/sections/AboutSection.tsx'
import { HeroSection } from '../components/sections/HeroSection.tsx'
import { PrimeLocations } from '../components/sections/PrimeLocations.tsx'
import { PropertySection } from '../components/sections/PropertySection.tsx'
import { useSeo } from '../lib/useSeo.ts'

export function HomePage() {
  useSeo()

  return (
    <>
      <HeroSection />
      <PropertySection />
      <AboutSection />
      <PrimeLocations />
    </>
  )
}
