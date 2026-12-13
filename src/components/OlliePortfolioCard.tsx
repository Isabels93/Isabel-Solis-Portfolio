import type { CaseCategory } from '../data/caseStudies'
import { portfolioConversations } from '../data/ollie-portfolio'
import { basePath } from '../lib/routes'
import AskOllieAbout from './AskOllieAbout'
import './ollie-inline.css'

export default function OlliePortfolioCard({ category }: { category: CaseCategory }) {
  const content = portfolioConversations[category]
  return <aside className="ollie-inline ollie-discovery ollie-portfolio-card" aria-label="Conversation starters with Ollie" data-ollie-category={category}>
    <div className="ollie-discovery-header"><img className="ollie-discovery-avatar" src={`${basePath}assets/ollie-nav.webp`} alt="" width="44" height="44" /><p className="ollie-discovery-kicker">Explore with Ollie</p></div>
    <h2>{content.title}</h2>
    <p className="ollie-discovery-intro">{content.intro}</p>
    <div className="ollie-portfolio-questions" role="group" aria-label="Choose a conversation starter">{content.questions.map(item => <AskOllieAbout key={item.question} projectId={item.project} sectionId={item.section} question={item.question} label={item.question} />)}</div>
    <p className="ollie-portfolio-hint">Choose a question to open Ask Ollie.</p>
  </aside>
}
