const base = 'https://beyondsustainability.in'

export const company = {
  name: 'Beyond Sustainability',
  services: `${base}/services/`,
  projects: `${base}/projects/`,
  blog: `${base}/blog/`,
  contact: `${base}/contact/`,
  email: 'beyondsustainability2040@gmail.com',
  phone: '+91 84894 46638',
  phoneHref: 'tel:+918489446638',
  address: '1029, Sukrawarpet, Coimbatore 641001',
  linkedin: 'https://www.linkedin.com/company/beyos/',
} as const

export const navigation = [
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
] as const

type Story = {
  title: string
  category: string
  image: string
  alt: string
  href: string
}
type Offering = Story & { id: string; description: string }
type Article = Story & { date: string; published: string }

export const offerings: readonly Offering[] = [
  { id: 'consulting', title: 'Corporate Sustainability Services', category: 'Advisory', description: 'Integrate environmental and social responsibility into your business strategy.', image: 'consulting', alt: 'Two people walking through a leafy plantation with a notebook', href: `${company.services}#corporate` },
  { id: 'beyos', title: 'BeyOS', category: 'Technology', description: 'Measure emissions and manage ESG data in one sustainability platform.', image: 'software', alt: 'Laptop displaying charts at a sunlit workspace', href: `${company.services}#platform` },
  { id: 'school', title: 'Beyos School', category: 'Education', description: 'Build sustainability skills through programmes for students, institutions, and professionals.', image: 'school', alt: 'Students and an educator examining plants together outdoors', href: `${company.services}#education` },
]

export const project = {
  title: 'MSME Climate Action Charter with CII',
  description: 'Beyond Sustainability worked with the Confederation of Indian Industry to help businesses in Coimbatore and Tirupur understand their climate risks, measure their emissions, and plan for net zero.',
  image: 'project',
  alt: 'Illustrative aerial view of industrial buildings among agricultural fields and trees',
}

export const articles: readonly Article[] = [
  { title: 'Leveraging Carbon Footprint Management as a Competitive Advantage', category: 'Carbon management', date: '15 December 2023', published: '2023-12-15', image: 'wind', alt: 'Wind turbines on green hills', href: `${base}/2023/12/15/leveraging-carbon-footprint-management-as-a-competitive-advantage-positioning-your-b2b-company-for-sustainable-growth/` },
  { title: 'B2B Carbon Credit Management for Small and Medium Enterprises (SMEs)', category: 'Carbon credits', date: '13 December 2023', published: '2023-12-13', image: 'leaf', alt: 'Sunlight on the veins of a rain-covered leaf', href: `${base}/2023/12/13/b2b-carbon-credit-management-for-small-and-medium-enterprises-smes/` },
  { title: 'Measuring Success: Key Performance Indicators for B2B Carbon Footprint Reduction', category: 'Emissions reporting', date: '7 December 2023', published: '2023-12-07', image: 'metrics', alt: 'Solar panels arranged in rows at a renewable energy site', href: `${base}/2023/12/07/measuring-success-key-performance-indicators-for-b2b-carbon-footprint-reduction/` },
]
