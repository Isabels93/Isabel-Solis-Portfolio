import Breadcrumbs from '../components/Breadcrumbs'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import { DotBackground, PageTag } from '../components/ui'
import { Link, usePath } from '../lib/router'
import { publicHref } from '../lib/routes'
import { approaches } from '../data/approaches'
import { caseStudies } from '../data/caseStudies'
import skills from '../data/skill-index.json'

export default function Approach() {
  const path = usePath()
  const approach = approaches.find(item => path === `/about/${item.slug}`)!

  return <div className="flex w-full flex-col bg-white">
    <DotBackground className="section-shell flex w-full flex-col items-center section-gap">
      <SiteNav />
      <div className="hero-frame relative flex flex-col items-start gap-[0.875rem]">
        <Breadcrumbs />
        <PageTag>What I Bring to the Table</PageTag>
        <div className="hero-card hero-card--padded flex w-full flex-col gap-6 rounded-panel border border-[#e5e5e5] bg-white shadow-sm">
          <h1 className="font-['Hanken_Grotesk:Medium'] text-[2.125rem] leading-tight font-medium md:text-[2.75rem] lg:text-[3.4375rem]">{approach.title}</h1>
          <p className="max-w-[70ch] text-[1.125rem] leading-[1.7]">{approach.intro}</p>
        </div>
      </div>
    </DotBackground>

    <main className="section-shell flex w-full flex-col gap-12">
      <section aria-label={`${approach.label}: my process`}>
        <ol className="flex flex-col gap-10">
          {approach.steps.map((step, index) => {
            const project = caseStudies.find(item => item.slug === step.example.slug)!
            return <li key={step.title} className="grid items-start gap-6 border-b border-[#e5e5e5] pb-10 last:border-b-0 last:pb-0 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-10">
              <div className="min-w-0">
                <p aria-hidden="true" className="mb-3 text-[0.875rem] font-semibold tracking-widest text-[#4a3aff]">{String(index + 1).padStart(2, '0')}</p>
                <h2 className="mb-4 text-[1.625rem] leading-tight font-semibold md:text-[2rem]">{step.title}</h2>
                <p className="max-w-[68ch] text-[1.0625rem] leading-[1.8]">{step.text}</p>
              </div>
              <aside className="min-w-0 rounded-panel border border-[#e5e5e5] bg-white p-6 md:p-8" aria-label={`Case study example: ${project.title}`}>
                <p className="mb-3 text-[0.75rem] font-semibold tracking-widest uppercase">From the portfolio</p>
                <h3 className="mb-4 text-[1.375rem] font-semibold"><Link to={project.to} className="underline decoration-[#4a3aff]/40 underline-offset-4 hover:decoration-[#4a3aff]">{project.title}</Link></h3>
                <p className="mb-5 text-[1rem] leading-[1.75]">{step.example.text}</p>
                <Link to={project.to} className="font-semibold underline underline-offset-4">Read the case study <span aria-hidden="true">↗</span></Link>
              </aside>
            </li>
          })}
        </ol>
      </section>

      <section className="rounded-panel border border-[#e5e5e5] bg-white p-6 md:p-10">
        <h2 className="mb-5 text-[1.625rem] font-semibold md:text-[2rem]">What this approach produces</h2>
        <ul className="max-w-[70ch] list-disc space-y-3 pl-6 text-[1.0625rem] leading-[1.7]">{approach.outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}</ul>
      </section>

      {approach.reading && <section className="max-w-4xl">
        <h2 className="mb-4 text-[1.625rem] font-semibold md:text-[2rem]">More on AI-assisted workshops</h2>
        <a href={approach.reading.href} className="text-[1.0625rem] underline underline-offset-4">{approach.reading.title}</a>
      </section>}

      <section>
        <h2 className="mb-6 text-[1.625rem] font-semibold md:text-[2rem]">Explore connected approaches</h2>
        <div className="grid gap-6 md:grid-cols-2">{approach.related.map(slug => {
          const related = approaches.find(item => item.slug === slug)!
          return <Link key={slug} to={`/about/${slug}`} className="flex flex-col gap-3 rounded-panel border border-[#e5e5e5] p-6 transition-colors hover:border-[#4a3aff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a3aff]">
            <h3 className="text-[1.375rem] font-semibold">{related.label} <span aria-hidden="true">↗</span></h3>
            <p className="leading-[1.7]">{related.cardText}</p>
          </Link>
        })}</div>
        <ul className="mt-6 flex flex-wrap gap-4">{approach.skills.map(slug => <li key={slug}><Link to={`/skills/${slug}`} className="underline underline-offset-4">Explore {skills.find(skill => skill.slug === slug)!.label}</Link></li>)}</ul>
      </section>

      <section className="flex flex-col items-start gap-5 rounded-panel border border-[#e5e5e5] p-6 md:p-10">
        <h2 className="text-[1.625rem] font-semibold md:text-[2rem]">Let’s work through your design challenge</h2>
        <p className="max-w-[68ch] text-[1.0625rem] leading-[1.7]">Tell me what your team is trying to improve, the people it serves, and where the uncertainty is. We can talk through a useful starting point.</p>
        <Link to="/contact" className="site-button">Contact Isabel</Link>
      </section>
      <a href={`${publicHref('/about')}#design-approach`} className="self-start underline underline-offset-4">← Back to What I Bring to the Table</a>
    </main>
    <SiteFooter />
  </div>
}
