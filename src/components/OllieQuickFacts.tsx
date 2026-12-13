import { basePath } from '../lib/routes'
import AskOllieAbout from './AskOllieAbout'
import './ollie-inline.css'

const questions = [
  { label: 'Visual design meets UX research', question: 'How does Isabel connect visual design with UX research?' },
  { label: 'Explore her design experience', question: 'Which projects show the range of her design experience?' },
  { label: 'Background and resume', question: 'Where can I find Isabel’s background and resume?' },
]
const source = { path: '/about', title: 'Isabel’s background and quick facts' }

export default function OllieQuickFacts() {
  return <aside className="ollie-inline ollie-discovery ollie-quick-facts" aria-labelledby="ollie-quick-facts-heading" data-ollie-quick-facts="">
    <div className="ollie-discovery-header"><img className="ollie-discovery-avatar" src={`${basePath}assets/ollie-nav.webp`} alt="" width="44" height="44" /><div><p className="ollie-discovery-kicker">Get to know Isabel with Ollie</p><h2 id="ollie-quick-facts-heading">Quick facts</h2></div></div>
    <p className="ollie-discovery-intro">Here’s a quick introduction to Isabel. Pick a question below and I’ll help you explore her background.</p>
    <dl className="ollie-quick-facts-list">
      <div><dt>Based in</dt><dd>Dallas-Fort Worth, TX</dd></div>
      <div><dt>Education</dt><dd>BFA Graphic Design<br />Masters UX Experience Design</dd></div>
      <div><dt>Experience</dt><dd>10+ years</dd></div>
    </dl>
    <div className="ollie-quick-facts-starters"><h3>Ask me a little more</h3><div className="ollie-portfolio-questions" role="group" aria-label="Ask Ollie about Isabel’s background">{questions.map(item => <AskOllieAbout key={item.question} source={source} question={item.question} label={item.label} />)}</div></div>
  </aside>
}
