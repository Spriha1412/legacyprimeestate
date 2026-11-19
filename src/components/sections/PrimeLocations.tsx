import { Link } from 'react-router-dom'
import { locationPath, locations } from '../../data/site.ts'
import { Container } from '../layout/Container.tsx'
import { Reveal } from '../motion/Reveal.tsx'
import { Photo } from '../ui/Photo.tsx'

export function PrimeLocations() {
  return (
    <section aria-labelledby="prime-locations" className="bg-ivory py-20 md:py-28">
      <Container>
        <Reveal>
          <p className="eyebrow">Where we work</p>
          <h2 id="prime-locations" className="mt-4 max-w-3xl text-[2.4rem] leading-[1.02] text-midnight md:text-[3.25rem]">
            Prime locations. Open one.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-slate sm:whitespace-nowrap">
            Noida, Greater Noida, the Yamuna Expressway and the wider Delhi NCR region.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {locations.map((location, i) => (
            <li key={location.id}>
              <Reveal delay={i * 0.06}>
                <Link
                  to={locationPath(location.id)}
                  className="group relative block aspect-[3/4] overflow-hidden bg-midnight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <Photo
                    src={location.image}
                    alt={location.alt}
                    widths={[520, 900]}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,19,46,0.05)_35%,rgba(16,19,46,0.78)_100%)]"
                    aria-hidden="true"
                  />
                  <span className="absolute top-5 left-5 font-serif text-sm tracking-[0.16em] text-gold-light">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="absolute right-5 bottom-5 left-5 font-serif text-[1.7rem] leading-none text-white">
                    {location.label}
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
