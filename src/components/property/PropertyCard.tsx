import { ArrowRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { TO_BE_CONFIRMED, propertyPath } from '../../data/properties.ts'
import type { Property } from '../../data/properties.ts'
import { categoryById, locationById } from '../../data/site.ts'
import { Photo } from '../ui/Photo.tsx'

export function PropertyCard({ property }: { property: Property }) {
  const path = propertyPath(property)
  const location = property.place || locationById(property.location)?.label || property.location
  const category = property.tag ?? categoryById(property.category)?.label ?? property.category
  const cover = property.images[0]
  const facts = [
    ['Configuration', property.configuration],
    ['Area', property.area],
    ['Starting price', property.startingPrice],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]) && entry[1] !== TO_BE_CONFIRMED)

  return (
    <article className="group flex h-full flex-col bg-white">
      <Link to={path} className="relative block aspect-[4/3] overflow-hidden bg-navy" tabIndex={-1} aria-hidden="true">
        {cover ? (
          <Photo
            src={cover.src}
            alt=""
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-[1100ms] ease-lux group-hover:scale-[1.05]"
          />
        ) : null}
        <span className="pointer-events-none absolute inset-3 border border-ivory/0 transition-colors duration-500 group-hover:border-gold/80" aria-hidden="true" />
        <span className="absolute top-5 left-5 bg-navy/90 px-3 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-ivory uppercase">
          {category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col border border-t-0 border-gold/30 px-6 py-6 md:px-7">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] text-gold-ink uppercase">
          <MapPin size={13} strokeWidth={1.5} aria-hidden="true" />
          {location}
        </p>
        <h3 className="mt-3 text-[1.7rem] leading-tight">
          <Link to={path} className="transition-colors hover:text-gold-ink">
            {property.name}
          </Link>
        </h3>

        {facts.every(([, value]) => value === TO_BE_CONFIRMED) ? (
          <p className="mt-5 border-y border-gold/30 py-3 text-[13px] leading-snug text-grey">
            Configuration, area and price are confirmed at enquiry.
          </p>
        ) : (
          <dl className="mt-5 border-y border-gold/30">
            {facts.map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-4 border-b border-gold/20 py-2.5 last:border-b-0">
                <dt className="shrink-0 text-[10px] font-semibold tracking-[0.16em] text-grey uppercase">{label}</dt>
                <dd className="min-w-0 text-right text-[13px] leading-snug text-navy">{value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <Link
            to={path}
            className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-navy uppercase transition-colors hover:text-gold-ink"
          >
            View Details
            <ArrowRight size={14} strokeWidth={1.25} aria-hidden="true" />
            <span className="sr-only">for {property.name} in {location}</span>
          </Link>
          <Link
            to={`/contact?property=${property.slug}#enquiry`}
            className="border border-navy/25 px-4 py-2.5 text-[10.5px] font-semibold tracking-[0.2em] text-navy uppercase transition-colors hover:border-navy hover:bg-navy hover:text-ivory"
          >
            Enquire Now
            <span className="sr-only"> about {property.name} in {location}</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
