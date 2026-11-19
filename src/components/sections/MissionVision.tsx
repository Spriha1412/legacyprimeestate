import { motion, useReducedMotion } from 'framer-motion'
import { approach, commitment, mission, vision } from '../../data/site.ts'
import { Reveal } from '../motion/Reveal.tsx'
import { Photo } from '../ui/Photo.tsx'

const ease = [0.22, 1, 0.36, 1] as const
const viewport = { once: false, amount: 'some', margin: '0px 0px -32px 0px' } as const

function Portrait({ src, alt, from, className = '' }: { src: string; alt: string; from: 'left' | 'right'; className?: string }) {
  const reduce = useReducedMotion()

  return (
    <div className={`relative h-[320px] overflow-hidden sm:h-[420px] lg:h-auto lg:min-h-[560px] ${className}`}>
      {reduce ? (
        <Photo src={src} alt={alt} sizes="(min-width: 1024px) 50vw, 100vw" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.1, x: from === 'left' ? -28 : 28 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={viewport}
          transition={{ duration: 1.15, ease }}
        >
          <Photo src={src} alt={alt} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover" />
        </motion.div>
      )}
    </div>
  )
}

function Rule() {
  const reduce = useReducedMotion()
  if (reduce) return <span className="mt-7 block h-px w-16 bg-gold" aria-hidden="true" />

  return (
    <motion.span
      className="mt-7 block h-px w-16 origin-left bg-gold"
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={viewport}
      transition={{ duration: 0.7, ease, delay: 0.18 }}
    />
  )
}

function Statement({
  label,
  title,
  lead,
  paragraphs = [],
  steps = [],
}: {
  label: string
  title: string
  lead: string
  paragraphs?: readonly string[]
  steps?: readonly { title: string; text: string }[]
}) {
  const reduce = useReducedMotion()

  return (
    <div className="flex flex-col justify-center px-5 py-16 sm:px-10 lg:px-16 xl:px-20">
      <Reveal>
        <p className="eyebrow">{label}</p>
        <h2 className="mt-5 max-w-xl text-[2.1rem] leading-[1.12] md:text-[2.6rem]">{title}</h2>
      </Reveal>
      <Rule />
      <Reveal delay={0.22}>
        <p className="mt-7 max-w-xl font-serif text-[1.45rem] leading-snug text-navy italic">{lead}</p>
      </Reveal>
      {paragraphs.length > 0 ? (
        <div className="mt-6 max-w-xl">
          {paragraphs.map((paragraph, i) => (
            <Reveal key={paragraph} delay={0.32 + i * 0.1}>
              <p className={`${i === 0 ? '' : 'mt-4'} text-[15px] leading-relaxed text-charcoal`}>{paragraph}</p>
            </Reveal>
          ))}
        </div>
      ) : null}
      {steps.length > 0 ? (
        <ol className="mt-8 max-w-xl space-y-6">
          {steps.map((step, i) => {
            const body = (
              <>
                <p className="font-serif text-[1.35rem] leading-snug text-navy">
                  <span className="mr-3 text-gold-ink">{String(i + 1).padStart(2, '0')}</span>
                  {step.title}
                </p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-charcoal">{step.text}</p>
              </>
            )
            if (reduce) return <li key={step.title}>{body}</li>
            return (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewport}
                transition={{ duration: 0.7, ease, delay: 0.28 + i * 0.1 }}
              >
                {body}
              </motion.li>
            )
          })}
        </ol>
      ) : null}
    </div>
  )
}

export function MissionVision() {
  return (
    <>
      <section aria-label="Mission" className="grid bg-ivory lg:grid-cols-2">
        <Portrait src="/images/villa-terrace" alt="Modern villa with floor-to-ceiling glazing and a landscaped pool" from="left" />
        <Statement label="Our Mission" title={mission.title} lead={mission.lead} paragraphs={mission.paragraphs} />
      </section>

      <section aria-label="Vision" className="grid bg-beige/40 lg:grid-cols-2">
        <Portrait className="lg:order-2" src="/images/living-bright" alt="Double-height living room with a stone fireplace wall" from="right" />
        <Statement label="Our Vision" title={vision.title} lead={vision.lead} paragraphs={vision.paragraphs} />
      </section>

      <section aria-label="Commitment" className="grid bg-ivory lg:grid-cols-2">
        <Portrait src="/images/villa-garden" alt="Modern white villa with a pool and landscaped terrace" from="left" />
        <Statement label="Our Commitment" title={commitment.title} lead={commitment.lead} paragraphs={commitment.paragraphs} />
      </section>

      <section id="approach" aria-label="Approach" className="grid bg-beige/40 lg:grid-cols-2">
        <Portrait className="lg:order-2" src="/images/office-corridor" alt="Contemporary office interior with a long corridor and pendant lighting" from="right" />
        <Statement label="Our Approach" title={approach.title} lead={approach.lead} steps={approach.steps} />
      </section>
    </>
  )
}
