import SiteNav from '../components/SiteNav'
import DesignSystemExample from '../components/DesignSystemExample'
import designSystemMedia from '../data/design-system-media.json'
import roleSkillMedia from '../data/role-skill-media.json'
import aiNativeSdlcMedia from '../data/ai-native-sdlc-media.json'
import SiteFooter from '../components/SiteFooter'
import { Link, usePath } from '../lib/router'
import { skills } from '../data/skills'
import { caseStudies } from '../data/caseStudies'

export default function Skills() {
  const path = usePath()
  const skill = skills.find(item => path === `/skills/${item.slug}`)
  const media = skill?.slug === 'design-systems' ? designSystemMedia : skill?.slug === 'ai-native-sdlc' ? aiNativeSdlcMedia : roleSkillMedia.filter(item => item.skill === skill?.slug)
  return <div className="flex w-full flex-col bg-white">
    <header className="section-shell relative overflow-hidden bg-[#f3f5fd]">
      <SiteNav />
      <div className="hero-frame mx-auto mt-8 flex flex-col items-start gap-6">
        <p className="text-[0.875rem] text-[#444]"><Link to="/">Home</Link> / <Link to="/skills">Skills</Link>{skill ? ` / ${skill.label}` : ''}</p>
        <h1 className="hero-card hero-card--padded w-full rounded-panel border border-[#e5e5e5] bg-white font-['Hanken_Grotesk:Medium'] text-[2.125rem] leading-tight font-medium md:text-[2.75rem] lg:text-[3.4375rem]">{skill?.title ?? 'How I approach the work'}</h1>
        <p className="max-w-3xl text-[1.125rem] leading-[1.7] text-[#444]">{skill?.intro ?? 'Here’s how I approach the work, from understanding a problem to figuring out the details of an interface. Pick a skill to see how it shows up in my projects.'}</p>
        {skill?.slug === 'ai-native-sdlc' && <div className="flex flex-wrap gap-3">
          <Link to="/skills/ai-native-sdlc#project-examples" className="site-button site-button--secondary">See project examples</Link>
          <Link to="/contact" className="site-button">Talk about your team</Link>
        </div>}
      </div>
    </header>
    <main id="content" className="section-shell mx-auto flex w-full flex-col gap-12">
      {skill ? <>
        {skill.sections.map(section => {
          const example = media.find(item => item.section === section.title)
          const split = example?.layout.startsWith('split')
          const copy = <>
            <h2 className="mb-4 text-[1.625rem] leading-tight font-semibold md:text-[2rem]">{section.title}</h2>
            <div className="flex flex-col gap-4">{section.text.split('\n\n').map((paragraph, index) => <p key={index} className="text-[1.0625rem] leading-[1.8] text-[#444]">{paragraph}</p>)}</div>
            {section.references && <ul className="mt-4 flex flex-col gap-3">{section.references.map(reference => <li key={reference.href}><a href={reference.href} className="text-[0.9375rem] underline underline-offset-4">{reference.title}</a></li>)}</ul>}
          </>
          if (example && split) return <section key={section.title} id={section.id} tabIndex={section.id ? -1 : undefined} className="grid w-full min-w-0 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className={example.layout === 'split-left' ? 'lg:order-2' : ''}>{copy}</div>
            <DesignSystemExample example={example} className={example.layout === 'split-left' ? 'min-w-0 lg:order-1' : 'min-w-0'} />
          </section>
          return <section key={section.title} id={section.id} tabIndex={section.id ? -1 : undefined} className={example ? 'w-full min-w-0' : 'max-w-4xl'}>
            <div className="max-w-4xl">{copy}</div>
            {example && <DesignSystemExample example={example} className={example.layout === 'feature' ? 'mt-8 mx-auto max-w-5xl' : 'mt-8'} />}
          </section>
        })}
        <section id="project-examples" tabIndex={-1}>
          <h2 className="mb-6 text-[1.625rem] font-semibold md:text-[2rem]">See this in my work</h2>
          <div className={`grid gap-6 md:grid-cols-2 ${skill.projects.length === 3 ? 'lg:grid-cols-3' : ''}`}>{skill.projects.map(example => {
            const project = caseStudies.find(item => item.slug === example.slug)!
            const destination = project.to + (example.section ? `#${example.section}` : '')
            return <article key={example.slug} className="overflow-hidden rounded-panel border border-[#e5e5e5]">
              <Link to={destination}><img src={project.thumb} alt={project.title} width="640" height="400" loading="lazy" className="aspect-[8/5] w-full object-cover" /></Link>
              <div className="flex flex-col items-start gap-4 p-6">
                <h3 className="text-[1.5rem] font-semibold"><Link to={destination}>{project.title}</Link></h3>
                <p className="leading-[1.7] text-[#444]">{example.note}</p>
                <Link to={destination} className="font-semibold underline underline-offset-4">Read the case study</Link>
              </div>
            </article>
          })}</div>
        </section>
        {skill.references && <section className="max-w-4xl rounded-panel border border-[#e5e5e5] p-6">
          <h2 className="mb-4 text-[1.625rem] font-semibold">Examples from the wider practice</h2>
          <ul className="flex flex-col gap-4">{skill.references.map(reference => <li key={reference.href} className="flex flex-col gap-2"><a href={reference.href} className="font-semibold underline underline-offset-4">{reference.title}</a>{reference.note && <p className="leading-[1.8] text-[#444]">{reference.note}</p>}</li>)}</ul>
        </section>}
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
        <h2 className="text-[1.625rem] font-semibold">Tell me what you’re working on</h2>
        <p className="max-w-3xl leading-[1.7] text-[#444]">Tell me what you’d like to improve and what your team has tried so far. We can work out whether I could help.</p>
        <Link to="/contact" className="site-button">Contact Isabel</Link>
      </section>
      <section><h2 className="mb-3 text-[1.625rem] font-semibold">Design services across Dallas–Fort Worth</h2><p className="leading-[1.7] text-[#444]">I’m based in Dallas–Fort Worth and can join teams across the area for agreed on-site work. Find your city to learn more about working together.</p><Link to="/areas" className="mt-3 inline-block underline underline-offset-4">Explore DFW service areas</Link></section>
    </main>
    <SiteFooter />
  </div>
}
