import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import { Link, usePath } from '../lib/router'
import { skills } from '../data/skills'
import { caseStudies } from '../data/caseStudies'

export default function Skills() {
  const path = usePath()
  const skill = skills.find(item => path === `/skills/${item.slug}`)
  return <div className="flex w-full flex-col bg-white">
    <header className="section-shell relative overflow-hidden bg-[#f3f5fd]">
      <SiteNav />
      <div className="hero-frame mx-auto mt-8 flex flex-col items-start gap-6">
        <p className="text-[0.875rem] text-[#444]"><Link to="/">Home</Link> / <Link to="/skills">Skills</Link>{skill ? ` / ${skill.label}` : ''}</p>
        <h1 className="hero-card hero-card--padded w-full rounded-panel border border-[#e5e5e5] bg-white font-['Hanken_Grotesk:Medium'] text-[2.125rem] leading-tight font-medium md:text-[2.75rem] lg:text-[3.4375rem]">{skill?.title ?? 'Design skills, connected to the work'}</h1>
        <p className="max-w-3xl text-[1.125rem] leading-[1.7] text-[#444]">{skill?.intro ?? 'Explore the skills I bring to complex digital products. Each page connects my approach to specific portfolio examples so you can review the work behind the capability.'}</p>
      </div>
    </header>
    <main id="content" className="section-shell mx-auto flex w-full flex-col gap-12">
      {skill ? <>
        {skill.sections.map(section => <section key={section.title} className="max-w-4xl">
          <h2 className="mb-4 text-[1.625rem] leading-tight font-semibold md:text-[2rem]">{section.title}</h2>
          <p className="text-[1.0625rem] leading-[1.8] text-[#444]">{section.text}</p>
        </section>)}
        <section>
          <h2 className="mb-6 text-[1.625rem] font-semibold md:text-[2rem]">Explore the work</h2>
          <div className="grid gap-6 md:grid-cols-2">{skill.projects.map(example => {
            const project = caseStudies.find(item => item.slug === example.slug)!
            return <article key={example.slug} className="overflow-hidden rounded-panel border border-[#e5e5e5]">
              <Link to={project.to}><img src={project.thumb} alt={project.title} width="640" height="400" loading="lazy" className="aspect-[8/5] w-full object-cover" /></Link>
              <div className="flex flex-col items-start gap-4 p-6">
                <h3 className="text-[1.5rem] font-semibold"><Link to={project.to}>{project.title}</Link></h3>
                <p className="leading-[1.7] text-[#444]">{example.note}</p>
                <Link to={project.to} className="font-semibold underline underline-offset-4">Read the case study</Link>
              </div>
            </article>
          })}</div>
        </section>
        {skill.reading && <section className="rounded-panel border border-[#e5e5e5] p-6">
          <h2 className="mb-3 text-[1.625rem] font-semibold">Related writing</h2>
          <a href={skill.reading.href} className="underline underline-offset-4">{skill.reading.title}</a>
        </section>}
        <section>
          <h2 className="mb-4 text-[1.625rem] font-semibold">Related skills</h2>
          <ul className="flex flex-wrap gap-4">{skill.related.map(slug => <li key={slug}><Link to={`/skills/${slug}`} className="inline-block rounded-detail border border-[#757575] px-4 py-3 underline-offset-4 hover:underline">{skills.find(item => item.slug === slug)!.label}</Link></li>)}</ul>
        </section>
      </> : <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{skills.map(item => <article key={item.slug} className="flex flex-col items-start gap-4 rounded-panel border border-[#e5e5e5] p-6">
        <h2 className="text-[1.625rem] font-semibold"><Link to={`/skills/${item.slug}`}>{item.label}</Link></h2>
        <p className="leading-[1.7] text-[#444]">{item.description}</p>
        <Link to={`/skills/${item.slug}`} className="mt-auto underline underline-offset-4">Explore {item.label}</Link>
      </article>)}</div>}
      <section className="flex flex-col items-start gap-4 rounded-panel bg-[#e9dbec] p-6 md:p-10">
        <h2 className="text-[1.625rem] font-semibold">Let’s talk about your project</h2>
        <p className="max-w-3xl leading-[1.7] text-[#444]">Share the product, the people it serves, and the challenge your team is working through. You can explore my portfolio and get in touch to discuss how these skills could support the work.</p>
        <Link to="/contact" className="site-button">Contact Isabel</Link>
      </section>
      <section><h2 className="mb-3 text-[1.625rem] font-semibold">Design services across Dallas–Fort Worth</h2><p className="leading-[1.7] text-[#444]">Explore local business contexts and ways to collaborate with teams across the metroplex.</p><Link to="/areas" className="mt-3 inline-block underline underline-offset-4">Explore DFW service areas</Link></section>
    </main>
    <SiteFooter />
  </div>
}
