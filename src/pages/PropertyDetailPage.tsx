import { MapPin } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { LocationMap } from '../components/contact/OfficeMap.tsx'
import { ContactForm } from '../components/forms/ContactForm.tsx'
import { Container } from '../components/layout/Container.tsx'
import { Photo } from '../components/ui/Photo.tsx'
import { TO_BE_CONFIRMED, getProperty } from '../data/properties.ts'
import { categoryById, locationById } from '../data/site.ts'
import { photoFile } from '../lib/photo.ts'
import { useSeo } from '../lib/useSeo.ts'
import { NotFoundPage } from './NotFoundPage.tsx'

const sectionTitle = 'text-[1.75rem] md:text-[2rem]'

export function PropertyDetailPage() {
  const { category = '', slug = '' } = useParams()
  const property = getProperty(category, slug)
  const categoryInfo = categoryById(category)
  const location = property ? property.place || locationById(property.location)?.label || property.location : ''
  useSeo(
    property
      ? { title: `${property.name}, ${location}`, description: property.intro.replace(/\s+/g, ' '), image: photoFile(property.images[0]?.src ?? '/images/hero-1') }
      : { title: 'Page not found' },
  )
  const [active, setActive] = useState(0)

  if (!property || !categoryInfo) return <NotFoundPage />

  const image = property.images[active] ?? property.images[0]
  const facts = [
    ['Location', location],
    ['Configuration', property.configuration],
    ['Area', property.area],
    ['Starting Price', property.startingPrice],
    ['Developer', property.developer ?? ''],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]) && entry[1] !== TO_BE_CONFIRMED)

  return (
    <article className="bg-ivory pt-[calc(var(--header-h)+2.5rem)] pb-20">
      <Container>
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-grey uppercase">
            <li>
              <Link to="/" className="hover:text-gold-ink">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to={property.tag ? '/properties' : categoryInfo.path} className="hover:text-gold-ink">
                {property.tag ? 'All' : categoryInfo.label}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-navy">{property.name}</li>
          </ol>
        </nav>

        <header className="mt-8 flex flex-col gap-3 border-b border-gold/40 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">{property.tag ?? categoryInfo.label}</p>
            <h1 className="mt-4 text-[2.4rem] leading-tight md:text-[3.2rem]">{property.name}</h1>
            <p className="mt-2 flex items-center gap-2 text-grey">
              <MapPin size={15} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
              {location}
            </p>
          </div>
          <p className="md:text-right">
            <span className="block text-[10.5px] font-semibold tracking-[0.2em] text-grey uppercase">Starting Price</span>
            <span className="font-serif text-[1.8rem] text-navy">{property.startingPrice}</span>
          </p>
        </header>

        <section aria-label="Gallery" className="mt-8">
          {image ? (
            <div className="overflow-hidden bg-navy">
              <Photo key={image.src} src={image.src} alt={image.alt} priority sizes="(min-width: 1240px) 1160px, 100vw" className="aspect-[16/9] w-full object-cover" />
            </div>
          ) : null}
          {property.images.length > 1 ? (
            <ul className="mt-3 grid grid-cols-3 gap-3 md:grid-cols-6">
              {property.images.map((item, i) => (
                <li key={item.src}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Show photograph ${i + 1} of ${property.images.length}`}
                    aria-pressed={active === i}
                    className={`block w-full border-2 transition-opacity ${active === i ? 'border-gold' : 'border-transparent opacity-70 hover:opacity-100'}`}
                  >
                    <Photo src={item.src} alt="" sizes="200px" className="aspect-[4/3] w-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </section>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1fr_400px]">
          <div className="space-y-14">
            <section aria-labelledby="overview">
              <h2 id="overview" className={sectionTitle}>Overview</h2>
              <div className="mt-4 max-w-2xl space-y-4">
                {property.intro.split('\n\n').map((paragraph, index) => (
                  <p key={paragraph} className={index === 0 ? 'font-serif text-[1.45rem] leading-snug text-navy' : 'leading-relaxed text-grey'}>
                    {paragraph}
                  </p>
                ))}
              </div>
              <dl className="mt-8 border-y border-gold/30 bg-white">
                {facts.map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[9.5rem_1fr] items-baseline gap-4 border-b border-gold/20 px-5 py-3.5 last:border-b-0 sm:grid-cols-[11rem_1fr]">
                    <dt className="text-[10px] font-semibold tracking-[0.2em] text-grey uppercase">{label}</dt>
                    <dd className="text-navy">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="property-map">
              <h2 id="property-map" className={sectionTitle}>Location</h2>
              <p className="mt-4 text-grey">{location}</p>
              <div className="mt-5 overflow-hidden rounded-[1.75rem] border border-gold/40 bg-white p-3 sm:p-4">
                <LocationMap
                  key={property.slug}
                  latitude={property.latitude}
                  longitude={property.longitude}
                  label={`${property.name}, ${location}`}
                />
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${property.latitude},${property.longitude}`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block text-[11px] font-semibold tracking-[0.2em] text-gold-ink uppercase underline decoration-gold/50 underline-offset-4"
              >
                Open in Google Maps
              </a>
            </section>

            {property.rera ? (
              <section aria-labelledby="rera">
                <h2 id="rera" className={sectionTitle}>RERA Details</h2>
                <p className="mt-4 text-charcoal">{property.rera}</p>
              </section>
            ) : null}
          </div>

          <aside id="enquiry" aria-labelledby="enquire-heading" className="border border-gold/40 bg-white p-6 sm:p-8 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
            <h2 id="enquire-heading" className="text-[1.9rem]">Enquire Now</h2>
            <p className="mt-2 mb-7 text-sm text-grey">Share your details and our advisors will help with this opportunity.</p>
            <ContactForm
              initialInterest={property.category}
              initialLocation={property.location}
              propertySlug={property.slug}
              propertyLabel={`${property.name}, ${location}`}
            />
          </aside>
        </div>
      </Container>
    </article>
  )
}
