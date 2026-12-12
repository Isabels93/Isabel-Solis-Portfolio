import { useRef, useState, type KeyboardEvent } from 'react'
import { Link } from '../../lib/router'
import skills from '../../data/skill-index.json'
import Reveal from '../Reveal'
import './skills-explorer.css'

const groups = [
  {
    id: 'understand', label: 'Understand', hint: 'Find the right problem',
    title: 'Start with what people need.',
    description: 'I use research to understand where an experience gets in someone’s way, then help the team decide what is worth changing.',
    skills: ['product-design', 'ux-research', 'service-design', 'product-owner'],
    example: 'In WebMD Search, I tested the experience with 15 people. What I observed led me to rethink how the results were organized.',
    project: 'WebMD Search', to: '/portfolio/webmd-search',
    image: './assets/thumbs/webmd-search.jpg', alt: 'WebMD website preview displayed on a laptop',
  },
  {
    id: 'design', label: 'Design', hint: 'Work through the experience',
    title: 'Make the decisions work together.',
    description: 'I work through how the interface behaves, then look for patterns the team can use again. A shared system should support the work without making every product feel the same.',
    skills: ['ui-design', 'design-systems', 'custom-figma-plugins', 'design-ops'],
    example: 'With Atomic, I connected reusable Figma components to complete layouts, giving teams a foundation they could adapt.',
    project: 'Atomic', to: '/portfolio/atomic',
    image: './assets/thumbs/atomic.jpg', alt: 'Atomic Figma design system components and page layouts',
  },
  {
    id: 'deliver', label: 'Deliver', hint: 'Bring it into the product',
    title: 'Take the idea into working code.',
    description: 'I use Claude and ChatGPT to prototype in the product’s codebase. Working with the existing framework lets me explore the design in context and gives engineers a useful starting point.',
    skills: ['ai', 'ai-native-sdlc', 'front-end-development', 'project-manager'],
    example: 'My Garage carries adding a vehicle through a working flow. The data is simulated, so you can explore the behavior without a customer account.',
    project: 'My Garage', to: '/portfolio/my-garage',
    image: './assets/front-end-development/garage-800.webp', alt: 'My Garage vehicle dashboard with vehicle information and protection options',
  },
]

export default function SkillsExplorer() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const next = event.key === 'ArrowRight' ? (index + 1) % groups.length
      : event.key === 'ArrowLeft' ? (index + groups.length - 1) % groups.length
      : event.key === 'Home' ? 0 : event.key === 'End' ? groups.length - 1 : null
    if (next === null) return
    event.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return <section id="skills" aria-labelledby="home-skills-title" className="home-skills section-shell">
    <Reveal className="home-skills-shell">
      <header className="home-skills-header">
        <div><p className="home-skills-eyebrow">Skills in practice</p><h2 id="home-skills-title">How I move a product forward.</h2></div>
        <p>Each project calls for a different mix of skills. Here’s how I put them to work.</p>
      </header>
      <div className="home-skills-tabs" role="tablist" aria-label="Explore how I work">
        {groups.map((group, index) => <button key={group.id} ref={element => { tabs.current[index] = element }} id={`skill-tab-${group.id}`} type="button" role="tab" aria-selected={active === index} aria-controls={`skill-panel-${group.id}`} tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => onKey(event, index)}>
          <span className="home-skill-tab-label"><span aria-hidden="true" className="home-skill-number">0{index + 1}</span>{group.label}</span>
          <span className="home-skill-tab-hint">{group.hint}</span>
        </button>)}
      </div>
      <div className="home-skills-panels">
        {groups.map((group, index) => <div key={group.id} id={`skill-panel-${group.id}`} role="tabpanel" data-readable-panel="" aria-labelledby={`skill-tab-${group.id}`} hidden={active !== index} tabIndex={0} className="home-skill-panel">
          <div className="home-skill-copy">
            <h3>{group.title}</h3><p>{group.description}</p>
            <ul className="home-skill-links" aria-label={`${group.label} skills`}>
              {group.skills.map(slug => { const skill = skills.find(item => item.slug === slug)!; return <li key={slug}><Link to={`/skills/${slug}`}>{skill.label}<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 10h12m-5-5 5 5-5 5" /></svg></Link></li> })}
            </ul>
          </div>
          <Link to={group.to} className="home-skill-example" aria-label={`Explore ${group.project}`}>
            <div className={`home-skill-preview home-skill-preview--${group.id}`}><img src={group.image} alt={group.alt} width="640" height="400" loading="lazy" decoding="async" /></div>
            <div className="home-skill-proof"><span className="home-skills-eyebrow">A closer look</span><p>{group.example}</p><span className="home-skill-case-link">Explore {group.project}<svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 10h12m-5-5 5 5-5 5" /></svg></span></div>
          </Link>
        </div>)}
      </div>
    </Reveal>
  </section>
}
