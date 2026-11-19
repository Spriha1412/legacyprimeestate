import { Container } from '../components/layout/Container.tsx'
import { PageHero } from '../components/layout/PageHero.tsx'
import { Reveal } from '../components/motion/Reveal.tsx'
import { DeveloperNetwork } from '../components/sections/DeveloperNetwork.tsx'
import { SectionHeading } from '../components/ui/SectionHeading.tsx'
import { developerCriteria } from '../data/site.ts'
import { useSeo } from '../lib/useSeo.ts'

export function DeveloperNetworkPage() {
  useSeo({
    title: 'Our Developer Network',
    description: 'Property opportunities from some of the region’s most reputed developers, with particular emphasis on RERA-registered developments.',
  })

  return (
    <>
      <PageHero
        eyebrow="Our Developer Network"
        title="Building Partnerships"
        tagline="for a Better Tomorrow."
        image="/images/commercial"
        imageAlt="Glass towers lit from within against an evening sky"
      />
      <section aria-labelledby="partners" className="bg-ivory pt-20 md:pt-24">
        <Container>
          <Reveal>
            <SectionHeading
              id="partners"
              eyebrow="Reputed Developers"
              title="Inventories From Names You Trust"
              text="We select inventories from some of the region’s most reputed developers, with particular emphasis on RERA-registered developments, credible partnerships and opportunities that meet our standards of quality and value."
            />
          </Reveal>
        </Container>
      </section>
      <DeveloperNetwork showHeading={false} />
      <section aria-labelledby="criteria" className="border-t border-gold/40 bg-ivory py-20 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading id="criteria" eyebrow="Our Standards" title="What We Look For" />
          </Reveal>
          <ul className="mt-14 grid border-t border-gold/40 sm:grid-cols-2 lg:grid-cols-4">
            {developerCriteria.map((item, i) => (
              <li key={item.title} className="border-b border-gold/40 py-9 sm:px-8 sm:odd:border-r lg:border-r lg:border-b-0 lg:last:border-r-0 lg:first:pl-0">
                <Reveal delay={i * 0.08}>
                  <span className="font-serif text-lg text-gold-ink">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 text-[1.55rem]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-grey">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
