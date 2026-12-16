import AutoplayVideo from './AutoplayVideo'
import AskOllieAbout from './AskOllieAbout'
import ActionArrow from './ActionArrow'
import { Link } from '../lib/router'
import { companyLogos } from '../data/companyLogos'
import type { CaseStudy } from '../data/caseStudies'
import developmentProjects from '../data/front-end-projects.json'

/** One stretched case-study link, with independent live/source controls above it. */
export default function PortfolioProjectCard({ project }: { project: CaseStudy }) {
  const implementation = developmentProjects.find(item => item.repository === project.repository)
  const external = /^https?:/.test(project.to)
  const showCardVideo = Boolean(project.video) && project.animateCard !== false
  return <article className="portfolio-project-card group" data-portfolio-project={project.slug}>
    <div className="portfolio-project-media">
      {showCardVideo ? <>
        {!project.previewWebp && <img src={project.thumb} alt="" width="1280" height="800" loading="lazy" decoding="async" className="portfolio-project-media__asset absolute inset-0 size-full" />}
        <AutoplayVideo deferPoster src={project.video} animatedImageWebp={project.previewWebp} poster={project.thumb} label={`${project.title} preview`} className="portfolio-project-media__asset absolute inset-0 size-full" />
      </> : <img src={project.thumb} alt={`${project.title}: overview of the approach`} width="1280" height="800" loading="lazy" decoding="async" className="portfolio-project-media__asset absolute inset-0 size-full" />}
    </div>
    <div className="portfolio-project-copy">
      <p className="portfolio-project-eyebrow">{project.title}</p>
      <div className="portfolio-project-heading">
        {project.company && <img src={companyLogos[project.company].src} alt={companyLogos[project.company].alt} width="56" height="56" loading="lazy" decoding="async" />}
        <h2>{project.headline.replace(/ (?=\S+$)/, '\u00a0')}</h2>
      </div>
      <ul className="portfolio-project-tags" aria-label={`${project.title} project context`}>
        {(project.stack ?? project.eyebrow.split('+').map(item => item.trim())).map(item => <li key={item}>{item}</li>)}
      </ul>
      <p className="portfolio-project-description">{project.blurb}</p>
      <div className="portfolio-project-actions">
        <Link to={project.to} aria-label={`${external ? project.cta : 'View Case Study'}: ${project.title}`} className="portfolio-project-primary">
          <span>{external ? project.cta : 'View case study'}</span><span className="portfolio-project-arrow" aria-hidden="true"><ActionArrow external={external} /></span>
        </Link>
        {!external && <AskOllieAbout projectId={project.slug} />}
        {project.live && <a href={project.live} target="_blank" rel="noreferrer">Open live project <ActionArrow external /></a>}
        {project.repository && <a href={project.repository} target="_blank" rel="noreferrer">GitHub repository <ActionArrow external /></a>}
      </div>
      {implementation && <details className="portfolio-project-source"><summary>Look inside the implementation</summary><ul>{implementation.sources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label} <ActionArrow external /></a></li>)}</ul></details>}
      {project.slug === 'my-garage' && <p className="portfolio-project-note">Independent demonstration with fictional data and simulated services.</p>}
    </div>
  </article>
}
