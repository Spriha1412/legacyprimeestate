import type { CategoryId, LocationId } from './site.ts'

/**
 * Property listings. Image paths omit the extension:
 * '/images/villa-pool' loads villa-pool.webp and villa-pool-sm.webp.
 * Photographs are representative until project photography is supplied.
 */

export type PropertyImage = {
  src: string
  alt: string
}

export type Property = {
  slug: string
  placeholder: boolean
  name: string
  category: CategoryId
  location: LocationId
  /** Specific address shown on cards and the detail page. `location` is the region filter. */
  place: string
  configuration: string
  area: string
  startingPrice: string
  intro: string
  images: PropertyImage[]
  /** Map pin for the stated location. */
  latitude: number
  longitude: number
  developer: string | null
  rera: string | null
  /** Badge shown on the card. When set, the listing stays in All and is left out of its category page. */
  tag: string | null
}

export const TO_BE_CONFIRMED = 'To be confirmed'

function listing(
  input: Pick<Property, 'slug' | 'name' | 'category' | 'location' | 'place' | 'intro' | 'images' | 'startingPrice' | 'latitude' | 'longitude'> &
    Partial<Pick<Property, 'configuration' | 'area' | 'developer' | 'rera' | 'tag'>>,
): Property {
  return {
    placeholder: false,
    configuration: TO_BE_CONFIRMED,
    area: TO_BE_CONFIRMED,
    developer: null,
    rera: null,
    tag: null,
    ...input,
  }
}

const onEnquiry = 'On enquiry'

export const properties: Property[] = [
  listing({
    slug: 'eldeco-7-peaks',
    name: 'Eldeco 7 Peaks',
    category: 'residential',
    tag: 'New Launch',
    location: 'greater-noida',
    place: 'Omicron, Greater Noida',
    configuration: 'Luxury apartments and penthouses',
    startingPrice: '₹2.19 Cr onward',
    developer: 'Eldeco Group',
    rera: 'RERA Approved: UPRERAPRJ106523/01/2026',
    latitude: 28.4626933,
    longitude: 77.5623219,
    intro:
      'Spacious apartments and generous penthouses, set among landscaped grounds with room to breathe.\n\nEldeco 7 Peaks by Eldeco Group in Omicron, Greater Noida is a refined residential address of airy layouts, open views and unhurried living. A home that feels expansive, calm and beautifully composed.',
    images: [
      {
        src: '/images/properties/eldeco-7-peaks.jpg',
        alt: 'Aerial view of the Eldeco 7 Peaks towers in landscaped grounds',
      },
    ],
  }),
  listing({
    slug: 'yeida-authority-plots',
    name: 'YEIDA Authority Plots',
    category: 'authority-plots',
    location: 'yamuna-expressway',
    place: 'Yamuna Expressway, Greater Noida',
    configuration: 'Authority plots',
    startingPrice: '₹58.7 Lakh',
    developer: 'YEIDA',
    latitude: 28.4513379,
    longitude: 77.5086895,
    intro:
      'Spacious, open plots on the Yamuna Expressway, ready for a home or an investment with room to grow.\n\nThese YEIDA authority plots in Greater Noida sit on a corridor shaped by the Noida International Airport, the upcoming Film City and the ease of the expressway. A clear, well-connected address with the openness to build the life, or the portfolio, you have in mind.',
    images: [
      {
        src: '/images/properties/authority-plot.jpg',
        alt: 'Aerial view of YEIDA authority plots beside an elevated expressway',
      },
    ],
  }),
  listing({
    slug: 'smartworld-le-courtyard',
    name: 'Smartworld Le Courtyard',
    category: 'commercial',
    location: 'noida',
    place: 'Sector 98, Noida Expressway',
    configuration: 'High-street retail',
    startingPrice: '₹70 Lakh onwards',
    developer: 'Smartworld',
    latitude: 28.5361112,
    longitude: 77.3596972,
    intro:
      'A vibrant high-street destination, with spacious retail floors made for brands, dining and an easy all-day lifestyle.\n\nSmartworld Le Courtyard in Sector 98, on the Noida Expressway, brings shops, restaurants, entertainment and leisure together in one prime, highly visible setting. It is designed to feel welcoming, lively and perfectly placed for the people who will gather here.',
    images: [{ src: '/images/properties/commercial-property.jpg', alt: 'Smartworld Le Courtyard, a high-street retail building at dusk' }],
  }),
  listing({
    slug: 'signature-residences-elie-saab',
    name: 'Signature Residences by Elie Saab',
    category: 'residential',
    location: 'noida',
    place: 'Sector 98, Noida',
    latitude: 28.5361112,
    longitude: 77.3596972,
    startingPrice: onEnquiry,
    intro:
      'Spacious, light-filled residences with internationally inspired design and a quietly luxurious feel.\n\nSignature Residences by Elie Saab in Sector 98, Noida pair refined architecture with sophisticated interiors and thoughtfully curated lifestyle amenities. An exclusive home for those who want comfort, elegance and a setting that feels truly their own.',
    images: [{ src: '/images/properties/luxury-residence.jpg', alt: 'Two residential towers with curved balconies' }],
  }),
  listing({
    slug: 'jaypee-greens',
    name: 'Jaypee Greens',
    category: 'ready-to-move',
    location: 'greater-noida',
    place: 'Jaypee Greens, Pari Chowk, Greater Noida',
    configuration: '2, 3, 4 & 5 BHK Apartments and Luxury Villas',
    startingPrice: onEnquiry,
    developer: 'Jaypee Group',
    latitude: 28.4654175,
    longitude: 77.5162544,
    intro:
      'Spacious apartments and independent villas in a green, golf-side township, ready for you to move in.\n\nJaypee Greens at Pari Chowk, Greater Noida offers 2, 3, 4 and 5 BHK apartments and luxury villas, including golf-course-facing homes wrapped in landscaped greens. An established, exclusive setting for a life that already feels settled. Contact us for the current inventory and latest pricing.',
    images: [
      {
        src: '/images/properties/jaypee-greens.jpg',
        alt: 'Jaypee Greens, a golf-course township with a residential tower',
      },
    ],
  }),
  listing({
    slug: 'godrej-golf-links',
    name: 'Godrej Golf Links',
    category: 'ready-to-move',
    location: 'greater-noida',
    place: 'Sector 27, Greater Noida',
    configuration: 'Studio, 2, 3 & 4 BHK Apartments and Luxury Villas',
    startingPrice: onEnquiry,
    developer: 'Godrej Properties',
    latitude: 28.4742779,
    longitude: 77.5320125,
    intro:
      'Spacious, thoughtfully planned homes beside a sweeping golf landscape, from studios to generous family residences.\n\nGodrej Golf Links in Sector 27, Greater Noida is a premium township by Godrej Properties, with studio, 2, 3 and 4 BHK apartments and luxury villas, modern amenities and green, open surroundings. A calm, well-composed place to live. Contact us for exclusive inventory and the latest pricing.',
    images: [
      {
        src: '/images/properties/godrej-golf-links.jpg',
        alt: 'Godrej Golf Links, a golf-course township with villas and apartment blocks',
      },
    ],
  }),
]

export function propertiesIn(category: CategoryId) {
  return properties.filter((item) => item.category === category && item.tag == null)
}

export function getProperty(category: string, slug: string) {
  return properties.find((item) => item.category === category && item.slug === slug)
}

export function getPropertyBySlug(slug: string) {
  return properties.find((item) => item.slug === slug)
}

export function propertyPath(property: Property) {
  return `/properties/${property.category}/${property.slug}`
}
