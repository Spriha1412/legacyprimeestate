import { Container } from '../components/layout/Container.tsx'
import { useSeo } from '../lib/useSeo.ts'

export function PrivacyPage() {
  useSeo({
    title: 'Privacy Policy',
    description: 'How Legacy Prime Estate handles details you share through this website.',
  })

  return (
    <section className="bg-ivory pt-[calc(var(--header-h)+72px)] pb-24">
      <Container className="max-w-3xl">
        <p className="eyebrow">Legacy Prime Estate</p>
        <h1 className="mt-5 text-[2.6rem] md:text-[3.2rem]">Privacy Policy</h1>
        <span className="mt-7 block h-px w-16 bg-gold" aria-hidden="true" />
        <div className="mt-8 max-w-2xl space-y-5 leading-relaxed text-grey">
          <p>This website shares information about Legacy Prime Estate and the property opportunities it presents.</p>
          <p>
            When you submit the enquiry form, your name, phone number, email address and the details of your enquiry are emailed to the Legacy Prime Estate office. The website does not keep a copy. To reach the office directly, use the address on the contact page.
          </p>
          <p>The site does not ask you to create an account. Do not send identity documents or payment details through the form.</p>
          <p>This is a plain-language summary for visitors. Confirm it with your own advisers before you rely on it for a transaction.</p>
        </div>
      </Container>
    </section>
  )
}
