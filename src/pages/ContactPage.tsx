import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { OfficeMap } from '../components/contact/OfficeMap.tsx'
import { ContactForm } from '../components/forms/ContactForm.tsx'
import { Container } from '../components/layout/Container.tsx'
import { PageHero } from '../components/layout/PageHero.tsx'
import { Reveal } from '../components/motion/Reveal.tsx'
import { getPropertyBySlug } from '../data/properties.ts'
import { categoryById, contact, locationById, mapLinkUrl, office } from '../data/site.ts'
import { useSeo } from '../lib/useSeo.ts'

export function ContactPage() {
  useSeo({
    title: 'Contact Us',
    description: 'Visit Legacy Prime Estate at Office No. 18, Galleria (The Hemisphere), Sector 27, Greater Noida. Call +91 9315103004 or email legacyyestate@gmail.com. Office hours are Monday to Friday, 9 am to 6 pm.',
  })
  const [params] = useSearchParams()
  const property = getPropertyBySlug(params.get('property') ?? '')
  const interest = params.get('interest') ?? ''
  const location = property ? property.place || locationById(property.location)?.label : undefined

  return (
    <>
      <PageHero
        eyebrow="Let’s Connect"
        title="Find Your Perfect Property"
        tagline="with Confidence."
        image="/images/villa-day"
        imageAlt="Contemporary villa with a pool under a clear sky"
      />

      <section aria-label="Contact details and enquiry form" className="bg-ivory py-16 md:py-24">
        <Container className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-x-16 lg:gap-y-8">
          <Reveal>
            <p className="eyebrow">Our Office</p>
            <h2 className="mt-4 text-[2.1rem] leading-tight md:text-[2.6rem]">Visit Us</h2>
            <ul className="mt-8 space-y-6 border-t border-gold/40 pt-8 text-charcoal">
              <li className="flex gap-4">
                <MapPin size={20} strokeWidth={1.25} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                <address className="leading-relaxed not-italic">
                  <strong className="font-semibold text-navy">{office.name}</strong>
                  {office.address.map((line) => (
                    <span key={line} className="block">{line}</span>
                  ))}
                  <a href={mapLinkUrl()} target="_blank" rel="noreferrer" className="mt-3 inline-block text-[11px] font-semibold tracking-[0.2em] text-gold-ink uppercase underline decoration-gold/50 underline-offset-4">
                    Open in Google Maps
                  </a>
                </address>
              </li>
              {contact.phone ? (
                <li className="flex items-center gap-4">
                  <Phone size={20} strokeWidth={1.25} className="shrink-0 text-gold" aria-hidden="true" />
                  <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
                </li>
              ) : null}
              {contact.email ? (
                <li className="flex items-center gap-4">
                  <Mail size={20} strokeWidth={1.25} className="shrink-0 text-gold" aria-hidden="true" />
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </li>
              ) : null}
              <li className="flex gap-4">
                <Clock size={20} strokeWidth={1.25} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                <p>
                  <span className="block font-semibold text-navy">Office Hours</span>
                  {contact.hours.map((line) => (
                    <span key={line} className="block">{line}</span>
                  ))}
                </p>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div id="enquiry" className="border border-gold/40 bg-white p-6 sm:p-10 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-ink uppercase">Private enquiry</p>
              <h2 className="mt-3 text-[2rem]">Send an Enquiry</h2>
              <p className="mt-2 mb-8 text-sm text-grey">Tell us what you are looking for and our advisors will guide you from there.</p>
              <ContactForm
                key={`${property?.slug ?? ''}-${interest}`}
                initialInterest={property?.category ?? (categoryById(interest) ? interest : '')}
                initialLocation={property?.location ?? ''}
                propertySlug={property?.slug ?? ''}
                propertyLabel={property ? `${property.name}, ${location}` : ''}
              />
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mb-3 text-[11px] font-semibold tracking-[0.22em] text-gold-ink uppercase">The office on the map</p>
            <div className="rounded-[1.75rem] border border-gold/40 bg-white p-3 sm:p-4">
              <OfficeMap />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
