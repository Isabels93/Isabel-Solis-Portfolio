import React, {useEffect, useMemo, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';

const A = '/assets/images/';
const V = '/assets/video/';

const projectGroups = {
  'User Experience': [
    {title: 'SF Standard', type: 'Media Industry + B2C', description: 'Creating a clearer, more useful local news experience through research, information architecture, and thoughtful interaction design.', image: 'project-sf-standard.jpg', video: 'sf-standard.mp4'},
    {title: 'WebMD Search', type: 'Health + B2C', description: 'Improving the way people find health information with clearer results, filters, and navigation.', image: 'project-webmd-search.png', video: 'webmd-search.mp4'},
    {title: 'WebMD Classroom', type: 'Health + Education + B2C', description: 'Making health education easier to navigate without losing context.', image: 'project-webmd-classroom.jpg'},
    {title: 'WebMD Pharmaceutical Database Platform', type: 'Health + Pharmaceuticals', description: 'A research-led database experience that makes complex medicine information easier to understand.', image: 'project-webmd-pharma.jpg'},
    {title: 'Homegenius Wizard', type: 'Real Estate + B2B + B2C', description: 'Helping homebuyers find local agents with personalized support throughout the home search process.', image: 'project-homegenius.jpg', video: 'homegenius.mp4'},
    {title: 'The Associa Book', type: 'Real Estate + HOA + B2B', description: 'Turning a printed resource into a useful digital experience for homeowners.', image: 'project-associa.jpg', video: 'associa-book.mp4'},
  ],
  'Product Design': [
    {title: 'The WebMD Care (SaaS) Platform', type: 'Health + B2C + SaaS', description: 'Helping patients book appointments and connect with the right healthcare provider.', image: 'project-webmd-care.jpg', video: 'webmd-care.mp4'},
    {title: 'WebMD Pharmaceutical Database App', type: 'Health + Pharmaceuticals', description: 'Helping people understand medications, how to use them, and their side effects.', image: 'project-webmd-drug-app.jpg'},
    {title: 'TMT', type: 'Speech Therapy + Education + B2C', description: 'Expert guidance, structured exercises, and continuous support for personalized tongue therapy.', image: 'project-tmt.jpg'},
  ],
  'Figma Community': [
    {title: 'Digi – An Illustration Figma Plugin', type: 'Figma Plugin', description: 'Creating Digi — a Figma plugin for expressive, customizable avatars.', image: 'project-digi.png', external: 'https://www.figma.com/@isabelsolis'},
    {title: 'Virtual Crazy 8’s Workshop', type: 'Figma Resource + Workshop', description: 'A collaborative resource for running a virtual Crazy 8s rapid-ideation exercise.', image: 'project-digi.png', external: 'https://www.figma.com/@isabelsolis'},
    {title: 'Atomic – Design System', type: 'Figma Resource + Design System', description: 'A practical design system organized through atomic design thinking.', image: 'project-atomic.png', external: 'https://www.figma.com/@isabelsolis'},
  ],
  'Brand Identity': [
    {title: 'Gin House Jazz Club', type: 'Logo + Brand Design', description: 'A warm, expressive visual identity concept for a jazz club with a big personality.', image: 'project-gin-house.png', external: 'https://www.figma.com/@isabelsolis'},
  ],
};

const allProjects = Object.values(projectGroups).flat();
const experience = [
  {company: 'Good Sam', role: 'Sr. Product Designer', logo: 'logo-goodsam.jpg', body: 'Creating connected digital experiences and collaborating with product, engineering, and business teams to turn complicated requirements into clear customer journeys.', href: 'https://www.goodsam.com'},
  {company: 'Homegenius', role: 'Sr. Product Designer', logo: 'logo-homegenius.jpg', body: 'Designing experience strategy and products that help people make complicated financial and property decisions with greater confidence.', href: 'https://www.homegenius.com'},
  {company: 'WebMD', role: 'Lead Product Designer', logo: 'logo-webmd.png', body: 'Leading research and product design for search and health education tools that make reliable information easier to find and understand.', href: 'https://www.webmd.com'},
  {company: 'Associa', role: 'Senior Product Designer', logo: 'logo-associa.jpg', body: 'Leading UX research and strategy, improving homeowner experiences, mentoring designers, and building a collaborative design practice.', href: 'https://www.associaonline.com'},
];

const knowledge = [
  {terms: ['who', 'about', 'background', 'experience', 'kind of problems', 'problems', 'work on'], answer: 'Isabel Solis is a Senior Product Designer with 10+ years of experience turning complex systems into products people can understand and use. Her work spans health, real estate, membership, financial services, education, and AI-enabled design.'},
  {terms: ['skill', 'tools', 'good at', 'expertise'], answer: 'Isabel’s core strengths include product design, UX research, design systems, service design, product strategy, prototyping, UI design, DesignOps, HTML/CSS, and custom Figma plugins.'},
  {terms: ['research', 'discovery', 'user'], answer: 'Research is a through-line in Isabel’s work. WebMD Search, the WebMD Care platform, SF Standard, and The Associa Book all used research to clarify user needs, organize complex information, and shape product direction.'},
  {terms: ['engineer', 'engineering', 'developer', 'collaborate'], answer: 'Isabel works closely with engineering from early discovery through delivery. She brings developers into constraints and tradeoffs early, uses prototypes to make decisions tangible, and treats implementation quality as part of the design outcome.'},
  {terms: ['health', 'webmd', 'medical', 'care'], answer: 'For health-focused work, start with WebMD Search or the WebMD Care SaaS Platform. Both show how Isabel makes high-stakes information and decisions feel clearer, while the pharmaceutical database projects focus on complex medication content.'},
  {terms: ['real estate', 'home', 'homegenius', 'associa'], answer: 'Isabel’s real-estate work includes Homegenius Wizard, which guides homebuyers toward local agents, and The Associa Book, which translated a printed homeowner resource into a more useful digital experience.'},
  {terms: ['figma', 'plugin', 'community', 'digi', 'atomic'], answer: 'Isabel’s Figma Community work includes Digi, a custom avatar illustration plugin; a Virtual Crazy 8s workshop; and Atomic, a design-system resource built around atomic design thinking.'},
  {terms: ['start', 'recommend', 'case study', 'project first'], answer: 'A strong starting point is WebMD Search for research and information architecture, or Homegenius Wizard for a guided product experience. If you want a broader systems story, try the WebMD Care SaaS Platform.'},
  {terms: ['contact', 'hire', 'email', 'reach'], answer: 'You can reach Isabel at isabel@isabelsolis.com or connect with her on LinkedIn. The Say Hello page has all of her contact links.'},
  {terms: ['ollie', 'dog'], answer: 'I’m Ollie — Isabel’s portfolio guide, named after her dog. I can help you find relevant case studies and learn about how Isabel works. 🐾'},
];

function useRoute() {
  const [hash, setHash] = useState(location.hash || '#/');
  useEffect(() => {
    const onChange = () => { setHash(location.hash || '#/'); window.scrollTo(0, 0); };
    addEventListener('hashchange', onChange);
    return () => removeEventListener('hashchange', onChange);
  }, []);
  return hash.replace(/^#\/?/, '');
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [['👩🏻', 'About Me', 'about'], ['🎨', 'Portfolio', 'portfolio'], ['🐾', 'Ollie', 'ai'], ['📝', 'Journal', 'journal'], ['👋', 'Say Hello', 'contact']];
  return <header className="site-nav dotted"><a className="brand" href="#/" aria-label="Home"><span>IS</span></a><button className="menu-button" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button><nav className={open ? 'open' : ''} aria-label="Primary">{links.map(([icon, label, route]) => <a key={route} className={`nav-${route}`} href={`#/${route}`} onClick={() => setOpen(false)}><span>{icon}</span>{label}</a>)}</nav></header>;
}

function Footer() {
  return <><footer className="site-footer"><div className="footer-links"><a href="#/about">About me</a><a href="#/ai">Ollie</a><a href="#/portfolio">Projects</a><a href="#/contact">Contact</a></div><div className="footer-social"><a href="https://www.linkedin.com/in/isabelsolis" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a><a href="https://medium.com/@isabelsolis" target="_blank" rel="noreferrer" aria-label="Medium">M</a><a href="https://www.figma.com/@isabelsolis" target="_blank" rel="noreferrer" aria-label="Figma Community">F</a></div></footer><div className="copyright">© Isabel Solis — 2026 · All rights reserved.</div></>;
}

function Shell({children}) { return <><Nav/><main>{children}</main><Footer/></>; }

function Hero() {
  const board = useRef(null);
  const drag = useRef(null);
  const [pieces, setPieces] = useState([{id: 'portrait', x: 12, y: 19, r: 0, z: 2}, {id: 'photo', x: 39, y: 25, r: -9, z: 3}, {id: 'ollie', x: 84, y: 59, r: 9, z: 2}]);
  const move = event => {
    if (!drag.current || !board.current) return;
    const rect = board.current.getBoundingClientRect();
    setPieces(items => items.map(item => item.id === drag.current ? {...item, x: Math.max(4, Math.min(88, ((event.clientX - rect.left) / rect.width) * 100 - 5)), y: Math.max(7, Math.min(78, ((event.clientY - rect.top) / rect.height) * 100 - 7)), z: 10} : item));
  };
  const art = {portrait: <img src={A + 'isabel-headshot.jpg'} alt="Isabel Solis"/>, photo: <img src={A + 'isabel.png'} alt="Isabel smiling"/>, ollie: <img src={A + 'ollie.png'} alt="Ollie, Isabel’s dog"/>};
  return <section ref={board} className="hero dotted" onPointerMove={move} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}><div className="presence presence-isabel"><span/> Isabel</div><div className="presence presence-ollie"><span/> Ollie</div>{pieces.map(piece => <button type="button" key={piece.id} aria-label={`Move ${piece.id}`} className={`hero-piece piece-${piece.id}`} style={{left: `${piece.x}%`, top: `${piece.y}%`, transform: `rotate(${piece.r}deg)`, zIndex: piece.z}} onPointerDown={event => { drag.current = piece.id; event.currentTarget.setPointerCapture(event.pointerId); }}>{art[piece.id]}</button>)}<span className="sticker heart">♥</span><span className="sticker star">★</span><div className="hero-copy"><h1>I’m Isabel, a Senior Product Designer. I help make complex products easy for people to use.</h1><Socials/></div><div className="board-hint">Drag things around <span>·</span> say hi to Ollie</div></section>;
}

function Socials() { return <div className="socials"><a href="https://www.linkedin.com/in/isabelsolis" target="_blank" rel="noreferrer">in</a><a href="https://medium.com/@isabelsolis" target="_blank" rel="noreferrer">M</a><a href="https://www.figma.com/@isabelsolis" target="_blank" rel="noreferrer">F</a></div>; }

function Home() {
  return <Shell><Hero/><section className="experience-section"><div className="experience-intro"><p className="eyebrow">Experience</p><h2>Designing products that make complex systems feel clear.</h2><p>For the past 10 years I have designed digital products across health, real estate, membership, financial services, and other complex systems.</p><a className="button" href="#/contact">Request résumé</a></div><div className="experience-list">{experience.map(item => <article key={item.company} className="experience-card"><img src={A + item.logo} alt={`${item.company} logo`}/><h3>{item.company} <span>| {item.role}</span></h3><p>{item.body}</p><a href={item.href} target="_blank" rel="noreferrer">Visit {item.company} <span>→</span></a></article>)}</div></section><section className="skills-section dotted"><p className="eyebrow">Skills</p><h2>Designing across systems, services, and high-stakes moments.</h2><div className="tag-cloud">{['Product Design','UX Research','AI','Design Ops','Service Design','HTML/CSS','Design Systems','UI Design','Custom Figma Plugins'].map(tag => <span key={tag}>{tag}</span>)}</div></section><section className="testimonial"><blockquote>“Isabel brings a rare combination of creativity, technical expertise, and a keen understanding of user-centered design principles to every project.”</blockquote><div><img src={A + 'isabel-headshot.jpg'} alt=""/><p><b>Caitlin Ogburn</b><span>UX/UI Designer, homegenius</span></p></div></section><JournalPreview/><section className="portfolio-cta dotted"><div><p className="pill">🎨 Portfolio</p><h2>Design in practice</h2><p>Projects that show how I turn complex problems into thoughtful experiences.</p><a className="button" href="#/portfolio">View work</a></div></section></Shell>;
}

function JournalPreview() {
  const posts = ['Enhancing Design Thinking Workshops with ChatGPT', 'Teresa Torres’ Continuous Discovery Habits', 'The hidden cost of skipping discovery'];
  return <section className="journal-preview"><div className="section-heading"><div><p className="eyebrow">From my journal</p><h2>Things I’m thinking about lately.</h2></div><a className="text-link" href="#/journal">View journal →</a></div><div className="post-grid">{posts.map((post, index) => <a key={post} href="#/journal" className="post-card"><div className={`post-art art-${index + 1}`}>M <span>Medium</span></div><h3>{post}</h3><p>Product design reflections, practical lessons, and questions I keep returning to.</p><small>AI · UX Research</small></a>)}</div></section>;
}

function About() {
  return <Shell><section className="page-hero dotted"><p className="pill">👩🏻 About Me</p><div className="identity-card"><img src={A + 'isabel-headshot.jpg'} alt="Isabel Solis"/><div><h1>Isabel Solis</h1><p>Senior Product Designer</p><Socials/></div></div></section><section className="about-grid"><div><p className="eyebrow">About</p><h2>Designing with intention,<br/>not just intuition.</h2><p>I’m a Senior Product Designer with more than 10 years of experience turning complex systems into products people can understand and use. I do my best work where user needs, business goals, and technical realities meet.</p><p>My experience spans health, real estate, membership, financial services, and other complex digital products.</p><a className="button" href="#/portfolio">View work</a></div><aside className="facts"><h3>Quick facts</h3><p>📍 Based in<br/><b>Dallas–Fort Worth, TX</b></p><p>🎓 Education<br/><b>BFA Graphic Design<br/>Master’s, UX Experience Design</b></p><p>⏱ Experience<br/><b>10+ years</b></p></aside></section><section><p className="eyebrow">What I bring</p><h2>Curiosity, craft, and systems thinking.</h2><div className="feature-grid">{['Product strategy','UX research','Interaction design','Systems thinking','Collaboration','Prototyping + AI'].map(item => <article key={item}><h3>{item}</h3><p>Connecting user needs, business objectives, and technical constraints into thoughtful product decisions.</p></article>)}</div></section><section className="philosophy"><p className="eyebrow">Design philosophy</p><h2>How I think about design</h2><div className="philosophy-grid">{[['01','Start with the problem, not the screen.'],['02','Make the complex feel obvious.'],['03','Design is a team sport.']].map(([n, title]) => <article key={n}><span>{n}</span><h3>{title}</h3><p>Understand the real goal, make decisions visible, and build the answer together.</p></article>)}</div></section></Shell>;
}

async function digest(value) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return [...new Uint8Array(bytes)].map(byte => byte.toString(16).padStart(2, '0')).join('');
}

function Gate({children, title = 'Portfolio access'}) {
  const [open, setOpen] = useState(() => sessionStorage.getItem('isabel-portfolio-access') === 'granted');
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const unlock = async event => {
    event.preventDefault(); setError('');
    if (await digest(value) === 'b4ad4be9c9e1c76785aa6f3f1bce77c5ed0b15b9958a96dece47ac9116ad0c82') { sessionStorage.setItem('isabel-portfolio-access', 'granted'); setOpen(true); }
    else setError('That password didn’t work. Please try again.');
  };
  if (open) return children;
  return <section className="gate dotted"><div className="gate-card"><img src={A + 'ollie-bounce.gif'} alt="Ollie"/><p className="eyebrow">Private work</p><h1>{title}</h1><p>Enter the shared portfolio password to continue. Ollie will keep watch.</p><form onSubmit={unlock}><label htmlFor="portfolio-password">Password</label><input id="portfolio-password" type="password" value={value} onChange={event => setValue(event.target.value)} autoComplete="current-password" placeholder="Enter password"/><button type="submit">Unlock</button>{error && <p className="form-error" role="alert">{error}</p>}</form></div></section>;
}

function Portfolio() {
  const [group, setGroup] = useState('User Experience');
  return <Shell><Gate><section className="portfolio-head dotted"><p className="pill">⌘ Case Studies</p><div className="portfolio-title"><h1>Simplifying complex experiences through thoughtful design.</h1></div><div className="filters" role="tablist">{Object.keys(projectGroups).map(label => <button key={label} role="tab" aria-selected={label === group} className={label === group ? 'active' : ''} onClick={() => setGroup(label)}>{label}</button>)}</div></section><section className="project-list">{projectGroups[group].map(project => <ProjectCard key={project.title} project={project}/>)}</section></Gate></Shell>;
}

function ProjectCard({project}) {
  return <article className="project-card"><a className="project-cover" href={project.external || `#/case/${encodeURIComponent(project.title)}`}><img src={A + project.image} alt={`${project.title} preview`}/></a><div><p className="eyebrow">{project.type}</p><h2>{project.title}</h2><p>{project.description}</p><a className="text-link" href={project.external || `#/case/${encodeURIComponent(project.title)}`} target={project.external ? '_blank' : undefined} rel={project.external ? 'noreferrer' : undefined}>{project.external ? 'View in Figma' : 'View case study'} →</a></div></article>;
}

function CaseStudy({title}) {
  const project = allProjects.find(item => item.title === title) || allProjects[0];
  return <Shell><Gate title="Case study access"><article className="case-study"><header className="case-hero dotted"><div><p className="eyebrow">{project.type}</p><h1>{project.title}</h1><p>{project.description}</p><div className="tag-cloud compact"><span>UX Research</span><span>Product Strategy</span><span>Prototyping</span></div></div><img src={A + project.image} alt={`${project.title} project overview`}/></header><section className="case-meta"><div><small>Product</small><b>{project.title}</b></div><div><small>Skills</small><b>Research · Product Design · Visual Design · Prototyping</b></div><div><small>Role</small><b>Senior Product Designer</b></div></section><CaseBlock title="The opportunity"><p>The work began with a complicated experience and a simple goal: make the right information easier to find, understand, and act on. I brought user needs, product goals, and technical realities together into one clear direction.</p><div className="callout"><b>Focus on clarity</b><p>Create an experience that helps people understand what matters and confidently take their next step.</p></div></CaseBlock><CaseBlock title="Research and early thinking"><p>Research, collaboration, and early exploration surfaced the patterns that should shape the experience.</p><div className="finding-grid"><article><b>Keep navigation clear</b><p>Give people a simple way to orient themselves and understand what comes next.</p></article><article><b>Make tasks manageable</b><p>Break complex decisions into meaningful, understandable moments.</p></article><article><b>Design for context</b><p>Consider the people, devices, and decisions surrounding each interaction.</p></article></div></CaseBlock>{project.video && <CaseBlock title="The experience in motion"><video controls playsInline preload="metadata" poster={A + project.image}><source src={V + project.video} type="video/mp4"/></video></CaseBlock>}<CaseBlock title="The result"><img className="case-image" src={A + project.image} alt={`Final ${project.title} design`}/><blockquote>Thoughtful design makes space for what matters — helping people move through complexity with confidence.</blockquote></CaseBlock><div className="next-project"><span>More work</span><a href="#/portfolio">Back to all case studies →</a></div></article></Gate></Shell>;
}

function CaseBlock({title, children}) { return <section className="case-block"><h2>{title}</h2>{children}</section>; }

function answerQuestion(question) {
  const normalized = question.toLowerCase(); let best = knowledge[0]; let bestScore = 0;
  knowledge.forEach(entry => { const score = entry.terms.reduce((total, term) => total + (normalized.includes(term) ? term.split(' ').length : 0), 0); if (score > bestScore) { best = entry; bestScore = score; } });
  if (!bestScore) return 'I can help with Isabel’s background, skills, case studies, research process, collaboration style, or contact details. Try asking which project best matches what you’re looking for.';
  return best.answer;
}

function Ollie() {
  const prompts = ['What kind of problems does Isabel work on?', 'Show me a project that involved research.', 'How does Isabel work with engineers?', 'What case study should I start with?'];
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([{from: 'ollie', text: 'Hi! I’m Ollie. Ask me about Isabel’s work, experience, or case studies. 🐾'}]);
  const log = useRef(null);
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [messages]);
  const ask = value => { const clean = (value ?? question).trim(); if (!clean) return; setMessages(items => [...items, {from: 'user', text: clean}, {from: 'ollie', text: answerQuestion(clean)}]); setQuestion(''); };
  return <Shell><Gate title="Meet Ollie"><section className="ollie-head dotted"><p className="pill">🐾 Portfolio guide</p><div><img src={A + 'ollie-bounce.gif'} alt="Ollie"/><div><h1>Meet Ollie</h1><p>Ask about Isabel’s projects, research, product thinking, or the way she works with product and engineering.</p></div></div></section><section className="ollie-layout"><div className="chat-card"><header><img src={A + 'ollie.png'} alt=""/><div><b>Ollie</b><span><i/> Portfolio guide · Online</span></div></header><div className="messages" ref={log} aria-live="polite">{messages.map((message, index) => <div key={`${message.from}-${index}`} className={`message ${message.from}`}>{message.text}</div>)}</div><form onSubmit={event => { event.preventDefault(); ask(); }}><label className="sr-only" htmlFor="ollie-question">Ask Ollie a question</label><input id="ollie-question" value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ask about Isabel’s work…"/><button type="submit" aria-label="Send question">Send</button></form></div><aside className="prompt-panel"><p className="eyebrow">Things you can ask</p><h2>Start a conversation</h2>{prompts.map(prompt => <button key={prompt} onClick={() => ask(prompt)}>{prompt}<span>→</span></button>)}<div className="assistant-note"><img src={A + 'ollie.png'} alt=""/><p><b>About Ollie</b><span>Ollie answers from Isabel’s portfolio content. The full case studies are always the source of truth.</span></p></div></aside></section></Gate></Shell>;
}

function Journal() {
  const [filter, setFilter] = useState('All');
  const posts = useMemo(() => [{title: 'The Hidden Cost of Skipping Discovery', topic: 'Product Design'}, {title: 'Enhancing Design Thinking Workshops with ChatGPT', topic: 'AI + Design'}, {title: 'Teresa Torres’ Continuous Discovery Habits', topic: 'UX Design'}, {title: 'Persuasive Technology: The Good, the Bad, and the Ugly', topic: 'Psychology'}, {title: 'Lessons from The Culture Map', topic: 'Collaboration'}, {title: 'How to Conduct a Virtual Crazy 8’s Workshop', topic: 'UX Design'}], []);
  const visible = filter === 'All' ? posts : posts.filter(post => post.topic === filter);
  return <Shell><section className="journal-head dotted"><p className="pill">📝 Journal</p><h1>Thoughts on product, research, and the work behind better experiences.</h1><div className="filters journal-filters">{['All','Product Design','UX Design','AI + Design','Psychology','Collaboration'].map(topic => <button key={topic} className={topic === filter ? 'active' : ''} onClick={() => setFilter(topic)}>{topic}</button>)}</div></section><section className="post-grid journal-grid">{visible.map((post, index) => <a key={post.title} href="https://medium.com/@isabelsolis" target="_blank" rel="noreferrer" className="post-card"><div className={`post-art art-${(index % 3) + 1}`}>M <span>Medium</span></div><small>{post.topic}</small><h2>{post.title}</h2><p>Notes on product design, discovery, collaboration, and the patterns behind better experiences.</p><span className="text-link">Read on Medium →</span></a>)}</section></Shell>;
}

function Contact() {
  return <Shell><section className="contact-head dotted"><p className="pill">👋 Say hello</p><div><h1>Let’s work together.</h1><p>I’m always interested in hearing about thoughtful products, complicated problems, and teams that care about making things clearer for people.</p></div></section><section className="contact-list"><a href="mailto:isabel@isabelsolis.com"><span>✉</span><div><b>Email</b><small>isabel@isabelsolis.com</small></div><i>↗</i></a><a href="https://www.linkedin.com/in/isabelsolis" target="_blank" rel="noreferrer"><span>in</span><div><b>LinkedIn</b><small>linkedin.com/in/isabelsolis</small></div><i>↗</i></a><a href="https://medium.com/@isabelsolis" target="_blank" rel="noreferrer"><span>M</span><div><b>Medium</b><small>medium.com/@isabelsolis</small></div><i>↗</i></a></section></Shell>;
}

function App() {
  const route = useRoute();
  if (route.startsWith('case/')) return <CaseStudy title={decodeURIComponent(route.slice(5))}/>;
  const routes = {about: <About/>, portfolio: <Portfolio/>, ai: <Ollie/>, ask: <Ollie/>, journal: <Journal/>, contact: <Contact/>};
  return routes[route] || <Home/>;
}

createRoot(document.getElementById('root')).render(<App/>);
