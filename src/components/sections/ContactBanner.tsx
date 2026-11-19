import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'

const ease = [0.22, 0.61, 0.36, 1] as const
const viewport = { once: false, amount: 'some', margin: '0px 0px -32px 0px' } as const

export function ContactBanner() {
  const reduce = useReducedMotion()

  return (
    <section className="cta-banner" aria-labelledby="cta-banner-heading">
      <div className="cta-banner__frame">
        <motion.span
          className="cta-banner__border"
          aria-hidden="true"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewport}
          transition={{ duration: 0.55, ease }}
        />
        <motion.h2
          id="cta-banner-heading"
          className="cta-banner__title"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.7, ease, delay: reduce ? 0 : 0.5 }}
        >
          Your Next Chapter Begins With the Right Property.
        </motion.h2>
        <motion.p
          className="cta-banner__text"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.7, ease, delay: reduce ? 0 : 0.62 }}
        >
          Tell us what you’re looking for. We’ll help you find opportunities that align with your aspirations.
        </motion.p>
        <motion.div
          className="cta-banner__action"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.7, ease, delay: reduce ? 0 : 0.74 }}
        >
          <Link to="/contact" className="cta-banner__button">
            Contact Us
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
