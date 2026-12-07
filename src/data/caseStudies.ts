import type { CompanyLogoKey } from './companyLogos'

export type CaseCategory = 'ux' | 'product' | 'figma' | 'brand'

export type CaseStudy = {
  slug: string
  title: string
  eyebrow: string
  blurb: string
  thumb: string
  video: string
  company?: CompanyLogoKey
  category: CaseCategory
  /** Route used by the "View Case Study" link; external entries open in a new tab. */
  to: string
  cta: string
}

export const categories: { id: CaseCategory; label: string }[] = [
  { id: 'ux', label: 'User Experience' },
  { id: 'product', label: 'Product Design' },
  { id: 'figma', label: 'Figma Community' },
  { id: 'brand', label: 'Brand Identity' },
]

export const caseStudies: CaseStudy[] = [
  {
    slug: 'sf-standard',
    title: 'SF Standard',
    eyebrow: 'Media Industry + B2C',
    blurb: 'Designing a clearer reading experience for The San Francisco Standard, from discovering local reporting to understanding an article and exploring what to read next.',
    thumb: './assets/thumbs/sf-standard.jpg',
    video: './assets/video/sf-standard.mp4',
    category: 'ux',
    to: '/portfolio/sf-standard',
    cta: 'View Case Study',
  },
  {
    slug: 'webmd-search',
    company: 'webmd',
    title: 'WebMD Search',
    eyebrow: 'Health + B2C',
    blurb: 'Improving the way people find health information by providing clearer results, a more distinct content hierarchy, and better methods for navigation.',
    thumb: './assets/thumbs/webmd-search.jpg',
    video: './assets/video/webmd-search.mp4',
    category: 'ux',
    to: '/portfolio/webmd-search',
    cta: 'View Case Study',
  },
  {
    slug: 'webmd-classroom',
    company: 'webmd',
    title: 'WebMD Classroom',
    eyebrow: 'Health + Education + B2C',
    blurb: 'Making it easier to navigate and improving the way content progresses so that people can go through health education without losing their context.',
    thumb: './assets/thumbs/webmd-classroom.jpg',
    video: './assets/video/classroom.mp4',
    category: 'ux',
    to: '/portfolio/webmd-classroom',
    cta: 'View Case Study',
  },
  {
    slug: 'webmd-pharma',
    company: 'webmd',
    title: 'WebMD Pharmaceutical Database Platform',
    eyebrow: 'Health + Pharmaceuticals',
    blurb: 'Making WebMD medication information easier to find and understand, with clearer navigation, interaction checking, and layouts adapted to desktop and mobile.',
    thumb: './assets/thumbs/webmd-pharma.jpg',
    video: './assets/video/pharma.mp4',
    category: 'ux',
    to: '/portfolio/webmd-pharma',
    cta: 'View Case Study',
  },
  {
    slug: 'homegenius',
    company: 'homegenius',
    title: 'Homegenius Wizard',
    eyebrow: 'Real Estate + B2B + B2C',
    blurb: 'Helping homebuyers find local agents who offer personalized support throughout the home search process.',
    thumb: './assets/thumbs/homegenius.jpg',
    video: './assets/video/homegenius.mp4',
    category: 'ux',
    to: '/portfolio/homegenius',
    cta: 'View Case Study',
  },
  {
    slug: 'associa',
    company: 'associa',
    title: 'The Associa Book',
    eyebrow: 'Real Estate + HOA + B2B + B2C',
    blurb: 'Turning The Associa Book into a digital resource that helps employees, sales associates, and community board members find information across devices.',
    thumb: './assets/thumbs/associa.jpg',
    video: './assets/video/associa-book.mp4',
    category: 'ux',
    to: '/portfolio/associa',
    cta: 'View Case Study',
  },
  {
    slug: 'webmd-care',
    company: 'webmd',
    title: 'The WebMD Care (SaaS) Platform',
    eyebrow: 'Health + B2C+SaaS',
    blurb: 'Helping patients book appointments and connect with the right healthcare provider.',
    thumb: './assets/thumbs/webmd-care.jpg',
    video: './assets/video/webmd-care.mp4',
    category: 'product',
    to: '/portfolio/webmd-care',
    cta: 'View Case Study',
  },
  {
    slug: 'webmd-pharma-app',
    company: 'webmd',
    title: 'WebMD Pharmaceutical Database App',
    eyebrow: 'Health + Pharmaceuticals',
    blurb: 'Users can get help with finding information about medications, how to use them, and their side effects at any time and from any place.',
    thumb: './assets/thumbs/webmd-pharma-app.jpg',
    video: './assets/video/pharma-app.mp4',
    category: 'product',
    to: '/portfolio/webmd-pharma',
    cta: 'View Case Study',
  },
  {
    slug: 'tmt',
    title: 'TMT',
    eyebrow: 'Speech Therapy + Education + B2C',
    blurb: 'With expert guidance, structured exercises, and continuous support, personalized tongue therapy is provided.',
    thumb: './assets/thumbs/tmt.jpg',
    video: './assets/video/tmt-motion.gif',
    category: 'product',
    to: '/portfolio/tmt',
    cta: 'View Case Study',
  },
  {
    slug: 'digi',
    title: 'Digi - An Illustration Figma Plugin',
    eyebrow: 'Figma Plugin',
    blurb: 'Creating Digi - A Figma Plugin for Custom Avatars',
    thumb: './assets/thumbs/digi.jpg',
    video: './assets/video/digi.mp4',
    category: 'figma',
    to: '/portfolio/digi',
    cta: 'View In Figma',
  },
  {
    slug: 'crazy-8s',
    title: "Virtual Crazy 8's Workshop",
    eyebrow: 'Figma Resource + Workshop',
    blurb: "How to Conduct a Virtual Crazy 8's Workshop Exercise for Rapid Ideation.",
    thumb: './assets/thumbs/crazy8.jpg',
    video: './assets/video/crazy8.mp4',
    category: 'figma',
    to: 'https://www.figma.com/community',
    cta: 'View In Figma',
  },
  {
    slug: 'atomic',
    title: 'Atomic - Design System',
    eyebrow: 'Figma Resource + Design System',
    blurb: 'The structure of a design system from the point of view of atomic-level design thinking.',
    thumb: './assets/thumbs/atomic.jpg',
    video: './assets/video/atomic.mp4',
    category: 'figma',
    to: '/portfolio/atomic',
    cta: 'View In Figma',
  },
  {
    slug: 'gin-house',
    title: 'Gin House Jazz Club',
    eyebrow: 'Logo + Brand Design',
    blurb: "The Gin House Jazz Club is a revitalization of a century old landmark in Del Rio, Texas. It's all about music, culture and community.",
    thumb: './assets/thumbs/gin-house.jpg',
    video: './assets/video/gin-house.mp4',
    category: 'brand',
    to: '/portfolio/gin-house',
    cta: 'View Case Study',
  },
]
