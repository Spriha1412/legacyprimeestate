import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { propertySections } from '../../data/site.ts'
import { Container } from '../layout/Container.tsx'
import { Reveal } from '../motion/Reveal.tsx'
import { Photo } from '../ui/Photo.tsx'

const pad = (n: number) => String(n).padStart(2, '0')

export function PropertySection() {
  return (
    <section aria-labelledby="our-properties" className="bg-ivory py-20 md:py-28">
      <Container>
        <Reveal>
          <h2 id="our-properties" className="text-center text-[clamp(1.05rem,3.05vw,3.25rem)] leading-none whitespace-nowrap">
            Curated for a Premium Lifestyle
          </h2>
        </Reveal>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {propertySections.map((category, i) => (
            <li key={category.id}>
              <Reveal delay={i * 0.08}>
                <Link to={category.path} className="group relative block aspect-[4/5] overflow-hidden bg-navy">
                  <Photo
                    src={category.image}
                    alt={category.imageAlt}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-lux group-hover:scale-[1.04]"
                  />
                  <span
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,24,40,0.12)_0%,rgba(13,24,40,0.28)_42%,rgba(13,24,40,0.9)_100%)] transition-opacity duration-500"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,24,40,0.2)_0%,rgba(13,24,40,0.55)_46%,rgba(13,24,40,0.94)_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span className="absolute top-5 left-5 font-serif text-sm tracking-[0.16em] text-gold-light">{pad(i + 1)}</span>
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                    <span className="font-serif text-[1.85rem] leading-none text-ivory md:text-[2.05rem]">{category.label}</span>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ivory/40 text-ivory transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-navy-deep">
                      <ArrowUpRight size={16} strokeWidth={1.25} aria-hidden="true" />
                      <span className="sr-only">Explore {category.label}</span>
                    </span>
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
