import { Link, useSearchParams } from 'react-router-dom'
import { Container } from '../components/layout/Container.tsx'
import { PageHero } from '../components/layout/PageHero.tsx'
import { Reveal } from '../components/motion/Reveal.tsx'
import { PropertyCard } from '../components/property/PropertyCard.tsx'
import { Button } from '../components/ui/Button.tsx'
import { properties } from '../data/properties.ts'
import { locationById, locationPath, locations } from '../data/site.ts'
import { useSeo } from '../lib/useSeo.ts'

const chip = 'border px-5 py-2.5 text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors'

export function PropertiesPage() {
  const [params] = useSearchParams()
  const location = locationById(params.get('location') ?? '')
  const listings = location ? properties.filter((item) => item.location === location.id) : properties
  useSeo({
    title: location ? `Properties in ${location.label}` : 'Properties',
    description: `Residential, commercial, ready-to-move and authority-plot opportunities ${location ? `in ${location.label}` : 'across Noida, Greater Noida and the Yamuna Expressway'}.`,
    image: location ? `${location.image}.webp` : undefined,
  })

  return (
    <>
      <PageHero
        eyebrow="Properties"
        title={location ? location.label : 'All Properties'}
        tagline="Exceptional Spaces. Extraordinary Living."
        image="/images/villa-terrace"
        imageAlt="Modern villa with floor-to-ceiling glazing and a landscaped pool"
      />

      <section aria-labelledby="results-heading" className="bg-ivory py-20 md:py-24">
        <Container>
          <nav aria-label="Filter by location">
            <ul className="flex flex-wrap justify-center gap-3">
              <li>
                <Link
                  to="/properties"
                  aria-current={!location ? 'page' : undefined}
                  className={`${chip} ${!location ? 'border-navy bg-navy text-ivory' : 'border-navy/25 text-navy hover:border-navy'}`}
                >
                  All Locations
                </Link>
              </li>
              {locations.map((item) => (
                <li key={item.id}>
                  <Link
                    to={locationPath(item.id)}
                    aria-current={location?.id === item.id ? 'page' : undefined}
                    className={`${chip} ${location?.id === item.id ? 'border-navy bg-navy text-ivory' : 'border-navy/25 text-navy hover:border-navy'}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <h2 id="results-heading" className="mt-12 text-center text-[2rem] md:text-[2.4rem]">
            {listings.length} {listings.length === 1 ? 'Opportunity' : 'Opportunities'}
            {location ? ` in ${location.label}` : ''}
          </h2>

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
              <p className="text-grey">New listings in {location?.label} will be published here soon.</p>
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
