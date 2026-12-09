import RemoteWork from './RemoteWork'
import RemoteStateDirectory from '../components/RemoteStateDirectory'
import Breadcrumbs from '../components/Breadcrumbs'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import { Link, usePath } from '../lib/router'
import locations from '../data/locations.json'
import skills from '../data/skill-index.json'
import { caseStudies } from '../data/caseStudies'
import type { ReactNode } from 'react'

function LinkedContext({ text, links }: { text: string; links: { text: string; href: string }[] }) {
  const matches = links.map(link => ({ ...link, start: text.indexOf(link.text) })).sort((a, b) => a.start - b.start)
  const content: ReactNode[] = []
  let cursor = 0
  for (const match of matches) {
    if (match.start < cursor) throw new Error(`Missing or overlapping context link: ${match.text}`)
    content.push(text.slice(cursor, match.start))
    content.push(<a key={match.start} href={match.href} className="underline decoration-[#757575] underline-offset-4 hover:text-[#4a3aff]">{match.text}</a>)
    cursor = match.start + match.text.length
  }
  return <>{content}{text.slice(cursor)}</>
}

const projectNotes: Record<string, string> = {
  'webmd-search': "The WebMD Search study involved 15 participants. See how what I observed changed the way I thought about the results page.",
  'webmd-pharma': "Read how I approached the point where a medication question meets a detailed reference page.",
  'webmd-care': "Follow the patient’s choice of a provider into the decision to book an appointment.",
  'webmd-classroom': 'See how health-education content and its sequence can help people maintain context as they move through an experience.',
  homegenius: 'Follow a guided home-search experience that gathers buyer preferences before connecting someone with an agent.',
  atomic: "See how I organized Atomic so another designer could understand the foundation and build on it.",
  associa: "Read how a familiar printed resource became a Webflow microsite while keeping a connection to the way people already used it.",
}

export default function Locations() {
  const path = usePath()
  if (path === '/areas/remote') return <RemoteWork />
  const city = locations.find(item => path === `/areas/${item.slug}`)
  const regions = [...new Set(locations.map(item => item.region))]
  const nearby = city ? locations.filter(item => item.slug !== city.slug)
    .sort((a, b) => ((a.latitude - city.latitude) ** 2 + ((a.longitude - city.longitude) * 0.84) ** 2) - ((b.latitude - city.latitude) ** 2 + ((b.longitude - city.longitude) * 0.84) ** 2)).slice(0, 3) : []

  return <div className="flex w-full flex-col bg-white">
    <header className="section-shell relative overflow-hidden bg-[#f3f5fd]">
      <SiteNav />
      <div className="hero-frame mx-auto mt-8 flex flex-col items-start gap-6">
        <Breadcrumbs />
        <h1 className="hero-card hero-card--padded w-full rounded-panel border border-[#e5e5e5] bg-white font-['Hanken_Grotesk:Medium'] text-[2.125rem] leading-tight font-medium md:text-[2.75rem] lg:text-[3.4375rem]">{city ? `Product design and UX research in ${city.name}, Texas` : 'Product design in DFW and remotely across the United States'}</h1>
        <p className="max-w-3xl text-[1.125rem] leading-[1.7] text-[#444]">{city
          ? `I’m Isabel Solis, a Dallas–Fort Worth-based Product Design Leader. I offer design services for teams in ${city.name}, with remote collaboration and a willingness to commute for agreed on-site work.`
          : "I work with teams across Dallas–Fort Worth and remotely throughout the United States. Explore your local business context, or see how we could work together from different places."}</p>
      </div>
    </header>
    <main id="content" className="section-shell mx-auto flex w-full flex-col gap-12">
      {city ? <>
        <section className="max-w-4xl">
          <h2 className="mb-4 text-[1.625rem] font-semibold md:text-[2rem]">The {city.name === 'Irving' ? 'Irving–Las Colinas' : city.name} business landscape</h2>
          <p className="text-[1.0625rem] leading-[1.8] text-[#444]"><LinkedContext text={city.context} links={city.contextLinks} /></p>
          <p className="mt-4 text-[0.875rem] leading-[1.7] text-[#646464]">Employer references describe the local economy. The portfolio examples below show my own design work.</p>
        </section>
        <section className="max-w-4xl">
          <h2 className="mb-4 text-[1.625rem] font-semibold md:text-[2rem]">{city.focus}</h2>
          <p className="text-[1.0625rem] leading-[1.8] text-[#444]">{city.brief}</p>
          <div className="mt-6 rounded-panel border border-[#e5e5e5] bg-white p-6">
            <h3 className="mb-3 text-[1.25rem] font-semibold">A starting question for your team</h3>
            <p className="text-[1.0625rem] leading-[1.7] text-[#444]">{city.question}</p>
          </div>
        </section>
        <section>
          <h2 className="mb-6 text-[1.625rem] font-semibold md:text-[2rem]">Relevant portfolio work</h2>
          <div className="grid gap-6 md:grid-cols-2">{city.projects.map(slug => {
            const project = caseStudies.find(item => item.slug === slug)!
            return <article key={slug} className="overflow-hidden rounded-panel border border-[#e5e5e5]">
              <Link to={project.to}><img src={project.thumb} alt={project.title} width="640" height="400" loading="lazy" className="aspect-[8/5] w-full object-cover" /></Link>
              <div className="flex flex-col items-start gap-4 p-6">
                <h3 className="text-[1.5rem] font-semibold"><Link to={project.to}>{project.title}</Link></h3>
                <p className="leading-[1.7] text-[#444]">{projectNotes[slug]}</p>
                <Link to={project.to} className="font-semibold underline underline-offset-4">Read the case study</Link>
              </div>
            </article>
          })}</div>
        </section>
        <section>
          <h2 className="mb-4 text-[1.625rem] font-semibold">Skills for this kind of work</h2>
          <ul className="flex flex-wrap gap-4">{city.skills.map(slug => <li key={slug}><Link to={`/skills/${slug}`} className="inline-block rounded-detail border border-[#757575] px-4 py-3 hover:underline underline-offset-4">{skills.find(item => item.slug === slug)!.label}</Link></li>)}</ul>
        </section>
        <section className="max-w-4xl">
          <h2 className="mb-4 text-[1.625rem] font-semibold">Working together in {city.name}</h2>
          <p className="leading-[1.8] text-[#444]">I’m willing to commute for agreed on-site work. We can talk through how often it would be useful to meet in person and decide on an arrangement that suits the project.</p>
          <p className="mt-4 leading-[1.8] text-[#444]">{city.name} is approximately {city.milesFromAirport.toFixed(1)} miles from DFW International Airport by straight-line measurement. This places it within the 50-mile coverage radius used for these pages; actual road distance and travel time vary.</p>
        </section>
        <section>
          <h2 className="mb-3 text-[1.375rem] font-semibold">Local references</h2>
          <ul className="flex flex-col gap-3">{city.sources.map(source => <li key={source.url}><a href={source.url} className="underline underline-offset-4">{source.title}</a></li>)}</ul>
          <p className="mt-4 text-[0.875rem] text-[#646464]">Local references researched December 6, 2026. Source reports may cover earlier reporting periods.</p>
        </section>
        <section>
          <h2 className="mb-4 text-[1.375rem] font-semibold">Explore nearby service areas</h2>
          <ul className="flex flex-wrap gap-4">{nearby.map(item => <li key={item.slug}><Link to={`/areas/${item.slug}`} className="underline underline-offset-4">{item.name}</Link></li>)}</ul>
          <p className="mt-4"><Link to="/areas" className="underline underline-offset-4">All DFW service areas</Link></p>
        </section>
      </> : <>
        <section className="max-w-4xl">
          <h2 className="mb-4 text-[1.625rem] font-semibold">A local base, with flexibility to collaborate</h2>
          <p className="leading-[1.8] text-[#444]">I’m based in Dallas–Fort Worth and willing to commute for agreed on-site collaboration. This first collection focuses on corporate campuses and active business centers within 50 straight-line miles of DFW International Airport. Work location and schedule are discussed directly; the radius is not a travel-time estimate.</p>
          <p className="mt-4 leading-[1.8] text-[#444]">Choose a location to see the business context and an example of the kind of design question we could work through together. The Irving page also covers Las Colinas.</p>
        </section>
        <section aria-labelledby="remote-service-area">
          <h2 id="remote-service-area" className="mb-6 text-[1.625rem] font-semibold md:text-[2rem]">Working beyond DFW</h2>
          <Link to="/areas/remote" className="flex flex-col items-start gap-4 rounded-panel border border-[#e5e5e5] bg-white p-6 transition-[border-color,box-shadow] hover:border-[#4a3aff] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a3aff]">
            <h3 className="text-[1.5rem] font-semibold">Remote work across the United States</h3>
            <p className="max-w-3xl leading-[1.8] text-[#444]">Available to work remotely with companies nationwide, including teams in Austin, San Francisco, and New York. See how I approach collaboration when we do not share an office.</p>
            <span className="font-semibold text-[#4a3aff]">Explore remote collaboration <span aria-hidden="true">→</span></span>
          </Link>
        </section>
        <RemoteStateDirectory />
        {regions.map(region => <section key={region}>
          <h2 className="mb-6 text-[1.625rem] font-semibold md:text-[2rem]">{region}</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{locations.filter(item => item.region === region).map(item => <article key={item.slug} className="flex flex-col items-start gap-4 rounded-panel border border-[#e5e5e5] p-6">
            <h3 className="text-[1.5rem] font-semibold"><Link to={`/areas/${item.slug}`}>{item.name === 'Irving' ? 'Irving & Las Colinas' : item.name}</Link></h3>
            <p className="leading-[1.7] text-[#444]">{item.focus}</p>
            <Link to={`/areas/${item.slug}`} className="mt-auto underline underline-offset-4">Explore design services in {item.name}</Link>
          </article>)}</div>
        </section>)}
        <section><h2 className="mb-4 text-[1.625rem] font-semibold">Explore the skills behind the services</h2><Link to="/skills" className="underline underline-offset-4">Design skills and portfolio examples</Link></section>
      </>}
      <section className="flex flex-col items-start gap-4 rounded-panel bg-[#e9dbec] p-6 md:p-10">
        <h2 className="text-[1.625rem] font-semibold">Let’s discuss the work</h2>
        <p className="max-w-3xl leading-[1.7] text-[#444]">Tell me what you’re working on and where your team is based. We can discuss the design question and how we might work together.</p>
        <Link to="/contact" className="site-button">Contact Isabel</Link>
      </section>
    </main>
    <SiteFooter />
  </div>
}
