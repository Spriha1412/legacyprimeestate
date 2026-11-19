import { Container } from '../components/layout/Container.tsx'
import { PageHero } from '../components/layout/PageHero.tsx'
import { Reveal } from '../components/motion/Reveal.tsx'
import { BenefitIcon } from '../components/sections/BenefitIcon.tsx'
import { Photo } from '../components/ui/Photo.tsx'
import { SectionHeading } from '../components/ui/SectionHeading.tsx'
import { benefits, closingStatement, coreValues, introduction } from '../data/site.ts'
import { useSeo } from '../lib/useSeo.ts'

export function AboutPage() {
  useSeo({
    title: 'About Us',
    description: 'Legacy Prime Estate is a premium real estate advisory firm curating exceptional property opportunities across Noida, Greater Noida and the Yamuna Expressway.',
  })
  const [lead, ...rest] = introduction
  const approachAt = rest.findIndex((paragraph) => paragraph.includes('considered approach'))
  const beforeApproach = approachAt === -1 ? rest : rest.slice(0, approachAt)
  const fromApproach = approachAt === -1 ? [] : rest.slice(approachAt)

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="More Than Real Estate, A Trusted Partnership"
        image="/images/villa-pool"
        imageAlt="Contemporary white villa with timber soffits overlooking a private pool"
      />

      <section id="mission" aria-label="Company introduction" className="grid bg-ivory lg:grid-cols-[45%_55%]">
        <div className="relative h-[340px] sm:h-[460px] lg:h-auto lg:min-h-[640px]">
          <Photo src="/images/living-warm" alt="Warm, furnished living room with clerestory windows" sizes="(min-width: 1024px) 45vw, 100vw" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="px-5 py-16 sm:px-10 lg:px-16 lg:py-20 xl:px-24">
          <Reveal>
            <p className="eyebrow">Who We Are</p>
            <p className="mt-6 font-serif text-[1.6rem] leading-snug text-navy md:text-[1.8rem]">{lead}</p>
            <span className="my-8 block h-px w-16 bg-gold" aria-hidden="true" />
            {beforeApproach.length > 0 ? (
              <div className="space-y-5 leading-relaxed text-grey">
                {beforeApproach.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ) : null}
          </Reveal>
          {fromApproach.length > 0 ? (
            <div id="approach" className="mt-5">
              <Reveal>
                <div className="space-y-5 leading-relaxed text-grey">
                  {fromApproach.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>
            </div>
          ) : null}
        </div>
      </section>

      <section aria-label="What we offer" className="border-y border-gold/40 bg-ivory">
        <Container>
          <ul className="grid grid-cols-2 lg:grid-cols-4">
            {benefits.map((item, i) => (
              <li
                key={item.id}
                className={`group flex flex-col items-center gap-4 px-4 py-10 text-center transition-colors duration-500 hover:bg-navy ${i % 2 === 0 ? 'border-r border-gold/40' : ''} ${i < 2 ? 'border-b border-gold/40 lg:border-b-0' : ''} lg:border-r lg:last:border-r-0`}
              >
                <BenefitIcon name={item.icon} />
                <span className="font-serif text-[1.65rem] leading-snug font-medium text-navy transition-colors duration-500 group-hover:text-ivory md:text-[1.85rem]">
                  {item.title}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-label="Closing statement" className="bg-ivory py-20 md:py-28">
        <Container className="max-w-4xl text-center">
          <Reveal>
            <span className="mx-auto block h-px w-16 bg-gold" aria-hidden="true" />
            <blockquote className="mt-10 font-serif text-[1.9rem] leading-snug text-navy italic md:text-[2.5rem]">“{closingStatement}”</blockquote>
            <span className="mx-auto mt-10 block h-px w-16 bg-gold" aria-hidden="true" />
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="core-values" className="border-t border-gold/40 bg-ivory py-20 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading id="core-values" eyebrow="Core Values" title="The Principles Behind Every Recommendation" />
          </Reveal>
          <ul className="mt-14 grid border-t border-gold/40 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value, i) => (
              <li key={value.title} className="border-b border-gold/40 py-9 sm:px-8 sm:odd:border-r lg:border-r lg:border-b-0 lg:last:border-r-0 lg:first:pl-0">
                <Reveal delay={i * 0.08}>
                  <span className="font-serif text-lg text-gold-ink">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 text-[1.55rem]">{value.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-grey">{value.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
