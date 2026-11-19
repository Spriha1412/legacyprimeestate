import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { heroSlides, heroText } from '../../data/site.ts'
import { Container } from '../layout/Container.tsx'
import { Button } from '../ui/Button.tsx'
import { Photo } from '../ui/Photo.tsx'

const SLIDE_MS = 5500

export function HeroSection() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const total = heroSlides.length
  const slide = heroSlides[index]

  const go = useCallback((step: number) => setIndex((current) => (current + step + total) % total), [total])

  useEffect(() => {
    if (reduce) return
    const timer = window.setTimeout(() => go(1), SLIDE_MS)
    return () => window.clearTimeout(timer)
  }, [index, reduce, go])

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-navy-deep"
    >
      {heroSlides.map((item, i) => (
        <div
          key={item.image}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-lux ${i === index ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        >
          <Photo
            src={item.image}
            alt={i === index ? item.alt : ''}
            widths={[1200, 2000]}
            priority
            className={`h-full w-full object-cover transition-transform duration-[6500ms] ease-linear ${i === index && !reduce ? 'scale-100' : 'scale-105'}`}
          />
        </div>
      ))}
      <div
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,24,40,0.82)_0%,rgba(13,24,40,0.5)_42%,rgba(13,24,40,0.18)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(13,24,40,0.55)_0%,rgba(13,24,40,0)_100%)]"
        aria-hidden="true"
      />

      <Container className="relative z-10 flex min-h-[100svh] max-w-[1400px] flex-col justify-end pt-[var(--header-h)] pb-8">
        <div className="max-w-[38rem] pb-16 sm:pb-20">
          <div aria-live="off">
            <AnimatePresence mode="wait" initial={false}>
              <motion.h1
                key={index}
                className="text-[2.75rem] leading-[1.02] font-normal text-ivory sm:text-[3.75rem] lg:text-[4.75rem]"
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.55, ease: [0.22, 0.61, 0.36, 1] }}
              >
                {slide.line1}
                <em className="mt-1 block font-normal text-gold-light italic">{slide.line2}</em>
              </motion.h1>
            </AnimatePresence>
          </div>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ivory/85">{heroText}</p>
          <Button to="/#our-properties" variant="gold" arrow className="mt-8">
            Explore Properties
          </Button>
        </div>

        <div className="flex justify-end">
          <div className="flex shrink-0 gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/50 text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-navy-deep"
            >
              <span className="sr-only">Previous slide</span>
              <ArrowLeft size={16} strokeWidth={1.25} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/50 text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-navy-deep"
            >
              <span className="sr-only">Next slide</span>
              <ArrowRight size={16} strokeWidth={1.25} aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  )
}
