import { Container } from '../components/layout/Container.tsx'
import { PageHero } from '../components/layout/PageHero.tsx'
import { Reveal } from '../components/motion/Reveal.tsx'
import { PropertyCard } from '../components/property/PropertyCard.tsx'
import { Button } from '../components/ui/Button.tsx'
import { SectionHeading } from '../components/ui/SectionHeading.tsx'
import { propertiesIn } from '../data/properties.ts'
import { categories } from '../data/site.ts'
import type { CategoryId } from '../data/site.ts'
import { photoFile } from '../lib/photo.ts'
import { useSeo } from '../lib/useSeo.ts'

export function PropertyCategoryPage({ category }: { category: CategoryId }) {
  const info = categories.find((item) => item.id === category)!
  const listings = propertiesIn(category)
  useSeo({ title: `${info.label} Properties`, description: `${info.tagline} ${info.intro}`, image: photoFile(info.heroImage) })

  return (
    <>
      <PageHero eyebrow="Properties" title={info.label} tagline={info.tagline} image={info.heroImage} imageAlt={info.heroAlt} />

      <section aria-labelledby="listings-heading" className="bg-ivory py-20 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading id="listings-heading" eyebrow={`${info.label} Collection`} title="Curated Opportunities" text={info.intro} />
          </Reveal>

          {listings.length > 0 ? (
            <ul className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {listings.map((property, i) => (
                <li key={property.slug}>
                  <Reveal delay={(i % 3) * 0.08} className="h-full">
                    <PropertyCard property={property} />
                  </Reveal>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mx-auto mt-12 max-w-xl text-center">
              <p className="text-grey">New {info.label.toLowerCase()} listings will be published here soon.</p>
              <Button to="/contact#enquiry" arrow className="mt-6">
                Enquire Now
              </Button>
            </div>
          )}
        </Container>
      </section>
    </>
  )
}
