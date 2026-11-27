// Approved copy, lightly edited from the official pages:
// https://2dot0farms.com/ (Home) and https://2dot0farms.com/biochar/ (Biochar).
const site = 'https://2dot0farms.com'

export const company = {
  name: '2dot0 Farms',
  home: `${site}/`,
  // The official Biochar page hosts the live enquiry form; this prototype has no submission endpoint.
  enquiry: `${site}/biochar/`,
  phone: '+91 9502293343',
  phoneHref: 'tel:+919502293343',
  goal: 'Our goal is to improve soil health while removing excess carbon from our planet’s atmosphere.',
} as const

export const navigation = [
  { label: 'Home', href: '#top' },
  { label: 'Biochar', href: '#biochar' },
] as const

type Topic = {
  id: string
  title: string
  kicker: string
  description: string
  image: string
  alt: string
  href: string
}

// Images are illustrative, not photographs of 2dot0 Farms.
export const topics: readonly Topic[] = [
  { id: 'soil-health', title: 'Soil Health', kicker: 'Our health', description: 'Soil health determines our health.', image: 'leaf', alt: 'Sunlit leaf covered in raindrops', href: '#regenerative' },
  { id: 'carbon-sequestration', title: 'Carbon Sequestration', kicker: 'Our survival', description: 'Carbon removal determines our survival.', image: 'hero-mobile', alt: 'Mist over forested hills and cultivated slopes', href: '#urgency' },
  { id: 'biochar-topic', title: 'Biochar', kicker: 'At warp speed', description: 'Biochar is a way to make healthy soils and carbon removal happen at warp speed.', image: 'consulting', alt: 'Two people walking along a path through a leafy plantation', href: '#biochar' },
]

export const biochar = {
  title: 'Black Gold!',
  intro: 'Those who like it love it! Biochar is one arrow that hits two big bullseyes: soil health and planet health.',
  steps: [
    { id: 'regenerative', title: 'Jump-start your regenerative journey with biochar', text: 'One of the best things to mix into our composts, and then into our soils. Take planned, strategic strides in your journey.' },
    { id: 'compost', title: 'Compost making', text: 'Let’s make the days easier, odour-free and remunerative.' },
  ],
  reasons: [
    { id: 'overconsumption', title: 'Overconsumption', text: 'The single biggest reason for most of our problems.' },
    { id: 'urgency', title: 'Urgency', text: 'To live in a habitable world, we need to act really fast, big and bold.' },
    { id: 'proven', title: 'Biochar', text: 'Proven and delivering now. A carbon dioxide removal method that vastly helps soil health.' },
  ],
  cta: 'Add char to the soils.',
} as const
