import { Container } from '../components/layout/Container.tsx'
import { useSeo } from '../lib/useSeo.ts'

export function TermsPage() {
  useSeo({
    title: 'Terms',
    description: 'Terms for using the Legacy Prime Estate website.',
  })

  return (
    <section className="bg-ivory pt-[calc(var(--header-h)+72px)] pb-24">
      <Container className="max-w-3xl">
        <p className="eyebrow">Legacy Prime Estate</p>
        <h1 className="mt-5 text-[2.6rem] md:text-[3.2rem]">Terms</h1>
        <span className="mt-7 block h-px w-16 bg-gold" aria-hidden="true" />
        <div className="mt-8 max-w-2xl space-y-5 leading-relaxed text-grey">
          <p>These pages describe Legacy Prime Estate and the kinds of property opportunities it advises on. They are for general information.</p>
          <p>
            Nothing on the site is an offer, a promise that a property is available, or a complete statement of price, size, specification or RERA registration. Those details are confirmed at the time of enquiry.
          </p>
          <p>Some photographs are representative and are not pictures of a specific project.</p>
          <p>Using the website, or sending an enquiry, does not by itself create a client relationship.</p>
          <p>This is a plain-language summary. Confirm it with the firm, and with your own advisers, before you rely on it.</p>
        </div>
      </Container>
    </section>
  )
}
