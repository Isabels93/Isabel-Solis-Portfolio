import SiteNav from './SiteNav'
import AskOllieAbout from './AskOllieAbout'
import SiteFooter from './SiteFooter'
import CaseHeroFrame from './CaseHeroFrame'
import CaseStudyHeading from './CaseStudyHeading'
import CaseDomainTransfer from './CaseDomainTransfer'
import AutoplayVideo from './AutoplayVideo'
import { caseStudies } from '../data/caseStudies'
import { basePath } from '../lib/routes'
import './development-case-study.css'

type Content = {
  project: string; role: string; status: string; overview: string; goal: string; challenge: string
  label?: string
  focus: { title: string; text: string }[]
  sections: { id: string; title: string; paragraphs: string[]; walkthrough?: boolean; images?: { src: string; alt: string; caption: string; sourceHref?: string; sourceLabel?: string }[]; sources?: { label: string; href: string }[]; steps?: {title:string; text:string}[]; table?: {headers:string[]; rows:string[][]}; code?: {label:string; language:string; body:string; caption:string}[]; conversation?: {label:string; messages:{speaker:string; text:string}[]}; }[]
}

export default function DevelopmentCaseStudy({ content, domains }: { content: Content; domains: Parameters<typeof CaseDomainTransfer>[0]['content'] }) {
  const project = caseStudies.find(item => item.slug === content.project)!
  const asset = (name: string) => `${basePath}assets/development-cases/${name}`
  return <div className="development-case bg-white">
    <header className="section-shell relative overflow-hidden bg-[#f3f5fd]">
      <SiteNav />
      <div className="mt-8"><CaseHeroFrame>
        <div className="case-hero-copy flex min-w-0 flex-col items-start gap-4">
          <p className="rounded-detail border border-[#c4c4c4] bg-white px-3 py-2 text-[0.875rem]">{content.label ?? 'Development case study'}</p>
          <div className="hero-card hero-card--padded flex w-full flex-col gap-6 rounded-panel border border-[#e5e5e5] bg-white"><CaseStudyHeading slug={content.project} /><p className="text-pretty text-[1rem] leading-[1.75] text-[#444]">{project.blurb}</p><ul className="flex flex-wrap gap-2" aria-label="Technology stack">{project.stack?.map(item => <li key={item} className="rounded-detail border border-[#d6d2e0] px-2 py-1 text-[0.75rem]">{item}</li>)}</ul></div>
        </div>
        <div data-lightbox-exclude className="case-hero-media hero-card relative w-full min-w-0 overflow-hidden rounded-panel border border-[#e5e5e5] bg-white" style={{ aspectRatio: project.previewAspectRatio }}>{project.video ? <AutoplayVideo staticWhenReducedMotion src={project.caseStudyVideo ?? project.video} poster={project.thumb} label={`${project.title} project preview`} className="absolute inset-0 size-full object-cover" /> : <img src={project.thumb} alt={`${project.title}: overview of the approach`} width="1280" height="800" className="absolute inset-0 size-full object-cover" />}</div>
      </CaseHeroFrame></div>
    </header>
    <main id="content" className="section-shell">
      <dl className="development-case-meta"><div><dt>Project</dt><dd>{project.title}</dd></div><div><dt>Contribution</dt><dd>{content.role}</dd></div><div><dt>Status</dt><dd>{content.status}</dd></div><div><dt>Explore</dt><dd><a href={project.live} target="_blank" rel="noreferrer">Open live project ↗</a><a href={project.repository} target="_blank" rel="noreferrer">View GitHub repository ↗</a></dd></div></dl>
      <section className="case-study-section development-case-section"><h2 className="site-display-title">The project</h2><p>{content.overview}</p><div className="development-case-callout"><h3>The goal</h3><p>{content.goal}</p></div><div className="development-case-focus">{content.focus.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>
      <section className="case-study-section development-case-section"><h2 className="site-display-title">The challenge</h2><p>{content.challenge}</p></section>
      {content.sections.map(section => <section key={section.id} className="case-study-section development-case-section">
        <h2 className="site-display-title" id={section.id} data-case-section="" tabIndex={-1}>{section.title}</h2>
        {['building-the-demo','architecture-and-stack','building-for-the-browser'].includes(section.id) && <AskOllieAbout projectId={content.project} sectionId={section.id} />}
        {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        {section.steps && <ol className="development-case-steps">{section.steps.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>}
        {section.table && <div className="development-case-table" tabIndex={0} role="region" aria-label={`${section.title}: comparison`}><table><thead><tr>{section.table.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead><tbody>{section.table.rows.map(row => <tr key={row[0]}>{row.map((cell,index) => index === 0 ? <th key={index} scope="row">{cell}</th> : <td key={index}>{cell}</td>)}</tr>)}</tbody></table></div>}
        {section.conversation && <figure className="development-case-conversation"><figcaption>{section.conversation.label}</figcaption><ol>{section.conversation.messages.map((message,index) => <li key={index} data-speaker={message.speaker}><span>{message.speaker}</span><p>{message.text}</p></li>)}</ol></figure>}
        {section.code?.map(example => <figure className="development-case-code" key={example.label}><div className="development-case-code-label"><span>{example.label}</span><span>{example.language}</span></div><pre tabIndex={0} aria-label={example.label}><code>{example.body}</code></pre><figcaption>{example.caption}</figcaption></figure>)}
        {section.images && <div className={`development-case-figures ${section.images.length > 1 ? 'development-case-figures--pair' : ''}`}>{section.images.map(item => <figure key={item.src}><img data-media-full-src={asset(`${item.src}-1280.webp`)} src={asset(`${item.src}-1280.webp`)} srcSet={`${asset(`${item.src}-800.webp`)} 800w, ${asset(`${item.src}-1280.webp`)} 1280w`} sizes={section.images!.length > 1 ? '(min-width: 768px) 45vw, 100vw' : '(min-width: 1440px) 75vw, 100vw'} width="1280" height="800" alt={item.alt} loading="lazy" decoding="async" /><figcaption>{item.caption} <span>Source: <a href={item.sourceHref ?? project.live}>{item.sourceLabel ?? `${project.title} running interface`}</a>, captured December 12, 2026.</span></figcaption></figure>)}</div>}
        {section.walkthrough && <figure><div data-lightbox-exclude className="relative w-full overflow-hidden rounded-detail border border-[#e5e5e5]" style={{ aspectRatio: project.previewAspectRatio }}><AutoplayVideo staticWhenReducedMotion src={project.caseStudyVideo ?? project.video} poster={project.thumb} label={`${project.title} workflow walkthrough`} className="absolute inset-0 size-full object-cover" /></div><figcaption>Recorded from the working {project.title} interface. {content.project === 'my-garage' ? 'Vehicle data and service responses are simulated.' : 'The walkthrough follows navigation and a working UI-state example.'}</figcaption></figure>}
        {section.sources && <ul className="development-case-sources" aria-label="Implementation evidence">{section.sources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label} ↗</a></li>)}</ul>}
      </section>)}
      <CaseDomainTransfer content={domains} />
    </main>
    <SiteFooter />
  </div>
}
