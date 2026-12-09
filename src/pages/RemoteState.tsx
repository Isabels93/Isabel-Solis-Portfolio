import Breadcrumbs from '../components/Breadcrumbs'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import { DotBackground, PageTag } from '../components/ui'
import { Link, usePath } from '../lib/router'
import states from '../data/remote-states.json'
import skills from '../data/skill-index.json'
import { caseStudies } from '../data/caseStudies'

const sectorName = (value: string) => value.toLowerCase().replace(/\bit\b/g, 'IT').replace(/ & /g, ' and ')

export default function RemoteState() {
  const path = usePath()
  const state = states.find(item => path === `/areas/remote/${item.slug}`)!
  const related = states.filter(item => item.slug !== state.slug)
    .map(item => ({ ...item, relevance: item.skills.filter(skill => state.skills.includes(skill)).length }))
    .sort((a, b) => b.relevance - a.relevance || a.name.localeCompare(b.name)).slice(0, 3)

  return <div className="flex w-full flex-col bg-white">
    <DotBackground className="section-shell flex w-full flex-col section-gap">
      <SiteNav />
      <div className="hero-frame relative flex flex-col items-start gap-4">
        <Breadcrumbs />
        <PageTag>{state.name} · Remote collaboration</PageTag>
        <div className="hero-card hero-card--padded flex w-full flex-col items-start gap-6 rounded-panel border border-[#e5e5e5] bg-white shadow-sm">
          <h1 className="max-w-[26ch] text-balance text-[2.125rem] leading-tight font-semibold md:text-[2.75rem] lg:text-[3.4375rem]">Remote product designer for {state.name} teams</h1>
          <p className="max-w-[68ch] text-pretty text-[1.125rem] leading-[1.7] text-[#444]">{state.lead}</p>
          <p className="text-[0.9375rem] font-medium text-[#444]">Isabel Solis · Product Design Lead · Based in Dallas–Fort Worth, Texas</p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <Link to="/portfolio" className="site-button site-button--secondary">Explore my work</Link>
            <Link to="/contact" className="site-button">Discuss a remote role</Link>
          </div>
        </div>
      </div>
    </DotBackground>
    <main id="content" className="section-shell flex w-full flex-col gap-12">
      <section className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]" aria-labelledby="state-design-focus">
        <div className="min-w-0">
          <h2 id="state-design-focus" className="mb-4 text-pretty text-[1.625rem] font-semibold md:text-[2rem]">{state.focusTitle}</h2>
          <p className="text-[1.0625rem] leading-[1.8] text-[#444]">{state.focus}</p>
          <ul className="mt-6 flex flex-wrap gap-3" aria-label="Related design skills">{state.skills.map(slug => <li key={slug}><Link to={`/skills/${slug}`} className="inline-block rounded-detail border border-[#757575] px-4 py-3 underline-offset-4 hover:border-[#4a3aff] hover:underline">{skills.find(item => item.slug === slug)!.label}</Link></li>)}</ul>
        </div>
        <aside className="min-w-0 rounded-panel border border-[#e5e5e5] bg-white p-6">
          <h3 className="mb-3 text-[1.25rem] font-semibold">A connection to {state.name}</h3>
          <p className="leading-[1.8] text-[#444]">SelectUSA’s investment snapshot for {state.name} includes {state.sectors.map(sectorName).join(' and ')}. I’ve used that context to choose the design questions and portfolio examples on this page.</p>
          <a href={state.source.url} className="mt-4 inline-block text-[0.875rem] leading-relaxed underline underline-offset-4">{state.source.title} (PDF)</a>
        </aside>
      </section>
      <section aria-labelledby="state-case-studies">
        <h2 id="state-case-studies" className="mb-3 text-[1.625rem] font-semibold md:text-[2rem]">Start with the work</h2>
        <p className="mb-6 max-w-3xl leading-[1.8] text-[#444]">These are examples from my portfolio. Each link opens the part of the case study that relates to the question above.</p>
        <div className="grid gap-6 md:grid-cols-2">{state.examples.map(example => {
          const project = caseStudies.find(item => item.slug === example.project)!
          return <Link key={example.project} to={`${project.to}#${example.section}`} className="group flex min-w-0 flex-col overflow-hidden rounded-panel border border-[#e5e5e5] bg-white transition-[transform,border-color,box-shadow] hover:-translate-y-1 hover:border-[#4a3aff] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a3aff]">
            <img src={project.thumb} alt={project.headline} width="400" height="300" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-contain" />
            <div className="flex flex-1 flex-col items-start gap-4 p-6">
              <p className="text-[0.875rem] text-[#646464]">{project.title}</p>
              <h3 className="text-pretty text-[1.375rem] font-semibold">{project.headline}</h3>
              <p className="leading-[1.8] text-[#444]">{example.note}</p>
              <span className="mt-auto font-semibold text-[#4a3aff]">Read the case study <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
            </div>
          </Link>
        })}</div>
      </section>
      <section className="grid gap-8 rounded-panel bg-[#f3f5fd] p-6 md:p-10 lg:grid-cols-2" aria-labelledby="remote-working-arrangement">
        <div>
          <h2 id="remote-working-arrangement" className="mb-4 text-pretty text-[1.625rem] font-semibold md:text-[2rem]">Working with your {state.name} team from Texas</h2>
          <p className="text-[1.0625rem] leading-[1.8] text-[#444]">{state.remote}</p>
        </div>
        <div>
          <h3 className="mb-3 text-[1.25rem] font-semibold">Something the team can work with</h3>
          <p className="leading-[1.8] text-[#444]">I use Figma to explore a direction with colleagues. On software projects, I also use Claude and ChatGPT to prototype in the actual codebase, so the design can take the existing frameworks into account and give engineering a working starting point.</p>
          <p className="mt-4 leading-[1.8] text-[#444]"><Link to="/areas/remote" className="underline underline-offset-4">More about remote collaboration</Link> · <Link to="/recruiters" className="underline underline-offset-4">Information for recruiters</Link></p>
        </div>
      </section>
      <section className="flex flex-col items-start gap-4 rounded-panel border border-[#e5e5e5] bg-white p-6 md:p-10">
        <h2 className="text-[1.625rem] font-semibold md:text-[2rem]">Have a role or project in mind?</h2>
        <p className="max-w-3xl leading-[1.8] text-[#444]">Tell me what your {state.name} team is working on and where you could use a design perspective. I work remotely from Dallas–Fort Worth; we can discuss your role’s location requirements and how we would collaborate.</p>
        <div className="flex flex-wrap gap-4"><Link to="/contact" className="site-button">Contact Isabel</Link><a href="mailto:isabelcsolisdesign@gmail.com" className="site-button site-button--secondary">Email me</a></div>
      </section>
      <nav aria-label="More remote service areas" className="flex flex-col gap-4">
        <h2 className="text-[1.25rem] font-semibold">More remote design conversations</h2>
        <ul className="flex flex-wrap gap-4">{related.map(item => <li key={item.slug}><Link to={`/areas/remote/${item.slug}`} className="underline underline-offset-4">{item.name}</Link></li>)}</ul>
        <Link to="/areas#remote-states" className="self-start font-medium text-[#4a3aff] underline underline-offset-4">Browse all states and service areas</Link>
      </nav>
    </main>
    <SiteFooter />
  </div>
}
