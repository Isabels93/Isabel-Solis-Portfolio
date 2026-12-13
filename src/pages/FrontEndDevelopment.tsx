import { useEffect, useRef, useState } from 'react'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import CaseStudyMedia from '../components/CaseStudyMedia'
import { Link } from '../lib/router'
import { basePath } from '../lib/routes'
import skill from '../data/front-end-development.json'
import frameworks from '../data/front-end-frameworks.json'
import projects from '../data/front-end-projects.json'
import './front-end-development.css'

type ViewState = 'Ready' | 'Loading' | 'Empty' | 'Error'
const asset = (file: string) => `${basePath}assets/front-end-development/${file}`

function InteractionStudy() {
  const [state, setState] = useState<ViewState>('Ready')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  const changeState = (next: ViewState) => { clearTimeout(timer.current); setState(next) }
  const retry = () => { changeState('Loading'); timer.current = setTimeout(() => setState('Ready'), 700) }
  return <div className="fe-study" data-interface-study="">
    <div className="fe-study-bar"><span aria-hidden="true">◉</span> An interaction, beyond the first screen</div>
    <div className="fe-state-controls" role="group" aria-label="Preview interface states">
      {(['Ready', 'Loading', 'Empty', 'Error'] as const).map(item => <button type="button" key={item} aria-pressed={state === item} onClick={() => changeState(item)}>{item}</button>)}
    </div>
    <div className="fe-study-canvas" aria-live="polite" aria-atomic="true">
      {state === 'Ready' && <><p className="fe-kicker">Your garage</p><h2>Ready for the next trip.</h2><div className="fe-vehicle"><span aria-hidden="true">↗</span><div><strong>City Cruiser</strong><p>2024 Honda CR-V Hybrid</p></div><span className="fe-status">Saved</span></div><p>Your vehicle is saved. You can come back and update it when something changes.</p></>}
      {state === 'Loading' && <><p className="fe-kicker">Vehicle lookup</p><h2>Finding your vehicle.</h2><div className="fe-progress" aria-hidden="true"><span /></div><p>This can take a moment. Your entered details are still here.</p></>}
      {state === 'Empty' && <><p className="fe-kicker">Your garage</p><h2>A place for your first vehicle.</h2><p>Start with a vehicle to keep its details together.</p><button type="button" className="fe-action" onClick={() => changeState('Ready')}>Add a sample vehicle</button></>}
      {state === 'Error' && <><p className="fe-kicker">Lookup interrupted</p><h2>Your details haven’t been lost.</h2><p>We couldn’t load the vehicle. Try the lookup again.</p><button type="button" className="fe-action" onClick={retry}>Try again</button></>}
    </div>
    <p className="fe-study-note">Try the states above. This small interface study uses sample data; it makes no service requests.</p>
  </div>
}

function FrameworkExplorer() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [expanded, setExpanded] = useState(false)
  const categories = ['All', ...new Set(frameworks.map(item => item.category))]
  const narrowed = category !== 'All' || query.trim().length > 0
  const matches = frameworks.filter(item => (category === 'All' || item.category === category) && `${item.name} ${item.context} ${item.question}`.toLowerCase().includes(query.trim().toLowerCase()))
  const visible = new Set(matches.filter((_, index) => narrowed || expanded || index < 6).map(item => item.name))
  return <div className="fe-explorer" data-framework-explorer="">
    <label className="fe-search">Find a framework or a design question<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try React, forms, or rendering" /></label>
    <div className="fe-filters" role="group" aria-label="Filter technologies">
      {categories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
    </div>
    <p className="fe-result-count" role="status">Showing {visible.size} of {frameworks.length} technologies</p>
    <div className="fe-framework-grid">
      {frameworks.map(item => <details key={item.name} className="fe-framework" hidden={!visible.has(item.name)}>
        <summary><span><strong>{item.name}</strong><span>{item.context}</span></span><span aria-hidden="true">+</span></summary>
        <div className="fe-framework-detail"><p className="fe-kicker">A question I’d bring to the choice</p><p>{item.question}</p>{'evidence' in item && item.evidence && <p className="fe-evidence">Used in the linked GitHub work</p>}<a href={item.href} target="_blank" rel="noreferrer">Official documentation <span aria-hidden="true">↗</span></a></div>
      </details>)}
    </div>
    {visible.size === 0 && <p className="fe-no-results">No matches yet. Try a framework name or choose another category.</p>}
    {!narrowed && <button type="button" className="site-button site-button--secondary" onClick={() => setExpanded(!expanded)}>{expanded ? 'Show featured technologies' : `Browse all ${frameworks.length} technologies`}</button>}
  </div>
}

export default function FrontEndDevelopment() {
  return <CaseStudyMedia><div className="front-end-page">
    <header className="section-shell fe-header">
      <SiteNav />
      <nav aria-label="Breadcrumb" className="fe-breadcrumb"><Link to="/">Home</Link> / <Link to="/skills">Skills</Link> / <span>Front-end Development</span></nav>
      <div className="fe-hero-grid">
        <div className="fe-hero-copy"><p className="fe-kicker">Front-end development</p><h1 className="site-display-title">{skill.title}</h1><p className="fe-intro">{skill.intro}</p><div className="fe-ctas"><Link to="/skills/front-end-development#development-work" className="site-button site-button--secondary">Explore the work</Link><Link to="/contact" className="site-button">Let’s talk</Link></div><p className="fe-hero-footnote">Explore a running interface, then follow the decisions into its source.</p></div>
        <InteractionStudy />
      </div>
    </header>

    <main id="content">
      <section className="section-shell fe-section" aria-labelledby="front-end-scope">
        <div className="fe-section-intro"><p className="fe-kicker">Beyond the markup</p><h2 id="front-end-scope" className="site-display-title">The first render is one moment in the experience.</h2><p>{skill.sections[0].text}</p></div>
        <div className="fe-capabilities">
          <article><span className="fe-number">01</span><h3>Behavior that follows the task</h3><p>A form needs to explain a mistake without making someone start over. I work through the state changes that make the next action understandable.</p></article>
          <article><span className="fe-number">02</span><h3>A structure a team can extend</h3><p>{skill.sections[2].text}</p></article>
          <article><span className="fe-number">03</span><h3>Access built into the interaction</h3><p>A dialog needs a way in and a way out with a keyboard. Focus and status messages belong in the implementation, alongside what the interface looks like.</p></article>
          <article><span className="fe-number">04</span><h3>Delivery that respects the visitor</h3><p>A page should arrive with useful content and keep navigation available while more code loads. I consider the cost of an interaction as well as the interaction itself.</p></article>
        </div>
      </section>

      <section id="development-work" tabIndex={-1} className="section-shell fe-section fe-work" aria-labelledby="development-work-title">
        <div className="fe-section-intro"><p className="fe-kicker">Open the work</p><h2 id="development-work-title" className="site-display-title">The code gives the conversation somewhere to go.</h2><p>These public projects show how a design becomes a running interface. Follow a live example, then open the source behind the behavior.</p></div>
        <div className="fe-project-grid">{projects.map(project => <article key={project.name} className="fe-project">
          <figure><img data-media-full-src={asset(`${project.image}-1440.webp`)} src={asset(`${project.image}-1440.webp`)} srcSet={`${asset(`${project.image}-800.webp`)} 800w, ${asset(`${project.image}-1440.webp`)} 1440w`} sizes="(min-width: 1024px) 45vw, 90vw" width="1440" height="1000" loading="lazy" decoding="async" alt={project.alt} /><figcaption>Screenshot: <a href={project.live}>{project.name}</a>, captured December 12, 2026.</figcaption></figure>
          <div className="fe-project-copy"><p className="fe-kicker">{project.eyebrow}</p><h3>{project.name}</h3><ul className="fe-stack" aria-label={`${project.name} technology stack`}>{project.stack.map(item => <li key={item}>{item}</li>)}</ul><p>{project.description}</p><div className="fe-project-links"><Link to={project.caseStudy}>Read the case study →</Link><a href={project.live} target="_blank" rel="noreferrer">Open live project ↗</a><a href={project.repository} target="_blank" rel="noreferrer">View GitHub repository ↗</a></div><details className="fe-source"><summary>Look inside the implementation</summary><ul>{project.sources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label} ↗</a></li>)}</ul></details><p className="fe-project-note">{project.note}</p></div>
        </article>)}</div>
      </section>

      <section id="frameworks" tabIndex={-1} className="section-shell fe-section" aria-labelledby="frameworks-title">
        <div className="fe-section-intro"><p className="fe-kicker">Across the ecosystem</p><h2 id="frameworks-title" className="site-display-title">A framework changes the approach. The design question stays in view.</h2><p>I start with the application a team already has and the experience it needs to support. This explorer covers different ways to build for the web, from component libraries to server-rendered pages.</p><p className="fe-context-note">The GitHub projects above document the stacks used in my public work. The wider explorer shows how I’d evaluate other frameworks and delivery tools, with links to their official documentation.</p></div>
        <FrameworkExplorer />
      </section>

      <section className="section-shell fe-section fe-codebase" aria-labelledby="codebase-design">
        <div><p className="fe-kicker">Design and engineering, in the same material</p><h2 id="codebase-design" className="site-display-title text-white">A working prototype can change the design conversation.</h2><p>{skill.sections[1].text}</p><Link to="/skills/ai-native-sdlc" className="fe-inline-link">How this fits an AI-native SDLC →</Link></div>
        <aside className="fe-code-proof"><p>From the My Garage source</p><pre><code>{'export interface Vehicle {\n  id: string;\n  type: VehicleType;\n  year: string;\n  make: string;\n  model: string;\n  // Additional fields in the source\n}'}</code></pre><p>A shared data shape gives the interface a concrete agreement to work with.</p><a href="https://github.com/Isabels93/My-Garage---Good-Sam/blob/main/src/types.ts" target="_blank" rel="noreferrer">Read the complete type definition ↗</a></aside>
      </section>

      <section className="section-shell fe-section" aria-labelledby="design-evidence">
        <div className="fe-section-intro"><p className="fe-kicker">The design decisions behind the code</p><h2 id="design-evidence" className="site-display-title">The framework serves the work.</h2></div>
        <div className="fe-case-grid">{skill.projects.map(project => <article key={project.slug}><h3>{project.slug === 'digi' ? 'Digi' : project.slug === 'associa' ? 'Associa' : 'Atomic'}</h3><p>{project.note}</p><Link to={`/portfolio/${project.slug}#${project.section}`}>Read the case study</Link></article>)}</div>
        <nav className="fe-related" aria-label="Related skills"><h2>Related skills</h2><Link to="/skills/design-systems">Design systems</Link><Link to="/skills/ai-native-sdlc">AI-native SDLC</Link><Link to="/skills/ui-design">UI design</Link><Link to="/skills/custom-figma-plugins">Custom Figma plugins</Link></nav>
      </section>
      <section className="section-shell fe-section"><div className="fe-contact"><p className="fe-kicker">For the team building what comes next</p><h2 className="site-display-title">Bring the design closer to the product.</h2><p>If your team needs someone who can move between a design decision and a working interface, I’d like to hear what you’re building.</p><div className="fe-ctas"><Link to="/recruiters" className="site-button site-button--secondary">Meet Isabel</Link><Link to="/contact" className="site-button">Start a conversation</Link></div></div></section>
    </main>
    <SiteFooter />
  </div></CaseStudyMedia>
}
