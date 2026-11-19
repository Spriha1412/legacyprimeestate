import { existsSync } from 'node:fs'
import { properties, propertiesIn } from '../src/data/properties.ts'
import { categories, companyNav, exploreNav, heroSlides, locations, mainNav } from '../src/data/site.ts'
import { NO_PREFERENCE, validateEnquiry } from '../src/lib/validateEnquiry.ts'
import type { EnquiryValues } from '../src/lib/validateEnquiry.ts'

function assert(condition: boolean, message: string) {
  if (!condition) throw new Error(message)
}

const routes = new Set(['/', '/about', '/mission-vision', '/properties', '/developer-network', '/contact', '/privacy', '/terms', ...categories.map((c) => c.path)])
for (const item of mainNav) {
  assert(routes.has(item.to), `nav route ${item.to}`)
  for (const child of item.children ?? []) assert(routes.has(child.to), `nav route ${child.to}`)
}
for (const item of [...companyNav, ...exploreNav]) {
  const path = item.to.split('#')[0] || '/'
  assert(routes.has(path), `footer route ${item.to}`)
}

const image = (src: string) =>
  /\.(avif|gif|jpe?g|png|webp)$/i.test(src)
    ? existsSync(`public${src}`)
    : existsSync(`public${src}.webp`) && existsSync(`public${src}-sm.webp`)
const slugs = new Set<string>()
for (const property of properties) {
  assert(!slugs.has(property.slug), `duplicate slug ${property.slug}`)
  slugs.add(property.slug)
  assert(categories.some((c) => c.id === property.category), `category ${property.slug}`)
  assert(locations.some((l) => l.id === property.location), `location ${property.slug}`)
  assert(property.images.length > 0, `images ${property.slug}`)
  for (const item of property.images) assert(image(item.src), `missing image ${item.src}`)
}
for (const category of categories) {
  assert(image(category.image) && image(category.heroImage), `category images ${category.id}`)
  assert(propertiesIn(category.id).length > 0, `listings ${category.id}`)
}
for (const slide of heroSlides) assert(image(slide.image), `hero image ${slide.image}`)
for (const location of locations) assert(image(location.image), `location image ${location.image}`)

const valid: EnquiryValues = {
  fullName: 'Asha Mehra',
  phone: '+91 98765 43210',
  email: 'asha@example.com',
  interest: 'residential',
  preferredLocation: 'noida',
  message: '',
  propertySlug: '',
}
assert(Object.keys(validateEnquiry(valid)).length === 0, 'valid enquiry')
assert(Object.keys(validateEnquiry({ ...valid, preferredLocation: '' })).length === 0, 'location optional')
assert(Object.keys(validateEnquiry({ ...valid, preferredLocation: NO_PREFERENCE })).length === 0, 'no preference')
assert(validateEnquiry({ ...valid, fullName: 'A' }).fullName !== undefined, 'short name')
assert(validateEnquiry({ ...valid, email: 'not-an-email' }).email !== undefined, 'bad email')
assert(validateEnquiry({ ...valid, phone: '123' }).phone !== undefined, 'short phone')
assert(validateEnquiry({ ...valid, interest: 'premium-plots' }).interest !== undefined, 'unknown interest')
assert(validateEnquiry({ ...valid, preferredLocation: 'mumbai' }).preferredLocation !== undefined, 'unknown location')
assert(validateEnquiry({ ...valid, message: 'short' }).message !== undefined, 'short message')

console.log('selfcheck ok')
