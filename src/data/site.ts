export const brand = {
  name: 'Legacy Prime Estate',
  tagline: 'Prime Living. Lasting Legacy.',
  description:
    'Legacy Prime Estate is a premium real estate advisory firm curating luxury residences, commercial assets, premium plots and ready-to-move properties across Noida, Greater Noida, the Yamuna Expressway and Delhi NCR.',
  /** Two short lines shown under the logo in the footer. */
  footerLines: [
    'Homes, commercial assets and plots.',
    'In Noida, Greater Noida and Yamuna.',
  ],
}

/**
 * Phone and email are shown in the footer and on the contact page.
 * Social icons stay visible; each one links out only after its URL is set.
 */
export const contact = {
  phone: '+91 9315103004',
  email: 'legacyyestate@gmail.com',
  hours: ['Monday – Friday', '9 am to 6 pm'],
  instagram: 'https://www.instagram.com/legacyprime.estate/',
  facebook: 'https://www.facebook.com/people/Legacy-Prime/61595454507610/',
  linkedin: 'https://www.linkedin.com/in/legacy-prime-10284b450/',
}

/** RERA number. Hidden in the footer until a number is set. */
export const legal = {
  rera: null as string | null,
  disclaimer: null as string | null,
}

export const office = {
  name: 'Legacy Prime Estate',
  address: ['Office No. 18, Galleria (The Hemisphere),', 'Sector 27, Greater Noida,', 'Uttar Pradesh – 201310'],
  addressLine: 'Office No. 18, Galleria (The Hemisphere), Sector 27, Greater Noida, Uttar Pradesh – 201310.',
  mapQuery: 'Office No. 18, Galleria (The Hemisphere), Sector 27, Greater Noida, Uttar Pradesh 201310',
  latitude: 28.477066,
  longitude: 77.52874,
}

export type NavItem = {
  label: string
  to: string
  children?: readonly NavItem[]
}

export const categories = [
  {
    id: 'residential',
    label: 'Residential',
    path: '/properties/residential',
    tagline: 'Residences That Feel Like Home.',
    intro:
      'Luxury apartments, branded residences and penthouses, selected from reputed developers with an emphasis on RERA-registered projects.',
    image: '/images/properties/luxury-residence.jpg',
    imageAlt: 'Two residential towers with curved balconies',
    heroImage: '/images/properties/luxury-residence.jpg',
    heroAlt: 'Two residential towers with curved balconies',
  },
  {
    id: 'commercial',
    label: 'Commercial',
    path: '/properties/commercial',
    tagline: 'Spaces That Inspire Business and Growth.',
    intro:
      'Premium commercial addresses, including high-street retail, selected for location, developer and the way the space is meant to be used.',
    image: '/images/properties/commercial-property.jpg',
    imageAlt: 'Smartworld Le Courtyard, a high-street retail building at dusk',
    heroImage: '/images/properties/commercial-property.jpg',
    heroAlt: 'Smartworld Le Courtyard, a high-street retail building at dusk',
  },
  {
    id: 'ready-to-move',
    label: 'Ready to Move',
    path: '/properties/ready-to-move',
    tagline: 'Your Next Chapter Begins Here.',
    intro:
      'Established residential townships with apartments and villas available to move into. Inventory and the latest pricing are shared on enquiry.',
    image: '/images/properties/jaypee-greens.jpg',
    imageAlt: 'Jaypee Greens, a golf-course township with a residential tower',
    heroImage: '/images/properties/jaypee-greens.jpg',
    heroAlt: 'Jaypee Greens, a golf-course township with a residential tower',
  },
  {
    id: 'authority-plots',
    label: 'Authority Plots',
    path: '/properties/authority-plots',
    tagline: 'Land on the Yamuna Expressway.',
    intro:
      'YEIDA authority plots at Yamuna Expressway, Greater Noida, with the Noida International Airport, the upcoming Film City and the Yamuna Expressway corridor.',
    image: '/images/properties/authority-plot.jpg',
    imageAlt: 'Aerial view of YEIDA authority plots beside an elevated expressway',
    heroImage: '/images/properties/authority-plot.jpg',
    heroAlt: 'Aerial view of YEIDA authority plots beside an elevated expressway',
  },
] as const

export type CategoryId = (typeof categories)[number]['id']

export const locations = [
  {
    id: 'noida',
    label: 'Noida',
    image: '/images/location-noida',
    alt: 'Noida skyline at dusk, with an elevated metro line and residential towers',
  },
  {
    id: 'greater-noida',
    label: 'Greater Noida',
    image: '/images/location-greater-noida',
    alt: 'Greater Noida at night, with lit residential towers along a wide road',
  },
  {
    id: 'yamuna-expressway',
    label: 'Yamuna Expressway',
    image: '/images/location-yamuna-expressway',
    alt: 'The Yamuna Expressway stretching towards the horizon',
  },
  {
    id: 'delhi-ncr',
    label: 'Delhi NCR',
    image: '/images/location-delhi-ncr',
    alt: 'India Gate in New Delhi, a landmark of the Delhi NCR region',
  },
] as const

export function locationPath(id: LocationId) {
  return `/properties?location=${id}`
}

export type LocationId = (typeof locations)[number]['id']

/** Home and the properties menu show these three. Authority plots stay in All. */
export const propertySections = categories.filter((item) => item.id !== 'authority-plots')

export const propertyNav: readonly NavItem[] = [
  { label: 'All', to: '/properties' },
  ...propertySections.map((item) => ({ label: item.label, to: item.path })),
]

export const mainNav: readonly NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Mission & Vision', to: '/mission-vision' },
  { label: 'Properties', to: '/properties', children: propertyNav },
  { label: 'Our Developer Network', to: '/developer-network' },
  { label: 'Contact Us', to: '/contact' },
]

export const companyNav: readonly NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Mission & Vision', to: '/about#mission' },
  { label: 'Our Approach', to: '/mission-vision#approach' },
  { label: 'Contact Us', to: '/contact' },
]

/** Investment Advisory opens Contact until that section has its own page. */
export const exploreNav: readonly NavItem[] = [
  { label: 'Properties', to: '/properties' },
  { label: 'Residential', to: '/properties/residential' },
  { label: 'Commercial', to: '/properties/commercial' },
  { label: 'Ready to Move', to: '/properties/ready-to-move' },
  { label: 'Investment Advisory', to: '/contact' },
]

export const heroSlides = [
  {
    line1: 'Prime Living.',
    line2: 'Lasting Legacy.',
    image: '/images/hero-1',
    alt: 'Modern glass-fronted villa glowing warmly at dusk beneath mature trees',
  },
  {
    line1: 'Exceptional Spaces.',
    line2: 'Extraordinary Living.',
    image: '/images/hero-2',
    alt: 'Luxury villa terrace and pool reflecting evening light',
  },
  {
    line1: 'Invest in Tomorrow.',
    line2: 'Build Your Legacy.',
    image: '/images/hero-3',
    alt: 'Villa terrace with pool and spa at sunset',
  },
] as const

export const heroText = 'Discover distinguished properties across Noida, Greater Noida and Yamuna Expressway.'

/** Company description as supplied. Shown in full on the About page. */
export const introduction = [
  'Legacy Prime Estate is a premium real estate advisory firm dedicated to curating exceptional property opportunities across Noida, Greater Noida and the Yamuna Expressway region.',
  'With a discerning understanding of the region’s evolving real estate landscape, we specialise in an exclusive selection of luxury residences, high-end commercial assets, premium plots and distinguished ready-to-move properties.',
  'Our portfolio brings together some of the finest addresses and developments. We select inventories from some of the region’s most reputed developers. We place particular emphasis on RERA-registered developments, credible partnerships and opportunities that meet our standards of quality and value.',
  'At Legacy Prime Estate, we believe that every property decision deserves a considered approach. Our approach is centred on understanding our clients’ needs, finding the right property opportunities and providing expert guidance at every step of their real estate journey.',
  'Beyond transactions, we strive to build enduring relationships founded on trust, transparency and professional excellence.',
]

export const closingStatement =
  'We don’t simply present properties. We curate opportunities that define a lifestyle, reflect ambition and create a legacy.'

export const aboutSummary =
  'Noida, Greater Noida and the Yamuna Expressway hold more than listings. We narrow them to residences, commercial assets and plots that fit your brief, and we explain each step in plain terms.'

export const benefits = [
  { id: 'inventory', title: 'Exclusive Inventory', icon: 'building' },
  { id: 'advisory', title: 'Trusted Advisory', icon: 'shield' },
  { id: 'investment', title: 'Smart Investment Solutions', icon: 'chart' },
  { id: 'support', title: 'End-to-End Support', icon: 'handshake' },
] as const

export const mission = {
  title: 'Simple, Secure and Rewarding',
  lead: 'At Legacy Prime Estate, our mission is to make every property decision simple, secure and rewarding.',
  paragraphs: [
    'We aim to connect our clients with exceptional real estate opportunities across Noida, Greater Noida and Yamuna, offering trusted guidance, carefully selected properties and personalised service at every step.',
    'Through strong developer relationships, market knowledge and a commitment to transparency, we strive to deliver value that goes beyond a property transaction.',
  ],
}

export const vision = {
  title: 'A Rewarding Property Journey',
  lead: 'To redefine the real estate experience by bringing together exceptional properties, distinguished developments and personalised advisory, while setting higher standards in quality, service and client satisfaction.',
  paragraphs: [
    'We aspire to become a preferred real estate advisory for individuals, families and investors by building lasting relationships, delivering meaningful value and making every property journey a rewarding experience.',
  ],
}

export const commitment = {
  title: 'A Decision That Lasts',
  lead: 'At Legacy Prime Estate, we are committed to providing honest guidance, transparent dealings and personalised real estate solutions tailored to every client’s needs.',
  paragraphs: [
    'We carefully select properties and investment opportunities, work with trusted developers and ensure that every transaction is handled with professionalism and attention to detail.',
    'Our commitment goes beyond closing deals. We believe in building lasting relationships, earning trust and delivering value at every step of the property journey.',
    'Because at Legacy Prime Estate, we don’t just help you find a property; we help you make a decision that lasts.',
  ],
}

export const approach = {
  title: 'Guidance at Every Step',
  lead: 'A personal brief, clear advice, and support that continues after the transaction.',
  steps: [
    {
      title: 'Understanding Client Needs',
      text: 'We take the time to understand each client’s requirements, preferences and investment goals.',
    },
    {
      title: 'Personalised Advisory',
      text: 'We provide guidance tailored to individual requirements, whether for personal use or investment.',
    },
    {
      title: 'Transparency & Trust',
      text: 'We believe in clear communication, honest advice and transparent dealings at every stage.',
    },
    {
      title: 'End-to-End Assistance',
      text: 'From property selection to documentation, we aim to make the entire journey smooth and hassle-free.',
    },
    {
      title: 'Long-Term Relationships',
      text: 'We believe our responsibility goes beyond a transaction. Our focus is on building relationships that create lasting value.',
    },
  ],
}

export const coreValues = [
  {
    title: 'Integrity & Transparency',
    text: 'Clear, honest information at every stage, so each decision rests on what has been confirmed.',
  },
  {
    title: 'Client-Centric Advisory',
    text: 'Guidance shaped around your requirements, lifestyle and objectives rather than an unfiltered list.',
  },
  {
    title: 'Professional Excellence',
    text: 'A considered, professional approach, with particular emphasis on RERA-registered developments.',
  },
  {
    title: 'Long-Term Relationships',
    text: 'Beyond transactions, enduring relationships founded on trust, transparency and professional excellence.',
  },
] as const

/**
 * Developer partners. Set `logo` to a file in /public/images (e.g. '/images/developers/dlf.svg')
 * once an approved logo is supplied; until then a text placeholder is shown.
 */
export const developers = [
  { id: 'dlf', name: 'DLF', logo: '/images/developers/dlf.svg' as string | null },
  { id: 'godrej', name: 'Godrej Properties', logo: '/images/developers/godrej.png' as string | null },
  { id: 'm3m', name: 'M3M', logo: '/images/developers/m3m.png' as string | null },
  { id: 'jaypee', name: 'Jaypee Group', logo: '/images/developers/jaypee.svg' as string | null },
  { id: 'gulshan', name: 'Gulshan', logo: '/images/developers/gulshan.png' as string | null },
  { id: 'eldeco', name: 'Eldeco', logo: '/images/developers/eldeco.png' as string | null },
  { id: 'adani', name: 'Adani Realty', logo: '/images/developers/adani.svg' as string | null },
  { id: 'gaurs', name: 'Gaurs', logo: '/images/developers/gaurs.png' as string | null },
  { id: 'sobha', name: 'Sobha Realty', logo: '/images/developers/sobha.png' as string | null },
  { id: 'max', name: 'Max Estates', logo: '/images/developers/max-estates.svg' as string | null },
  { id: 'ace', name: 'ACE', logo: '/images/developers/ace.png' as string | null },
  { id: 'experion', name: 'Experion', logo: '/images/developers/experion.webp' as string | null },
  { id: 'smartworld', name: 'Smartworld', logo: '/images/developers/smartworld.webp' as string | null },
]

export const developerCriteria = [
  {
    title: 'RERA Registration',
    text: 'Particular emphasis on RERA-registered developments, with registration details shared where they are supplied.',
  },
  {
    title: 'Reputed Developers',
    text: 'Inventories selected from some of the region’s most reputed developers.',
  },
  {
    title: 'Credible Partnerships',
    text: 'Relationships built on transparency, so the information we share with you is clear and verifiable.',
  },
  {
    title: 'Quality & Value',
    text: 'Opportunities that meet our standards of quality and value before they are presented to clients.',
  },
] as const

export const interestOptions = categories.map((item) => ({ id: item.id, label: item.label }))

export function categoryById(id: string) {
  return categories.find((item) => item.id === id)
}

export function locationById(id: string) {
  return locations.find((item) => item.id === id)
}

export function mapLinkUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapQuery)}`
}
