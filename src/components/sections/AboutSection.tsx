import { motion, useReducedMotion } from 'framer-motion'
import { aboutSummary, benefits } from '../../data/site.ts'
import { Container } from '../layout/Container.tsx'
import { Reveal } from '../motion/Reveal.tsx'
import { Button } from '../ui/Button.tsx'
import { Photo } from '../ui/Photo.tsx'
import { BenefitIcon } from './BenefitIcon.tsx'

const ease = [0.22, 1, 0.36, 1] as const

const benefitList = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
}

const benefitItem = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
}

export function AboutSection() {
  const reduce = useReducedMotion()

  return (
    <section aria-labelledby="about-heading" className="bg-white py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow">The practice</p>
              <h2 id="about-heading" className="mt-4 max-w-xl text-[2.35rem] leading-[1.06] md:text-[3.15rem]">
                Start with the life you want. We’ll find the address.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-lg leading-relaxed text-grey">{aboutSummary}</p>
              <Button to="/about" arrow className="mt-8">
                Know More
              </Button>
            </Reveal>
          </div>
          <motion.div
            className="overflow-hidden"
            initial={reduce ? false : { opacity: 0, clipPath: 'inset(8% 8% 8% 8%)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            viewport={{ once: false, amount: 'some', margin: '0px 0px -32px 0px' }}
            transition={{ duration: 1.05, ease }}
          >
            <Photo
              src="/images/about-interior"
              alt="Sunlit living room with a leather sofa, gallery wall and tall windows"
              sizes="(min-width: 1024px) 46vw, 100vw"
              className={`aspect-[5/4] w-full object-cover ${reduce ? '' : 'about-photo'}`}
            />
          </motion.div>
        </div>

        <motion.ul
          className="mt-16 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4"
          initial={reduce ? false : 'hidden'}
          animate={reduce ? 'show' : undefined}
          whileInView={reduce ? undefined : 'show'}
          viewport={{ once: false, amount: 'some', margin: '0px 0px -32px 0px' }}
          variants={benefitList}
        >
          {benefits.map((item, i) => (
            <motion.li
              key={item.id}
              variants={benefitItem}
              whileHover={reduce ? undefined : { y: -8, transition: { duration: 0.35, ease } }}
              className="group border-t-2 border-gold bg-beige/70 px-4 pt-6 pb-7 shadow-[0_0_0_rgba(20,35,56,0)] transition-shadow duration-500 hover:shadow-[0_18px_36px_rgba(20,35,56,0.1)]"
            >
              <span className="font-serif text-lg tracking-[0.14em] text-gold-ink" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="mt-5">
                <BenefitIcon name={item.icon} />
              </div>
              <p className="mt-4 font-serif text-[1.85rem] leading-[1.12] font-medium text-navy md:text-[2rem]">{item.title}</p>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  )
}
