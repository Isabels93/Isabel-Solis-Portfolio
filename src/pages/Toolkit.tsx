import Breadcrumbs from '../components/Breadcrumbs'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import { DotBackground, PageTag } from '../components/ui'
import { Link, usePath } from '../lib/router'
import { publicHref } from '../lib/routes'
import { tools } from '../data/toolkit'
import { caseStudies } from '../data/caseStudies'
import sections from '../data/case-sections.json'

export default function Toolkit() {
  const path = usePath()
  const tool = tools.find(item => path === `/about/${item.slug}`)!

  return <div className="flex w-full flex-col bg-white">
    <DotBackground className="section-shell flex w-full flex-col items-center section-gap">
      <SiteNav />
      <div className="hero-frame relative flex flex-col items-start gap-[0.875rem]">
        <Breadcrumbs />
        <PageTag>Toolkit</PageTag>
        <div className="hero-card hero-card--padded flex w-full flex-col gap-6 rounded-panel border border-[#e5e5e5] bg-white shadow-sm">
          <h1 className="font-['Hanken_Grotesk:Medium'] text-[2.125rem] leading-tight font-medium md:text-[2.75rem] lg:text-[3.4375rem]">{tool.title}</h1>
          <p className="max-w-[70ch] text-[1.125rem] leading-[1.7]">{tool.intro}</p>
        </div>
      </div>
    </DotBackground>

    <main className="section-shell flex w-full flex-col gap-12">
      <section className="max-w-4xl">
        <h2 className="mb-4 text-[1.625rem] font-semibold md:text-[2rem]">Where it fits in my workflow</h2>
        <p className="text-[1.0625rem] leading-[1.8]">{tool.workflow}</p>
      </section>

      <section aria-label={`Ways I use ${tool.label}`}>
        <ol className="flex flex-col gap-10">{tool.uses.map((use, index) => {
          const project = caseStudies.find(item => item.slug === use.example.slug)!
          const casePath = project.to.replace(/^\/portfolio\//, '') as keyof typeof sections
          const section = sections[casePath] as Record<string, string>
          const sectionTitle = section[use.example.section]
          const destination = `${project.to}#${use.example.section}`
          return <li key={use.title} className="grid items-start gap-6 border-b border-[#e5e5e5] pb-10 last:border-b-0 last:pb-0 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-10">
            <div className="min-w-0">
              <p aria-hidden="true" className="mb-3 text-[0.875rem] font-semibold tracking-widest text-[#4a3aff]">{String(index + 1).padStart(2, '0')}</p>
              <h2 className="mb-4 text-[1.625rem] leading-tight font-semibold md:text-[2rem]">{use.title}</h2>
              <p className="max-w-[68ch] text-[1.0625rem] leading-[1.8]">{use.text}</p>
            </div>
            <aside className="min-w-0 rounded-panel border border-[#e5e5e5] bg-white p-6 md:p-8" aria-label={`Project example: ${project.title}`}>
              <p className="mb-3 text-[0.75rem] font-semibold tracking-widest uppercase">In the project</p>
              <h3 className="mb-3 text-[1.375rem] font-semibold"><Link to={destination} className="underline decoration-[#4a3aff]/40 underline-offset-4 hover:decoration-[#4a3aff]">{project.title}</Link></h3>
              <p className="mb-4 text-[0.875rem] leading-[1.6]">{sectionTitle}</p>
              <p className="mb-5 text-[1rem] leading-[1.75]">{use.example.text}</p>
              <Link to={destination} className="font-semibold underline underline-offset-4">View this section <span aria-hidden="true">↗</span><span className="sr-only">: {sectionTitle} in {project.title}</span></Link>
            </aside>
          </li>
        })}</ol>
      </section>

      {tool.reading && <section className="max-w-4xl">
        <h2 className="mb-4 text-[1.625rem] font-semibold md:text-[2rem]">Related writing</h2>
        <a href={tool.reading.href} className="text-[1.0625rem] underline underline-offset-4">{tool.reading.title}</a>
      </section>}

      <section>
        <h2 className="mb-6 text-[1.625rem] font-semibold md:text-[2rem]">Tools I use alongside {tool.label}</h2>
        <div className="grid gap-6 md:grid-cols-3">{tool.related.map(slug => {
          const related = tools.find(item => item.slug === slug)!
          return <Link key={slug} to={`/about/${slug}`} className="flex flex-col gap-3 rounded-panel border border-[#e5e5e5] p-6 transition-colors hover:border-[#4a3aff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a3aff]">
            <h3 className="text-[1.375rem] font-semibold"><span aria-hidden="true">{related.icon} </span>{related.label} <span aria-hidden="true">↗</span></h3>
            <p className="leading-[1.7]">{related.title}</p>
          </Link>
        })}</div>
      </section>

      <section className="flex flex-col items-start gap-5 rounded-panel border border-[#e5e5e5] p-6 md:p-10">
        <h2 className="text-[1.625rem] font-semibold md:text-[2rem]">Bring the right tools to the design problem</h2>
        <p className="max-w-[68ch] text-[1.0625rem] leading-[1.7]">Tell me about the experience your team is building and the decisions you need to work through. We can discuss a workflow that fits the project.</p>
        <Link to="/contact" className="site-button">Contact Isabel</Link>
      </section>
      <a href={`${publicHref('/about')}#toolkit`} className="self-start underline underline-offset-4">← Back to the Toolkit</a>
    </main>
    <SiteFooter />
  </div>
}
