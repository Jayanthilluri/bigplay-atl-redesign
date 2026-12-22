/* Per-route SEO metadata + structured data.
   Used by the client (title updates on navigation) and by scripts/prerender.mjs
   (static <head> tags written into each page's HTML at build time). */

import { PARTY_FAQS } from './content/partyFaqs'
import { CLOSURES, HOLIDAY_HOURS } from './content/specialHours'
import { SOCIAL_LINKS } from './content/social'

export const SITE_URL = 'https://bigplayatl.com'
export const SITE_NAME = 'Big Play ATL'
export const OG_IMAGE = '/og-image.jpg' // 1200×630 JPG — works on Facebook, LinkedIn, iMessage, Slack

export type PageMeta = { path: string; title: string; description: string }

export const PAGES: PageMeta[] = [
  {
    path: '/',
    title: 'Big Play ATL | Bowling, Arcade & Laser Tag in Dunwoody, GA',
    description:
      '16 lanes of boutique bowling, 75 arcade games, 80s mini golf, laser tag, Valo Arena and Woody’s Restaurant & Bar in Dunwoody, GA. Minutes from Perimeter.',
  },
  {
    path: '/attractions',
    title: 'Bowling, Laser Tag, Arcade & Mini Golf Prices | Big Play ATL',
    description:
      'Bowling from $20 per lane/hour ($2 Tuesdays), laser tag $9, 80s mini golf $8, arcade game card bonuses and Valo Arena — all under one roof in Dunwoody.',
  },
  {
    path: '/parties',
    title: 'Kids Birthday Parties in Dunwoody, GA | Big Play ATL',
    description:
      'Hosted birthday parties with bowling, laser tag, arcade and glow golf. Packages from $350 include a host, pizza, drinks and 90 minutes of play.',
  },
  {
    path: '/events',
    title: 'Corporate Events & Team Building in Dunwoody | Big Play ATL',
    description:
      'Team building, holiday parties and group events for up to 600 guests near Perimeter Center: a private Green Room for 100, bowling, laser tag and catering.',
  },
  {
    path: '/specials',
    title: '$2 Tuesday Bowling & Weekly Specials | Big Play ATL Dunwoody',
    description:
      '$2 bowling and beers on Tuesdays, half-price cocktails, wine and arcade on Wednesdays, $5 Thursdays, $60 Friday family night and kids eat free on Sundays.',
  },
  {
    path: '/eat',
    title: 'Woody’s Restaurant & Bar Menu | Big Play ATL Dunwoody',
    description:
      'Woody’s full menu with prices: smashburgers, wings, flatbreads, 16" pizza, salmon and steak, plus cocktails, 18 oz margaritas, beer and wine.',
  },
  {
    path: '/visit',
    title: 'Hours & Directions | Big Play ATL, Dunwoody, GA',
    description:
      'Big Play ATL hours, address and directions: 2480 Mt Vernon Rd, Dunwoody, GA 30338. Free on-site parking, minutes from I-285 and GA-400. Call (470) 359-5724.',
  },
]

PAGES.push({
  path: '/players-club',
  title: 'Join the Player’s Club — VIP Deals | Big Play ATL',
  description:
    'Free to join: members-only deals, daily-special alerts, birthday perks and first access to events at Big Play ATL in Dunwoody, GA.',
})

PAGES.push({
  path: '/privacy-policy',
  title: 'Privacy Policy | Big Play ATL',
  description:
    'How Big Play Entertainment collects, uses and protects the information you share through our website, booking and inquiry forms, and Player’s Club.',
})

PAGES.push(
  {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions | Big Play ATL',
    description: 'Terms of use for the Big Play ATL website, bigplayatl.com, operated by Big Play Entertainment in Dunwoody, GA.',
  },
  {
    path: '/accessibility',
    title: 'Accessibility Statement | Big Play ATL',
    description: 'Big Play Entertainment’s commitment to an accessible website and venue, how to get help, and how to share accessibility feedback.',
  },
)

export const NOT_FOUND: PageMeta = {
  path: '/404',
  title: 'Page not found | Big Play ATL',
  description: 'This page doesn’t exist. Find bowling, laser tag, parties and more at Big Play ATL in Dunwoody, GA.',
}

export function metaFor(path: string): PageMeta {
  const clean = path.replace(/\/+$/, '') || '/'
  return PAGES.find((p) => p.path === clean) ?? NOT_FOUND
}

/* Holiday hours and closures (src/content/specialHours.ts) as Google "special hours".
   Closed days are opens = closes = 00:00. Holiday ranges are split around closed days so no
   date gets two conflicting entries. Only dates not yet past at build time are published. */
function specialHoursJsonLd() {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' })
  const next = (ymd: string) => {
    const [y, m, d] = ymd.split('-').map(Number)
    return new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10)
  }
  const pad = (h: number) => `${String(h % 24).padStart(2, '0')}:00`
  const closed = new Set(CLOSURES.map((c) => c.date))
  const out: object[] = []
  for (const h of HOLIDAY_HOURS) {
    let start: string | null = null
    for (let d = h.from > today ? h.from : today; d <= next(h.to); d = next(d)) {
      const inRun = d <= h.to && !closed.has(d)
      if (inRun && !start) start = d
      if (!inRun && start) {
        const end = (() => { const [y, m, dd] = d.split('-').map(Number); return new Date(Date.UTC(y, m - 1, dd - 1)).toISOString().slice(0, 10) })()
        out.push({ '@type': 'OpeningHoursSpecification', validFrom: start, validThrough: end, opens: pad(h.open), closes: pad(h.close) })
        start = null
      }
    }
  }
  for (const c of CLOSURES) {
    if (c.date >= today) out.push({ '@type': 'OpeningHoursSpecification', validFrom: c.date, validThrough: c.date, opens: '00:00', closes: '00:00' })
  }
  return out
}

/* schema.org LocalBusiness data — keep in sync with HOURS in chrome.tsx */
export const BUSINESS_JSONLD = {
  '@context': 'https://schema.org',
  '@type': ['EntertainmentBusiness', 'BowlingAlley'],
  '@id': `${SITE_URL}/#business`,
  name: SITE_NAME,
  alternateName: 'Big Play Entertainment',
  description:
    'Family entertainment center in Dunwoody, GA with 16 lanes of boutique bowling, 75 arcade games, laser tag, 80s mini golf, Valo Arena mixed reality, Woody’s Restaurant & Bar, kids’ birthday parties and corporate events.',
  url: SITE_URL,
  image: `${SITE_URL}${OG_IMAGE}`,
  logo: `${SITE_URL}/brand/icon-192.png`,
  hasMap: 'https://maps.app.goo.gl/WyT2gj3aWcTminr89', // Google Business Profile listing (same as MAPS_URL)
  sameAs: SOCIAL_LINKS.map((s) => s.url),
  areaServed: ['Dunwoody', 'Sandy Springs', 'Brookhaven', 'Chamblee', 'Atlanta'].map((name) => ({ '@type': 'City', name })),
  telephone: '+1-470-359-5724',
  maximumAttendeeCapacity: 600, // full venue; the Green Room holds up to 100
  priceRange: '$$',
  hasMenu: `${SITE_URL}/eat`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '2480 Mt Vernon Rd',
    addressLocality: 'Dunwoody',
    addressRegion: 'GA',
    postalCode: '30338',
    addressCountry: 'US',
  },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday'], opens: '15:00', closes: '22:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '15:00', closes: '23:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '11:00', closes: '23:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '11:00', closes: '22:00' },
  ],
  specialOpeningHoursSpecification: specialHoursJsonLd(),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Attractions, parties & events',
    itemListElement: [
      ['Bowling', '/attractions'],
      ['Laser tag', '/attractions'],
      ['Arcade', '/attractions'],
      ['80s mini golf', '/attractions'],
      ['Valo Arena mixed reality', '/attractions'],
      ['Kids birthday parties', '/parties'],
      ['Corporate events & team building', '/events'],
    ].map(([name, path]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, url: `${SITE_URL}${path}` } })),
  },
  department: {
    '@type': 'Restaurant',
    name: 'Woody’s Restaurant & Bar',
    url: `${SITE_URL}/eat`,
    hasMenu: `${SITE_URL}/eat`,
    servesCuisine: ['American', 'Burgers', 'Pizza', 'Wings'],
    telephone: '+1-470-359-5724',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2480 Mt Vernon Rd',
      addressLocality: 'Dunwoody',
      addressRegion: 'GA',
      postalCode: '30338',
      addressCountry: 'US',
    },
  },
  amenityFeature: ['Bowling', 'Laser tag', 'Arcade', '80s mini golf', 'Valo Arena mixed reality', 'Restaurant & bar'].map((name) => ({
    '@type': 'LocationFeatureSpecification',
    name,
    value: true,
  })),
}

export function jsonLdFor(path: string): object[] {
  const out: object[] = [BUSINESS_JSONLD]
  if (path === '/parties') {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: PARTY_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    })
  }
  return out
}
