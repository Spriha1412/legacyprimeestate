import { Photo } from '../ui/Photo.tsx'
import { Container } from './Container.tsx'

type PageHeroProps = {
  eyebrow: string
  title: string
  tagline?: string
  image?: string
  imageAlt?: string
}

/** Inner-page banner: same dark-left overlay and serif pairing as the home hero, shorter. */
export function PageHero({ eyebrow, title, tagline, image, imageAlt = '' }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[380px] items-end overflow-hidden bg-navy-deep pt-[var(--header-h)] md:min-h-[440px]">
      {image ? (
        <Photo src={image} alt={imageAlt} priority className="absolute inset-0 h-full w-full object-cover" />
      ) : null}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,24,40,0.88)_0%,rgba(13,24,40,0.62)_45%,rgba(13,24,40,0.2)_100%)]" aria-hidden="true" />
      <div
        className="absolute inset-x-0 top-0 h-48 bg-[linear-gradient(180deg,rgba(13,24,40,0.85)_0%,rgba(13,24,40,0.45)_50%,rgba(13,24,40,0)_100%)]"
        aria-hidden="true"
      />
      <Container className="relative pb-14 md:pb-16">
        <p className="eyebrow eyebrow-light">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-[2.6rem] leading-[1.05] text-ivory md:text-[3.6rem]">{title}</h1>
        {tagline ? <p className="mt-3 font-serif text-2xl text-gold-light italic md:text-[1.9rem]">{tagline}</p> : null}
      </Container>
    </section>
  )
}
