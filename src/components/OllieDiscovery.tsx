import { useEffect, useState } from 'react'
import { caseStudies } from '../data/caseStudies'
import homeConversation from '../data/ollie-home.json'
import { basePath } from '../lib/routes'
import { Link } from '../lib/router'
import { caseContext } from '../lib/ollie-context'
import { useOllieChat } from './OllieChatProvider'
import AskOllieAbout from './AskOllieAbout'
import './ollie-inline.css'

const topics = [
  { id: 'health', label: 'Health tech', projects: ['webmd-search', 'webmd-care', 'webmd-pharma'], source: 'webmd-search', section: 'turning-research-into-direction', question: 'Which of Isabel’s healthcare projects show how she helps people make better-informed decisions? Explain the design thinking behind the examples.' },
  { id: 'saas', label: 'SaaS', projects: ['atomic', 'digi', 'webmd-search'], source: 'webmd-search', section: 'across-domains', question: homeConversation.suggestions[1].question },
  { id: 'data', label: 'Data-heavy products', projects: ['webmd-pharma', 'homegenius', 'webmd-search'], source: 'webmd-pharma', section: 'from-design-to-live-product', question: homeConversation.suggestions[0].question },
]

export default function OllieDiscovery() {
  const chat = useOllieChat()
  const [topic, setTopic] = useState(topics[0])
  const [chosen, setChosen] = useState(false)
  const latest = [...chat.messages].reverse().find(message => message.role === 'assistant' && !message.contextPath && message.id !== 0)
  useEffect(() => { setChosen(false) }, [latest?.id])
  const recommended = [...new Set((latest?.recommendations ?? latest?.links ?? []).map(link => link.to.split('#')[0]))].map(path => caseStudies.find(project => project.to === path)).filter((item): item is typeof caseStudies[number] => Boolean(item)).slice(0,3)
  const fromConversation = !chosen && recommended.length > 0
  const projects = fromConversation ? recommended : topic.projects.map(id => caseStudies.find(project => project.slug === id)!)
  const source = caseContext(topic.source, topic.section)!
  return <section className="ollie-inline ollie-discovery" aria-label="Explore with Ollie" data-ollie-discovery="">
    <div className="ollie-discovery-header"><img className="ollie-discovery-avatar" src={`${basePath}assets/ollie-nav.webp`} alt="" width="44" height="44" /><div><p className="ollie-discovery-kicker">Explore with Ollie</p><h2>{fromConversation ? 'Keep exploring the work behind our conversation.' : 'Find the work behind your product challenge.'}</h2></div></div>
    <p className="ollie-discovery-intro">{fromConversation ? 'Open the supporting work, or ask me to go deeper into a decision.' : 'Choose a starting point, then ask me how Isabel’s work connects to the problem you’re exploring.'}</p>
    <div className="ollie-discovery-topics" role="group" aria-label="Choose an area to explore">{topics.map(item => <button type="button" key={item.id} aria-pressed={!fromConversation && topic.id === item.id} onClick={() => { setTopic(item); setChosen(true) }}>{item.label}</button>)}</div>
    {fromConversation && latest && <div className="ollie-discovery-response"><strong>From Ollie’s latest reply</strong><p>{latest.text}</p><button type="button" className="ollie-discovery-open" onClick={() => chat.setOpen(true)}>Continue in chat</button></div>}
    {!fromConversation && <AskOllieAbout source={source} question={topic.question} label={`Discuss ${topic.label} with Ollie`} />}
    {<div className="ollie-recommendations" data-ollie-recommendations={fromConversation ? 'conversation' : 'starting-points'}>{projects.map(project => <article className="ollie-recommendation-card" key={project.slug}>
      <img src={project.thumb} alt="" width="400" height="225" loading="lazy" decoding="async" />
      <div className="ollie-recommendation-copy"><h3>{project.title}</h3><p>{project.blurb}</p>{project.slug === 'my-garage' && <p>Independent demonstration with fictional data and simulated services.</p>}<Link to={project.to}>Read {project.title}</Link><AskOllieAbout projectId={project.slug} /></div>
    </article>)}</div>}
    {chosen && recommended.length > 0 && <button type="button" className="ollie-discovery-open" onClick={() => setChosen(false)}>Show work from our conversation</button>}
  </section>
}
