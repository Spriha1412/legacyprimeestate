import { developers } from '../../data/site.ts'
import { Reveal } from '../motion/Reveal.tsx'
import { Container } from '../layout/Container.tsx'
import { SectionHeading } from '../ui/SectionHeading.tsx'

/** Some logo files carry extra built-in padding or a tagline, so they need a different box to match optically. */
const logoHeight: Record<string, string> = {
  godrej: 'max-h-[52px] max-w-full',
  jaypee: 'max-h-[72px] max-w-[150px]',
  max: 'max-h-[88px] max-w-[170px]',
  gulshan: 'max-h-[76px] max-w-[168px]',
  gaurs: 'max-h-[72px] max-w-[150px]',
  experion: 'max-h-[68px] max-w-[158px]',
  eldeco: 'max-h-9 max-w-[148px]',
  adani: 'max-h-8 max-w-[168px]',
  sobha: 'max-h-10 max-w-[156px]',
  ace: 'max-h-11 max-w-[136px]',
  smartworld: 'max-h-11 max-w-[158px]',
}

function DeveloperMark({ id, name, logo }: { id: string; name: string; logo: string | null }) {
  if (!logo) {
    return <span className="text-center font-serif text-[1.45rem] leading-tight text-grey [font-variant-numeric:lining-nums]">{name}</span>
  }

  return <img src={logo} alt={name} loading="lazy" className={`${logoHeight[id] ?? 'max-h-14 max-w-[150px]'} w-auto object-contain`} />
}

/** Logos come from `developers` in site.ts; names render as neutral placeholders until a logo file is set. */
export function DeveloperNetwork({ showHeading = true, editorial = false }: { showHeading?: boolean; editorial?: boolean }) {
  const gridLogos = editorial ? developers : developers.slice(0, -1)
  const centeredLogo = editorial ? null : developers[developers.length - 1]
  return (
    <section aria-labelledby={showHeading ? 'developer-network' : undefined} aria-label={showHeading ? undefined : 'Developer partners'} className="bg-ivory py-16 md:py-24">
      <Container>
        {showHeading ? (
          <Reveal>
            {editorial ? (
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="eyebrow">Our Developer Network</p>
                  <h2 id="developer-network" className="mt-4 max-w-xl text-[2.3rem] leading-[1.08] md:text-[3rem]">
                    Building Partnerships for a Better Tomorrow
                  </h2>
                </div>
              </div>
            ) : (
              <SectionHeading id="developer-network" eyebrow="Our Developer Network" title="Building Partnerships for a Better Tomorrow" />
            )}
          </Reveal>
        ) : null}
        <Reveal delay={0.1}>
          <div className={editorial || !showHeading ? '' : 'mt-12 md:mt-14'}>
            <ul
              className={
                editorial
                  ? 'mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-8 border-y border-gold/30 py-8'
                  : 'grid grid-cols-2 border-t border-l border-gold/40 sm:grid-cols-3 lg:grid-cols-6'
              }
            >
              {gridLogos.map((developer) => (
                <li
                  key={developer.id}
                  className={
                    editorial
                      ? 'flex h-20 min-w-[140px] flex-1 items-center justify-center px-2'
                      : 'flex h-32 items-center justify-center border-r border-b border-gold/40 px-4'
                  }
                >
                  <DeveloperMark id={developer.id} name={developer.name} logo={developer.logo} />
                </li>
              ))}
            </ul>
            {centeredLogo ? (
              <div className="flex justify-center">
                <div className="flex h-32 w-1/2 items-center justify-center border-x border-b border-gold/40 px-4 sm:w-1/3 lg:w-1/6">
                  <DeveloperMark id={centeredLogo.id} name={centeredLogo.name} logo={centeredLogo.logo} />
                </div>
              </div>
            ) : null}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
