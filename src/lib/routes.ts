import { caseStudies, categories } from '../data/caseStudies'
import site from '../../.figma/make/site.json'
import skills from '../data/skill-index.json'
import locations from '../data/location-index.json'

export type PageMetadata = { path: string; title: string; description: string; image: string; restricted?: boolean; group?: 'pages' | 'skills' | 'locations'; documentTitle?: string; modifiedOn?: string }
export const siteOrigin = 'https://isabelcsolis.com'
export const basePath = new URL(import.meta.env.BASE_URL, siteOrigin).pathname.replace(/\/*$/, '/')
export const aliases: Record<string, string> = { '/portfolio/ux': '/portfolio', '/password': '/portfolio' }

export function normalizePath(value: string): string {
  const path = '/' + value.split(/[?#]/)[0].replace(/^\/+|\/+$/g, '')
  return aliases[path] ?? path
}

export function publicHref(path: string): string {
  const normalized = normalizePath(path)
  return basePath + (normalized === '/' ? '' : normalized.slice(1) + '/')
}

const portrait = './assets/fbf7e.png'
const portfolioDescription = 'Simplifying complex experiences through thoughtful design.'
export const publicPages: PageMetadata[] = [
  { path: '/', title: site.title, description: 'I’m Isabel, a Product Design Leader. I help make complex products easy for people to use.', image: portrait },
  ...categories.map(category => ({
    path: category.id === 'ux' ? '/portfolio' : `/portfolio/${category.id}`,
    title: category.label,
    description: portfolioDescription,
    image: caseStudies.find(project => project.category === category.id)!.thumb,
  })),
  { path: '/about', title: 'About Me', description: 'Hi! I’m a Product Design Leader who combines human-centered design, business strategy, and technology to turn complex challenges into meaningful, scalable digital experiences.', image: portrait },
  { path: '/journal', title: 'Journal', description: 'Ideas, Experiments & Things Worth Sharing', image: './assets/journal/brain.jpg' },
  { path: '/contact', title: 'Contact', description: "Let's work together.", image: portrait },
  { path: '/ai', title: 'Ask Ollie', description: 'Enter the password to continue', image: './assets/about-ollie-avatar.png', restricted: true },
  { path: '/skills', title: 'Design Skills', documentTitle: 'Product Design Skills & Services | Isabel Solis', description: 'Explore Isabel Solis’s nine design skills, with practical approaches and links to portfolio case studies.', image: portrait, group: 'skills', modifiedOn: '2026-12-06' },
  ...skills.map(skill => ({ path: `/skills/${skill.slug}`, title: skill.title, documentTitle: `${skill.label} Services | Isabel Solis`, description: skill.description, image: caseStudies.find(project => project.slug === skill.projectSlug)!.thumb, group: 'skills' as const, modifiedOn: skill.modifiedOn })),
  { path: '/areas', title: 'Dallas–Fort Worth Design Services', documentTitle: 'DFW Product Design & UX Services | Isabel Solis', description: 'Product design and UX research for 36 Dallas–Fort Worth business centers, with portfolio examples and willingness to commute for agreed on-site collaboration.', image: portrait, group: 'locations', modifiedOn: '2026-12-06' },
  ...locations.map(city => ({ path: `/areas/${city.slug}`, title: `Product design and UX research in ${city.name}, Texas`, documentTitle: `Product Designer in ${city.name}, TX | Isabel Solis`, description: city.description, image: portrait, group: 'locations' as const, modifiedOn: city.modifiedOn })),
  ...caseStudies.filter((project, index, projects) => project.to.startsWith('/case/') && projects.findIndex(other => other.to === project.to) === index)
    .map(project => ({ path: project.to, title: project.title, description: project.blurb, image: project.thumb })),
]

export const notFoundMetadata: PageMetadata = { path: '/404', title: 'Page not found', description: 'Page not found', image: portrait, restricted: true }

export function pageMetadata(path: string) {
  const page = publicPages.find(page => page.path === normalizePath(path)) ?? notFoundMetadata
  return {
    ...page,
    title: page.documentTitle ?? (page.path === '/' ? page.title : `${page.title} | ${site.title}`),
    canonical: new URL(publicHref(page.path), siteOrigin).href,
    image: new URL(page.image, siteOrigin + basePath).href,
  }
}

export function structuredData(path: string) {
  const metadata = pageMetadata(path)
  if (metadata.restricted) return null
  const person = { '@type': 'Person', '@id': `${siteOrigin}/#isabel`, name: 'Isabel Solis', url: `${siteOrigin}${publicHref('/about')}`, sameAs: ['https://www.linkedin.com/in/isabel-solis/', 'https://medium.com/@isolis', 'https://www.figma.com/@isabelsolis'], knowsAbout: skills.map(skill => skill.label) }
  const skill = skills.find(item => path === `/skills/${item.slug}`)
  const city = locations.find(item => path === `/areas/${item.slug}`)
  const parent = path.startsWith('/skills/') ? { path: '/skills', title: 'Skills' } : path.startsWith('/areas/') ? { path: '/areas', title: 'DFW service areas' } : null
  const crumbs = [{ path: '/', title: 'Home' }, ...(parent ? [parent] : []), ...(path === '/' ? [] : [{ path, title: skill?.label ?? city?.name ?? metadata.title.split(' | ')[0] }])]
  return { '@context': 'https://schema.org', '@graph': [
    person,
    { '@type': 'WebSite', '@id': `${siteOrigin}/#website`, name: 'Isabel Solis', url: `${siteOrigin}${basePath}`, publisher: { '@id': person['@id'] } },
    { '@type': path === '/areas' ? 'CollectionPage' : 'WebPage', '@id': metadata.canonical + '#webpage', url: metadata.canonical, name: metadata.title, description: metadata.description, ...(metadata.modifiedOn ? { dateModified: metadata.modifiedOn } : {}), isPartOf: { '@id': `${siteOrigin}/#website` }, about: { '@id': person['@id'] }, ...(path === '/areas' ? { mainEntity: { '@id': metadata.canonical + '#cities' } } : {}) },
    ...(path === '/areas' ? [{ '@type': 'ItemList', '@id': metadata.canonical + '#cities', name: 'DFW design service areas', numberOfItems: locations.length, itemListElement: locations.map((location, index) => ({ '@type': 'ListItem', position: index + 1, name: location.name, url: new URL(publicHref(`/areas/${location.slug}`), siteOrigin).href })) }] : []),
    { '@type': 'BreadcrumbList', itemListElement: crumbs.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, name: crumb.title, item: new URL(publicHref(crumb.path), siteOrigin).href })) },
    ...(skill ? [{ '@type': 'Service', '@id': metadata.canonical + '#service', name: skill.label, serviceType: skill.title, description: skill.description, url: metadata.canonical, provider: { '@id': person['@id'] } }] : []),
    ...(city ? [{ '@type': 'Service', '@id': metadata.canonical + '#service', name: `Product design services in ${city.name}`, serviceType: 'Product design and UX research', description: city.description, url: metadata.canonical, provider: { '@id': person['@id'] }, areaServed: { '@type': 'City', name: city.name, containedInPlace: { '@type': 'State', name: 'Texas' } } }] : []),
  ] }
}
