# Legacy Prime Estate

Premium real estate advisory website. Prime Living. Lasting Legacy.

```bash
npm install
npm run dev
```

Place the supplied logo at `public/images/legacy-prime-estate-logo.png`. Until that file is present, the header and footer use a typographic wordmark.

Property records live in `src/data/properties.ts`. Testimonials live in `src/data/testimonials.ts`. Phone, email and social links live in `src/data/site.ts`.

The enquiry form validates in the browser, then emails the submission to the address in `src/data/site.ts`. The office inbox must open FormSubmit's one-time activation message before those emails are delivered.
