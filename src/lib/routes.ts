import { caseStudies, categories } from '../data/caseStudies'
import site from '../../.figma/make/site.json'
import skills from '../data/skill-index.json'
import locations from '../data/location-index.json'
import remoteStates from '../data/remote-state-index.json'
import approaches from '../data/approach-index.json'
import toolkit from '../data/toolkit-index.json'
import guide from '../data/portfolio-guide.json'
import seoMetadata from '../data/seo-metadata.json'
import caseSections from '../data/case-sections.json'

export type PageMetadata = { path: string; title: string; description: string; image: string; restricted?: boolean; group?: 'pages' | 'skills' | 'locations' | 'approach' | 'toolkit'; documentTitle?: string; modifiedOn?: string }
export const siteOrigin = 'https://isabelcsolis.com'
export const basePath = new URL(import.meta.env.BASE_URL, siteOrigin).pathname.replace(/\/*$/, '/')
export const aliases: Record<string, string> = {
  '/portfolio/product': '/portfolio',
  '/skills/html-css': '/skills/front-end-development',
  '/portfolio/webmd-search-experience': '/',
  '/archive/about': '/about',
  '/archive/blog': '/journal',
  '/portfolio/figma': '/portfolio/engineering',
  '/portfolio/development': '/portfolio/engineering',
  '/portfolio/ux': '/portfolio', '/password': '/portfolio',
  ...Object.fromEntries(approaches.map(item => [`/approach/${item.slug}`, `/about/${item.slug}`])),
  ...Object.fromEntries(toolkit.map(item => [`/toolkit/${item.slug}`, `/about/${item.slug}`])),
  ...Object.fromEntries(caseStudies.filter(item => item.to.startsWith('/portfolio/')).map(item => [`/case/${item.to.split('/').at(-1)}`, item.to])),
}

export function normalizePath(value: string): string {
  const path = '/' + value.split(/[?#]/)[0].replace(/^\/+|\/+$/g, '')
  return aliases[path] ?? path
}

export function publicHref(path: string): string {
  const normalized = normalizePath(path)
  const suffix = path.match(/[?#].*$/)?.[0] ?? ''
  return basePath + (normalized === '/' ? '' : normalized.slice(1) + '/') + suffix
}

const portrait = './assets/fbf7e.png'
export const portfolioDescription = "These case studies walk through how the work took shape. I share what I learned along the way and how it influenced the design decisions we made as a team."
export const publicPages: PageMetadata[] = [
  { path: '/', title: site.title, description: 'I’m Isabel, a Product Design Lead. I’m inspired by what’s possible and love building complex experiences.', image: portrait, modifiedOn: '2026-12-13' },
  ...categories.map(category => ({
    path: category.id === 'ux' ? '/portfolio' : `/portfolio/${category.id}`,
    title: category.id === 'ux' ? 'Portfolio' : category.label,
    description: portfolioDescription,
    modifiedOn: '2026-12-12',
    image: caseStudies.find(project => project.category === category.id)!.thumb,
  })),
  { path: '/guide', title: 'Portfolio Guide', description: "Explore Isabel Solis’s research, product judgment, collaboration, systems thinking, and implementation through direct links to portfolio evidence.", image: portrait, modifiedOn: '2026-12-13' },
  { path: '/recruiters', title: 'For recruiters', description: 'Meet Isabel Solis, a Product Design Lead available for US remote work. Review evidence for five design responsibilities, then find her résumé and contact details.', image: './assets/isabel-ollie-home-1086.webp', modifiedOn: '2026-12-13' },
  { path: '/about', title: 'About Me', description: "Meet Isabel Solis, a Product Design Leader who helps teams understand where people get stuck and work out which design changes are worth making.", image: './assets/isabel-graduation-portrait.jpeg', modifiedOn: '2026-12-07' },
  { path: '/journal', title: 'Journal', description: 'Ideas, Experiments & Things Worth Sharing', image: './assets/journal/brain.jpg', modifiedOn: '2026-12-07' },
  { path: '/contact', title: 'Contact', description: "Let's work together.", image: portrait, modifiedOn: '2026-12-07' },
  { path: '/ai', title: 'Ask Ollie', description: 'Ask Ollie which of Isabel’s projects would be a useful place to start and how she approached the work.', image: './assets/optimized/about-ollie-avatar.webp', restricted: true },
  { path: '/skills', title: 'Design Skills', documentTitle: 'Product Design Skills & Services | Isabel Solis', description: "See how I think through a design problem, with examples that follow the work into my own projects.", image: portrait, group: 'skills', modifiedOn: '2026-12-12' },
  ...skills.map(skill => ({ path: `/skills/${skill.slug}`, title: skill.title, documentTitle: `${skill.label} Services | Isabel Solis`, description: skill.description, image: caseStudies.find(project => project.slug === skill.projectSlug)!.thumb, group: 'skills' as const, modifiedOn: skill.modifiedOn })),
  ...approaches.map(approach => ({ path: `/about/${approach.slug}`, title: approach.title, documentTitle: `${approach.label}: My Design Approach | Isabel Solis`, description: approach.description, image: caseStudies.find(project => project.slug === approach.projectSlug)!.thumb, group: 'approach' as const, modifiedOn: approach.modifiedOn })),
  ...toolkit.map(tool => ({ path: `/about/${tool.slug}`, title: tool.title, documentTitle: `${tool.label}: My Design Toolkit | Isabel Solis`, description: tool.description, image: caseStudies.find(project => project.slug === tool.projectSlug)!.thumb, group: 'toolkit' as const, modifiedOn: tool.modifiedOn })),
  { path: '/areas', title: 'Service areas', documentTitle: 'DFW & Remote UX Design Services | Isabel Solis', description: 'Work with Isabel Solis in Dallas–Fort Worth or remotely across the United States. Explore service areas and relevant product design case studies.', image: portrait, group: 'locations', modifiedOn: '2026-12-08' },
  { path: '/areas/remote', title: 'Remote work', documentTitle: 'Remote Product Designer for US Teams | Isabel Solis', description: 'Isabel Solis is available for remote product design work across the United States, including Austin, San Francisco, and New York. Explore her approach.', image: portrait, group: 'locations', modifiedOn: '2026-12-08' },
  ...remoteStates.map(state => ({ path: `/areas/remote/${state.slug}`, title: `Remote product designer for ${state.name} teams`, documentTitle: `Remote Product Designer for ${state.name} Teams | Isabel Solis`, description: state.description, image: './assets/isabel-ollie-home-1086.webp', group: 'locations' as const, modifiedOn: state.modifiedOn })),
  ...locations.map(city => ({ path: `/areas/${city.slug}`, title: `Product design and UX research in ${city.name}, Texas`, documentTitle: `Product Designer in ${city.name}, TX | Isabel Solis`, description: city.description, image: portrait, group: 'locations' as const, modifiedOn: city.modifiedOn })),
  ...caseStudies.filter((project, index, projects) => project.to.startsWith('/portfolio/') && projects.findIndex(other => other.to === project.to) === index)
    .map(project => ({ path: project.to, title: project.title, description: project.blurb, image: project.thumb, modifiedOn: ['engineering', 'design-systems', 'artificial-intelligence'].includes(project.category) ? '2026-12-12' : '2026-12-10' })),
]

export const notFoundMetadata: PageMetadata = { path: '/404', title: 'Page not found', description: 'That page could not be found. Explore Isabel Solis’s current portfolio or return to the homepage.', image: portrait, restricted: true }

export function pageMetadata(path: string) {
  const page = publicPages.find(page => page.path === normalizePath(path)) ?? notFoundMetadata
  const seo = (seoMetadata as Record<string, { title: string; description: string }>)[page.path]
  const title = seo?.title ?? page.documentTitle ?? (page.path === '/' ? page.title : `${page.title} | Isabel Solis`)
  return {
    ...page,
    ...(seo ?? {}),
    title,
    imageAlt: title.split(' | ')[0],
    canonical: new URL(publicHref(page.path), siteOrigin).href,
    image: new URL(page.image, siteOrigin + basePath).href,
  }
}

/** Visible and structured breadcrumbs share the canonical URL hierarchy. */
export function pageBreadcrumbs(value: string): { path: string; title: string }[] {
  const path = normalizePath(value)
  const page = publicPages.find(item => item.path === path)
  const skill = skills.find(item => path === `/skills/${item.slug}`)
  const city = locations.find(item => path === `/areas/${item.slug}`)
  const state = remoteStates.find(item => path === `/areas/remote/${item.slug}`)
  if (state) return [{ path: '/', title: 'Home' }, { path: '/areas', title: 'Service areas' }, { path: '/areas/remote', title: 'Remote work' }, { path, title: state.name }]
  const guide = [...approaches, ...toolkit].find(item => path === `/about/${item.slug}`)
  const parent = path.startsWith('/about/') ? { path: '/about', title: 'About me' }
    : path.startsWith('/portfolio/') ? { path: '/portfolio', title: 'Portfolio' }
    : path.startsWith('/skills/') ? { path: '/skills', title: 'Skills' }
    : path.startsWith('/areas/') ? { path: '/areas', title: 'Service areas' } : null
  return [{ path: '/', title: 'Home' }, ...(parent ? [parent] : []),
    ...(path === '/' ? [] : [{ path, title: skill?.label ?? city?.name ?? guide?.label ?? page?.title ?? 'Page not found' }])]
}

export function structuredData(path: string) {
  const metadata = pageMetadata(path)
  if (metadata.restricted) return null
  const person = { '@type': 'Person', '@id': `${siteOrigin}/#isabel`, name: 'Isabel Solis', jobTitle: 'Product Design Leader', description: guide.summary, homeLocation: { '@type': 'Place', name: 'Dallas–Fort Worth, Texas' }, url: `${siteOrigin}${publicHref('/about')}`, sameAs: ['https://www.linkedin.com/in/isabel-solis/', 'https://medium.com/@isolis', 'https://www.figma.com/@isabelsolis'], knowsAbout: skills.map(skill => skill.label) }
  path = normalizePath(path)
  const skill = skills.find(item => path === `/skills/${item.slug}`)
  const city = locations.find(item => path === `/areas/${item.slug}`)
  const state = remoteStates.find(item => path === `/areas/remote/${item.slug}`)
  const project = caseStudies.find(item => item.to === path)
  const sections = caseSections[path.split('/').at(-1) as keyof typeof caseSections]
  const crumbs = pageBreadcrumbs(path)
  return { '@context': 'https://schema.org', '@graph': [
    person,
    { '@type': 'WebSite', '@id': `${siteOrigin}/#website`, name: 'Isabel Solis', description: guide.summary, url: `${siteOrigin}${basePath}`, publisher: { '@id': person['@id'] } },
    { '@type': path === '/about' ? 'ProfilePage' : ['/areas', '/guide'].includes(path) ? 'CollectionPage' : 'WebPage', '@id': metadata.canonical + '#webpage', url: metadata.canonical, name: metadata.title, description: metadata.description, ...(metadata.modifiedOn ? { dateModified: metadata.modifiedOn } : {}), isPartOf: { '@id': `${siteOrigin}/#website` }, about: { '@id': person['@id'] }, inLanguage: 'en', ...(path === '/about' ? { mainEntity: { '@id': person['@id'] } } : project ? { mainEntity: { '@id': metadata.canonical + '#case-study' } } : {}), ...(path === '/areas' ? { mainEntity: { '@id': metadata.canonical + '#cities' } } : {}) },
    ...(project ? [{ '@type': 'CreativeWork', '@id': metadata.canonical + '#case-study', name: project.title, description: project.blurb, url: metadata.canonical, genre: 'Design case study', inLanguage: 'en', author: { '@id': person['@id'] }, image: metadata.image, keywords: project.eyebrow, isPartOf: { '@id': metadata.canonical + '#webpage' }, ...(sections ? { hasPart: Object.entries(sections).map(([id, name]) => ({ '@type': 'CreativeWork', name, url: metadata.canonical + '#' + id })) } : {}) }] : []),
    ...(path === '/areas' ? [{ '@type': 'ItemList', '@id': metadata.canonical + '#cities', name: 'DFW and remote design service areas', numberOfItems: locations.length + 1, itemListElement: [...locations.map((location, index) => ({ '@type': 'ListItem', position: index + 1, name: location.name, url: new URL(publicHref(`/areas/${location.slug}`), siteOrigin).href })), { '@type': 'ListItem', position: locations.length + 1, name: 'Remote work across the United States', url: new URL(publicHref('/areas/remote'), siteOrigin).href }] }] : []),
    ...(['/areas', '/areas/remote'].includes(path) ? [{ '@type': 'ItemList', '@id': metadata.canonical + '#states', name: 'Remote product design by state', numberOfItems: remoteStates.length, itemListElement: remoteStates.map((state, index) => ({ '@type': 'ListItem', position: index + 1, name: state.name, url: new URL(publicHref(`/areas/remote/${state.slug}`), siteOrigin).href })) }] : []),
    { '@type': 'BreadcrumbList', itemListElement: crumbs.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, name: crumb.title, item: new URL(publicHref(crumb.path), siteOrigin).href })) },
    ...(skill ? [{ '@type': 'Service', '@id': metadata.canonical + '#service', name: skill.label, serviceType: skill.title, description: skill.description, url: metadata.canonical, provider: { '@id': person['@id'] } }] : []),
    ...(path === '/areas/remote' ? [{ '@type': 'Service', '@id': metadata.canonical + '#service', name: 'Remote product design for US teams', serviceType: 'Product design and UX research', description: metadata.description, url: metadata.canonical, provider: { '@id': person['@id'] }, areaServed: { '@type': 'Country', name: 'United States' }, availableChannel: { '@type': 'ServiceChannel', serviceUrl: new URL(publicHref('/contact'), siteOrigin).href } }] : []),
    ...(state ? [{ '@type': 'Service', '@id': metadata.canonical + '#service', name: `Remote product design for ${state.name} teams`, serviceType: 'Remote product design and UX research', description: state.description, url: metadata.canonical, provider: { '@id': person['@id'] }, areaServed: { '@type': 'State', name: state.name, containedInPlace: { '@type': 'Country', name: 'United States' } }, availableChannel: { '@type': 'ServiceChannel', serviceUrl: new URL(publicHref('/contact'), siteOrigin).href } }] : []),
    ...(city ? [{ '@type': 'Service', '@id': metadata.canonical + '#service', name: `Product design services in ${city.name}`, serviceType: 'Product design and UX research', description: city.description, url: metadata.canonical, provider: { '@id': person['@id'] }, areaServed: { '@type': 'City', name: city.name, containedInPlace: { '@type': 'State', name: 'Texas' } } }] : []),
  ] }
}
