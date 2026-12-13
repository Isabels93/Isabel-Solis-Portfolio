import { useState, type CSSProperties } from 'react'
import Breadcrumbs from '../components/Breadcrumbs'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import DesignSystemExample from '../components/DesignSystemExample'
import { DotBackground, PageTag } from '../components/ui'
import { Link } from '../lib/router'
import { publicHref } from '../lib/routes'
import media from '../data/design-system-media.json'
import { tools } from '../data/toolkit'
import { caseStudies } from '../data/caseStudies'
import sections from '../data/case-sections.json'
import './design-systems.css'

const image = (name: string) => media.find(item => item.name === name)!
const spectrum = {
  name: 'spectrum-components', src: '/assets/design-system-examples/spectrum-components.jpg', smallSrc: '/assets/design-system-examples/spectrum-components-800.jpg',
  width: 1360, height: 960, alt: 'React Spectrum’s Button documentation places a working button beside variant and state controls and its React implementation.',
  caption: 'One button, with its behavior and implementation available to inspect. The documentation makes the component a working agreement, rather than a visual suggestion. Screenshot captured December 12, 2026.',
  credit: 'Adobe React Spectrum', source: 'https://react-spectrum.adobe.com/Button.html',
}

function TokenWorkbench() {
  const [theme, setTheme] = useState('Light')
  const [density, setDensity] = useState('Comfortable')
  const dark = theme === 'Dark'
  const values = {
    '--demo-surface': dark ? '#242139' : '#ffffff',
    '--demo-text': dark ? '#f3f0ff' : '#242139',
    '--demo-muted': dark ? '#c8c2dc' : '#625976',
    '--demo-action': dark ? '#bdb0ff' : '#5031cc',
    '--demo-on-action': dark ? '#21163d' : '#ffffff',
    '--demo-space': density === 'Compact' ? '0.75rem' : '1.5rem',
  } as CSSProperties
  return <div className="ds-workbench" data-token-workbench="">
    <div className="ds-controls">
      <div role="group" aria-label="Preview theme"><span>Theme</span>{['Light', 'Dark'].map(value => <button key={value} type="button" aria-pressed={theme === value} onClick={() => setTheme(value)}>{value}</button>)}</div>
      <div role="group" aria-label="Preview density"><span>Density</span>{['Comfortable', 'Compact'].map(value => <button key={value} type="button" aria-pressed={density === value} onClick={() => setDensity(value)}>{value}</button>)}</div>
    </div>
    <div className="ds-workbench-body">
      <div className="ds-demo" style={values} data-token-preview="">
        <span className="ds-demo-eyebrow">Illustrative product component</span>
        <h3>Make room for the next idea.</h3>
        <p>Your workspace is ready. Keep the details together while the idea takes shape.</p>
        <a href={`${publicHref('/about/design-systems')}#coded-components`} className="ds-demo-action">Explore the component layer <span aria-hidden="true">↗</span></a>
      </div>
      <div className="ds-token-output"><p className="ds-kicker">Resolved CSS variables</p><pre aria-label="Current token values"><code>{`--surface: ${dark ? '#242139' : '#ffffff'};\n--text: ${dark ? '#f3f0ff' : '#242139'};\n--action: ${dark ? '#bdb0ff' : '#5031cc'};\n--content-space: ${density === 'Compact' ? '0.75rem' : '1.5rem'};`}</code></pre><p role="status">{theme} theme · {density.toLowerCase()} spacing</p></div>
    </div>
    <p className="ds-demo-note">Change either setting. The content and structure stay the same while shared values change the presentation. This is a small demonstration built for this guide.</p>
  </div>
}

const workflow = [
  ['Start with the decision, not the prompt', 'I first establish what someone needs to accomplish and where the current experience falls short. A design system can help carry that decision into a product, but it cannot decide which problem deserves the team’s attention.', 'Useful input: a real task, its constraints, and an agreed way to judge the outcome.'],
  ['Give the agent the system it will actually use', 'Connect the installed component documentation and token definitions before asking for an interface. MCP can expose current component knowledge; skills can explain how to apply it. Match that guidance to the package version in the repository. An available tool is not automatic permission to change the library.', 'Useful context: component APIs, supported variants, examples, and contribution rules.'],
  ['Prototype in the actual codebase', 'I use Claude and ChatGPT to prototype with the product’s existing codebase. That brings the technical stack into the design exploration early. I can test an idea against the components the team already uses, push where the experience needs more, and give engineers a working head start.', 'Useful output: a reviewable branch that shows both the proposed experience and the changes needed to support it.'],
  ['Try the parts that a polished screenshot hides', 'Check keyboard navigation and focus after an error. Try long content, slow responses, and the narrower layout. Component tests and visual comparisons help catch regressions, while a person still needs to judge whether the flow makes sense. A passing button test does not prove the checkout is understandable.', 'Useful evidence: rendered states, relevant test results, and a short explanation of unresolved decisions.'],
  ['Release the learning back into the system', 'A useful new pattern should not live only in one feature branch. Decide whether it belongs in the shared library, document the reason, and review its effect on existing products. Version the change and provide a migration path. Agents can help prepare that work; ownership of the decision stays explicit.', 'Useful handoff: a reviewed change, adoption guidance, and a way to hear what breaks in practice.'],
]

export default function DesignSystems() {
  const tool = tools.find(item => item.slug === 'design-systems')!
  return <div className="ds-page flex w-full flex-col bg-white">
    <DotBackground className="section-shell flex w-full flex-col items-center section-gap">
      <SiteNav />
      <div className="hero-frame ds-hero">
        <Breadcrumbs /><PageTag>Design Systems</PageTag>
        <div className="ds-hero-copy"><p className="ds-kicker">From shared components to shared understanding</p><h1 className="site-display-title">A design system should help the next idea take shape.</h1><p>I’m interested in what happens after the component library is published. Can someone build with it confidently? Can an AI coding agent use the same decisions? And when a product needs something new, does the system help the team move forward?</p></div>
        <nav className="ds-jump" aria-label="In this guide"><a href={`${publicHref('/about/design-systems')}#design-tokens`}>Explore tokens</a><a href={`${publicHref('/about/design-systems')}#coded-components`}>Inside the code</a><a href={`${publicHref('/about/design-systems')}#ai-sdlc`}>The AI-SDLC workflow</a><a href={`${publicHref('/about/design-systems')}#in-my-work`}>In my work</a></nav>
      </div>
    </DotBackground>
    <main>
      <section className="section-shell ds-section" aria-labelledby="system-history">
        <div className="ds-section-intro"><p className="ds-kicker">How the work got here</p><h2 className="site-display-title" id="system-history">The library was a beginning.</h2><p>As products grow, repeated decisions become expensive. The history of design systems is partly a history of teams finding better places to keep those decisions. These shifts overlap; a newer approach does not make the earlier work disappear.</p></div>
        <div className="ds-era-grid">
          <div><span className="ds-era-date">2000s → early 2010s</span><h3>Make the patterns visible.</h3><p>Style guides and pattern libraries gave teams a shared reference beyond individual pages. The recurring problem was drift: the documented version could look right while the shipped product moved on.</p></div>
          <div><span className="ds-era-date">2010s → early 2020s</span><h3>Make reuse practical.</h3><p>Coded libraries made a shared pattern something a team could install. Brad Frost’s <a href="https://bradfrost.com/blog/post/atomic-web-design/">2013 Atomic Design article</a> offered a way to reason from small elements up to complete pages. Maintaining the relationship became as important as creating the parts.</p></div>
          <div><span className="ds-era-date">2025 → 2026</span><h3>Make the system readable to agents.</h3><p>The <a href="https://www.designtokens.org/TR/2025.10/format/">October 2025 DTCG format</a> gave token exchange a stable community specification. Current systems also publish agent guidance and MCP access. Faster code generation makes the quality of that shared context matter more.</p></div>
        </div>
      </section>

      <section id="design-tokens" className="section-shell ds-section ds-tinted" aria-labelledby="token-title">
        <div className="ds-section-intro"><p className="ds-kicker">01 / The decisions beneath the surface</p><h2 className="site-display-title" id="token-title">Tokens give a visual choice a job.</h2><p>A hex value tells me what a color is. A name such as <code>color.text.danger</code> tells me why it is being used. That distinction lets a team change the appearance without losing the meaning.</p></div>
        <TokenWorkbench />
        <div className="ds-token-layers">
          <div><h3>Primitive values</h3><code>purple.600</code><p>The available raw material, such as a color ramp or spacing scale. A primitive does not decide where it belongs in a product.</p></div>
          <div><h3>Semantic roles</h3><code>color.action.primary</code><p>A decision with purpose. It can reference a different primitive in a dark theme while keeping its role. A brand and a color mode are separate dimensions to consider.</p></div>
          <div><h3>Component decisions</h3><code>button.primary.background</code><p>A component can reference a semantic role when it needs a more specific contract. I would add this layer for a reason, rather than create an alias for every property.</p></div>
        </div>
        <div className="ds-split ds-token-example"><DesignSystemExample example={image('headspace-tokens')} /><div><h3>The value is in the relationship.</h3><p>Headspace’s published variable tables make this concrete: raw colors sit alongside semantic roles with light and dark values. The naming structure explains how a choice travels into the product.</p><p>Tokens can also represent typography, spacing, or motion. They still need types, descriptions, and a clear owner. A renamed token can break consumers just as surely as a renamed component.</p><p>The DTCG format defines typed values and references for exchange between tools. It is a community specification, not a W3C Standard. A pipeline such as <a href="https://styledictionary.com/info/tokens/">Style Dictionary</a> can transform token data for different platforms; the product still needs an integration that consumes the output.</p></div></div>
      </section>

      <section id="coded-components" className="section-shell ds-section" aria-labelledby="component-title">
        <div className="ds-split"><div><p className="ds-kicker">02 / Where the agreement becomes behavior</p><h2 className="site-display-title" id="component-title">A component is more than its resting state.</h2><p>A Figma component can describe how a control should look. The coded version also has to handle what happens when someone uses it. Focus management, pending states, and screen reader announcements belong in that conversation from the start.</p><p><a href="https://spectrum.adobe.com/support/developer-overview">Adobe Spectrum</a> is a useful current example. Its React implementation builds on React Aria, and a separate Web Components implementation serves a different delivery model. Shared design intent does not require identical implementation code.</p><p>In <a href="https://react-spectrum.adobe.com/Button.html">React Spectrum’s button</a>, a pending state keeps focus while preventing another action and announcing the state to assistive technology. That is the kind of behavior a static component sheet cannot provide on its own.</p></div><DesignSystemExample example={spectrum} /></div>
        <div className="ds-contract"><h3>Shared foundations. Framework-specific responsibilities.</h3><p>Tokens can travel between React, Angular, Vue, and native interfaces. Component code does not automatically travel with them. Each implementation needs an intentional API and its own behavioral checks. I would align the contract across platforms, then respect how each platform works.</p><p>Variants should express meaningful choices, such as an action’s priority. Composition lets teams combine parts without needing a new component for every screen. Documentation should show when to choose a pattern, including when a familiar one would be inappropriate.</p></div>
      </section>

      <section id="ai-sdlc" className="section-shell ds-section ds-dark" aria-labelledby="ai-title">
        <div className="ds-section-intro"><p className="ds-kicker">03 / Design systems inside the AI-native SDLC</p><h2 className="site-display-title" id="ai-title">Better context changes what gets built.</h2><p>An agent can produce a plausible interface and still miss the product. I want the system to give it the same starting point a new teammate would need, including the reasoning behind the rules. Here is how I would connect that foundation to an AI-assisted delivery process.</p></div>
        <div className="ds-ai-layout"><ol className="ds-workflow">{workflow.map(([title, text, artifact], index) => <li key={title}><details open={index === 0}><summary><span className="ds-step-number">0{index + 1}</span><span>{title}</span><span className="ds-disclosure" aria-hidden="true">+</span></summary><div className="ds-step-body"><p>{text}</p><p className="ds-artifact">{artifact}</p></div></details></li>)}</ol><div className="ds-ai-example"><DesignSystemExample example={image('storybook-mcp')} /><h3>A feedback loop, not just a better prompt.</h3><p><a href="https://storybook.js.org/blog/storybook-mcp-for-react/">Storybook MCP for React</a> connects component context with story previews and testing tools. That brings a system closer to the place where an agent builds and checks its work.</p><p>Anthropic’s <a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook">August 2026 AI-native SDLC playbook</a> looks beyond faster coding to the surrounding delivery process. My takeaway: speed matters when the team can also review the result and carry it into production responsibly.</p><Link to="/skills/ai-native-sdlc">More on my AI-native SDLC approach ↗</Link></div></div>
      </section>

      <section className="section-shell ds-section" aria-labelledby="agent-system-title">
        <div className="ds-split ds-atlassian"><DesignSystemExample example={{...image('atlassian-ai'), source: 'https://atlassian.design/get-started/develop/with-ai'}} /><div><p className="ds-kicker">A current system pushing the boundary</p><h2 className="site-display-title" id="agent-system-title">The documentation is becoming an interface.</h2><p><a href="https://atlassian.design/get-started/develop/with-ai">Atlassian Design System</a> documents public CLI and MCP tooling alongside its agent skills. The system is becoming something an agent can query during implementation, rather than a website a person has to interpret and relay.</p><p><a href="https://react-spectrum.adobe.com/ai.html">React Spectrum</a> takes a related approach with agent skills, MCP access, and Markdown documentation. These are different ways to carry current component knowledge into a coding workflow.</p><p>What interests me is the operational change. Instead of correcting an invented component after generation, a team can make its approved options available before the first implementation. The next challenge is keeping that guidance synchronized with what is actually installed.</p></div></div>
      </section>

      <section className="section-shell ds-section ds-tinted" aria-labelledby="governance-title">
        <div className="ds-section-intro"><p className="ds-kicker">04 / What keeps it useful</p><h2 className="site-display-title" id="governance-title">Someone still has to care for the system.</h2><p>AI can help a small team do more maintenance, but fewer people is not evidence of a healthier system. I would look at whether product teams can adopt changes safely and whether the library is solving the problems they actually encounter.</p></div>
        <div className="ds-governance-grid"><div><h3>Make change reviewable.</h3><p>Version releases, explain breaking changes, and show the affected states. A migration should identify what an adopter needs to do. Deprecation gives teams time to move before an old API disappears.</p></div><div><h3>Measure what reaches the product.</h3><p>A large inventory can hide poor adoption. I would look for repeated local workarounds, upgrade friction, and defects that recur across teams. Those signals tell me more than a component count.</p></div><div><h3>Leave room for a better pattern.</h3><p>Consistency is useful until it preserves a problem. A contribution process should let someone explain why the existing pattern falls short, try an alternative, and bring the learning back.</p></div><div><h3>Keep accessibility in the loop.</h3><p>Automated checks help catch known issues. They do not replace keyboard testing or a review of the complete task. A system can provide accessible parts while the assembled experience still creates barriers.</p></div></div>
      </section>

      <section id="in-my-work" className="section-shell ds-section" aria-labelledby="my-work-title">
        <div className="ds-section-intro"><p className="ds-kicker">Where it fits in my workflow</p><h2 className="site-display-title" id="my-work-title">Follow a shared decision into my work.</h2><p>Atomic is a published Figma resource, not a claim that I built Atlassian’s or Adobe’s infrastructure. These case-study sections show the foundations I bring to systems work. The agent-assisted workflow above describes how I would extend that thinking in a current product environment.</p></div>
        <div className="ds-project-grid">{tool.uses.map(use => {
          const project = caseStudies.find(item => item.slug === use.example.slug)!
          const title = (sections[project.to.replace(/^\/portfolio\//, '') as keyof typeof sections] as Record<string, string>)[use.example.section]
          const destination = `${project.to}#${use.example.section}`
          return <aside key={use.title} className="ds-project" aria-label={`Project example: ${project.title}`}><h3>{use.title}</h3><p>{use.example.text}</p><Link to={destination}>{project.title} ↗</Link><Link to={destination} className="ds-project-section">Read the section: {title}</Link></aside>
        })}</div>
        <div className="ds-closing"><div><h2 className="site-display-title">Building something your team needs to share?</h2><p>I’d like to hear where the system helps today and where people still have to work around it.</p></div><Link to="/contact" className="site-button">Let’s talk</Link></div>
        <div className="ds-related"><Link to="/portfolio/design-systems-in-practice">See this approach in recent projects ↗</Link><Link to="/skills/design-systems">Design systems expertise ↗</Link><Link to="/skills/front-end-development">Front-end development ↗</Link><a href={`${publicHref('/about')}#toolkit`}>Back to my toolkit ↗</a></div>
        <p className="ds-review-date">Examples and references reviewed December 12, 2026. Linked product documentation may evolve.</p>
      </section>
    </main><SiteFooter />
  </div>
}
