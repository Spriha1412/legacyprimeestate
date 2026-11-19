import { Container } from '../components/layout/Container.tsx'
import { PageHero } from '../components/layout/PageHero.tsx'
import { Button } from '../components/ui/Button.tsx'
import { useSeo } from '../lib/useSeo.ts'

export function NotFoundPage() {
  useSeo({ title: 'Page not found' })

  return (
    <>
      <PageHero eyebrow="Legacy Prime Estate" title="This page could not be found." image="/images/hero-1" imageAlt="" />
      <section className="bg-ivory py-16">
        <Container className="flex flex-wrap gap-4">
          <Button to="/" arrow>Return Home</Button>
          <Button to="/properties/residential" variant="outline-navy">View Properties</Button>
          <Button to="/contact" variant="outline-navy">Contact Us</Button>
        </Container>
      </section>
    </>
  )
}
