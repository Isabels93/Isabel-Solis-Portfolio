import Breadcrumbs from '../components/Breadcrumbs'
import SiteNav from '../components/SiteNav'
import SiteFooter, { SOCIAL } from '../components/SiteFooter'
import { DotBackground, LinkArrow, PageTag } from '../components/ui'
import { Link } from '../lib/router'
import { basePath } from '../lib/routes'
import { caseStudies } from '../data/caseStudies'

const email = 'mailto:isabelcsolisdesign@gmail.com?subject=Let%E2%80%99s%20talk%20about%20a%20design%20role'
const resume = `${basePath}assets/IsabelSolis-Resume.pdf`
const linkStyle = 'font-medium text-[#4a3aff] underline underline-offset-4'
const headingStyle = 'text-balance text-[1.75rem] leading-[1.15] font-semibold md:text-[2.25rem]'

const evidence = [
  {
    slug: 'webmd-search',
    title: 'Knowing which problem deserves the next iteration.',
    text: 'In WebMD Search, usability work with 15 participants helped me examine how people recognized a useful result. Follow the observations into the design direction to see how I move from a research finding to a specific interface decision.',
    section: 'turning-research-into-direction',
    label: 'Follow the research into the design',
  },
  {
    slug: 'homegenius',
    title: 'Designing for the conversation after the screen.',
    text: 'A homebuyer’s answers had to be useful when an agent entered the picture. The Homegenius flow shows how I think about the experience on both sides of a handoff.',
    section: 'designing-a-more-guided-search',
    label: 'Explore the buyer journey',
  },
  {
    slug: 'atomic',
    title: 'Helping the next designer start further ahead.',
    text: 'Atomic turns recurring interface decisions into a reusable Figma foundation. It offers a closer look at how I make consistency practical for someone doing the next piece of work.',
    section: 'designing-the-system',
    label: 'Look inside the system',
  },
]

export default function Recruiters() {
  return <div className="flex w-full flex-col bg-white">
    <DotBackground className="section-shell flex w-full flex-col section-gap">
      <SiteNav />
      <header className="hero-frame recruiter-hero-frame relative flex w-full flex-col items-start gap-4">
        <Breadcrumbs />
        <PageTag>For recruiters & hiring teams</PageTag>
        <div className="hero-card recruiter-hero-card w-full min-w-0 rounded-panel border border-[#e5e5e5] bg-white">
          <div className="recruiter-hero-copy">
            <div className="recruiter-hero-heading">
              <p className="recruiter-hero-eyebrow font-semibold tracking-[0.06em] text-[#4a3aff] uppercase"><span className="inline-block">Isabel Solis</span> · <span className="inline-block">Product Design Lead</span></p>
              <h1 className="recruiter-hero-title font-semibold">A strong design hire changes the conversation.</h1>
            </div>
            <p className="recruiter-hero-summary text-pretty text-[#444]">I’m a Product Design Lead with more than 10 years of experience. Some of the most useful design work begins when a team realizes the problem is different from the one it started with. I help make sense of that discovery and carry it into a product people can use.</p>
            <div className="recruiter-hero-actions">
              <Link to="/recruiters#selected-work" className="site-button site-button--secondary">See the work</Link>
              <Link to="/recruiters#start-a-conversation" className="site-button">Let’s talk about a role</Link>
            </div>
            <p className="recruiter-hero-availability text-pretty text-[#646464]">Based in Dallas–Fort Worth · Available for remote work across the US</p>
          </div>
          <figure className="recruiter-hero-portrait min-w-0">
            <div className="overflow-hidden rounded-panel border-[0.5rem] border-white shadow-[0_0.5rem_1.5rem_rgba(0,0,0,0.12)]">
              <img src="./assets/isabel-ollie-home-672.webp" srcSet="./assets/isabel-ollie-home-448.webp 448w, ./assets/isabel-ollie-home-672.webp 672w, ./assets/isabel-ollie-home-1086.webp 1086w" sizes="(min-width: 1440px) 32vw, (min-width: 704px) 36vw, (min-width: 600px) 512px, 85vw" width="1086" height="1448" alt="Isabel Solis at home with her dog, Ollie" fetchPriority="high" decoding="async" className="block w-full object-cover object-[50%_65%]" />
            </div>
            <figcaption className="mt-3 text-pretty text-[0.8125rem] leading-relaxed text-[#646464]">Ollie has sat through years of design critiques. His silence usually means I can keep going.</figcaption>
          </figure>
        </div>
      </header>
    </DotBackground>

    <main id="content" className="flex w-full flex-col">
      <section aria-labelledby="what-i-bring" className="section-shell">
        <h2 id="what-i-bring" className="mb-6 text-[0.875rem] tracking-[0.1em] text-[#646464] uppercase">Beyond the job title</h2>
        <div className="grid gap-8 md:grid-cols-3 lg:gap-10">
          <article className="flex min-w-0 flex-col items-start gap-4 border-t border-[#d9d9d9] pt-6">
            <h3 className="text-balance text-[1.375rem] leading-snug font-semibold">Someone who can work through what the brief leaves open.</h3>
            <p className="text-pretty leading-[1.8] text-[#444]">My experience includes healthcare, real estate, and automotive work. Those boundaries often cross into finance or online retail. Working across them has taught me to learn a domain without treating its familiar conventions as the only possible answer.</p>
            <Link to="/about" className={`${linkStyle} mt-auto`}>More about my background</Link>
          </article>
          <article className="flex min-w-0 flex-col items-start gap-4 border-t border-[#d9d9d9] pt-6">
            <h3 className="text-balance text-[1.375rem] leading-snug font-semibold">A brief opens a conversation.</h3>
            <p className="text-pretty leading-[1.8] text-[#444]">I want to understand what prompted a request before turning it into an interface. That can mean questioning a familiar flow or putting an early idea in front of someone to see where it breaks down. I help the team make that uncertainty useful, so the next decision rests on more than a convincing presentation.</p>
            <Link to="/about/product-strategy" className={`${linkStyle} mt-auto`}>How I approach product strategy</Link>
          </article>
          <article className="flex min-w-0 flex-col items-start gap-4 border-t border-[#d9d9d9] pt-6">
            <h3 className="text-balance text-[1.375rem] leading-snug font-semibold">The design has to survive contact with the product.</h3>
            <p className="text-pretty leading-[1.8] text-[#444]">I work with engineering while decisions are still taking shape. A prototype or a browser experiment gives us something concrete to examine together. My familiarity with implementation helps me explain the behavior that matters and work through a constraint without losing the purpose of the design.</p>
            <Link to="/about/collaboration" className={`${linkStyle} mt-auto`}>How I work across a team</Link>
          </article>
        </div>
      </section>

      <section id="selected-work" tabIndex={-1} aria-labelledby="selected-work-title" className="section-shell bg-[#f3f5fd]">
        <div className="mb-8 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-[45rem]">
            <p className="mb-3 text-[0.875rem] tracking-[0.1em] text-[#646464] uppercase">A few places to look closer</p>
            <h2 id="selected-work-title" className={headingStyle}>Follow the reasoning into the work.</h2>
          </div>
          <Link to="/portfolio" className={`${linkStyle} shrink-0`}>View the full portfolio</Link>
        </div>
        <div className="recruiter-evidence">
        <div className="recruiter-evidence-grid">
          {evidence.map((item, index) => {
            const project = caseStudies.find(project => project.slug === item.slug)!
            return <article key={item.slug} className={index === 0 ? 'recruiter-evidence-feature' : ''}>
              <Link to={`${project.to}#${item.section}`} className="recruiter-evidence-card group flex h-full min-w-0 overflow-hidden rounded-panel border border-[#e5e5e5] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#4a3aff]/40 hover:shadow-[var(--site-hover-shadow)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a3aff]">
                <img src={project.thumb} width="400" height="300" alt={`${project.title}: ${project.headline}`} loading="lazy" decoding="async" />
                <div className={`flex min-w-0 flex-1 flex-col items-start gap-3 ${index === 0 ? 'p-6 md:p-8' : 'p-6'}`}>
                  <p className="text-[0.8125rem] font-semibold text-[#646464]">{project.title}</p>
                  <h3 className="text-balance text-[1.375rem] leading-tight font-semibold">{item.title}</h3>
                  <p className="text-pretty text-[0.9375rem] leading-[1.8] text-[#444]">{item.text}</p>
                  <span className="mt-auto flex items-center gap-3 pt-2 text-[0.9375rem] font-semibold"><span className="underline underline-offset-4">{item.label}</span><LinkArrow /></span>
                </div>
              </Link>
            </article>
          })}
        </div>
        </div>
      </section>

      <section aria-labelledby="ai-and-ownership" className="section-shell grid items-center gap-8 bg-black text-white md:grid-cols-[0.65fr_1.6fr] md:gap-12">
        <figure className="mx-auto w-full max-w-[13rem] -rotate-[3deg] md:max-w-none">
          <img src="./assets/optimized/isabel-graduation-640.webp" srcSet="./assets/optimized/isabel-graduation-320.webp 320w, ./assets/optimized/isabel-graduation-640.webp 640w, ./assets/optimized/isabel-graduation-960.webp 960w, ./assets/optimized/isabel-graduation-1440.webp 1440w" sizes="(min-width: 1440px) 24vw, (min-width: 768px) 26vw, 208px" width="1877" height="2736" alt="Isabel Solis celebrating graduation in her cap and gown" loading="lazy" decoding="async" className="block h-auto w-full rounded-panel border-[0.5rem] border-white" />
        </figure>
        <div className="flex min-w-0 flex-col items-start gap-5">
          <p className="text-[0.875rem] tracking-[0.1em] text-[#bfb8ff] uppercase">How I work now</p>
          <h2 id="ai-and-ownership" className={`${headingStyle} text-white`}>More room to explore. Still responsible for the decision.</h2>
          <p className="max-w-[65ch] text-pretty leading-[1.8] text-[#e5e5e5]">I use Claude and ChatGPT to prototype directly in the product’s codebase. Working with its existing frameworks lets me push a design further while seeing how it behaves within the actual tech stack. Engineers get a working starting point they can review and build on, and what we learn in code feeds back into the design.</p>
          <p className="max-w-[65ch] text-pretty leading-[1.8] text-[#e5e5e5]">Working closely with Product Owners and Project Managers has also shaped how I think about scope and delivery. I can bring that broader perspective into a design role, with a clear understanding of who needs to make the next call.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-[0.9375rem]">
            <Link to="/skills/ai-native-sdlc" className="underline underline-offset-4 hover:text-[#bfb8ff]">My AI-native workflow</Link>
            <Link to="/skills/product-owner" className="underline underline-offset-4 hover:text-[#bfb8ff]">Product ownership</Link>
            <Link to="/skills/project-manager" className="underline underline-offset-4 hover:text-[#bfb8ff]">Project management</Link>
          </div>
        </div>
      </section>

      <section id="start-a-conversation" tabIndex={-1} aria-labelledby="contact-for-a-role" className="section-shell grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div className="flex flex-col items-start gap-5">
          <p className="text-[0.875rem] tracking-[0.1em] text-[#646464] uppercase">For the next conversation</p>
          <h2 id="contact-for-a-role" className={headingStyle}>Tell me what your team needs to figure out.</h2>
          <p className="max-w-[58ch] text-pretty leading-[1.8] text-[#444]">If you’re recruiting a Product Design Lead or an experienced product designer, I’d like to hear about the work behind the opening. Share the role and what the team needs from its next designer. That gives us a useful place to start.</p>
          <p className="max-w-[58ch] text-pretty leading-[1.8] text-[#444]">I’m based in Dallas–Fort Worth and available to work remotely with US companies. For roles with an on-site component in DFW, let’s discuss the location and what the team needs.</p>
          <a href={email} className="site-button">Email me about a role</a>
          <a href="mailto:isabelcsolisdesign@gmail.com" className={`${linkStyle} max-w-full break-all`}>isabelcsolisdesign@gmail.com</a>
        </div>
        <aside aria-label="Recruiter resources" className="self-start rounded-panel border border-[#e5e5e5] bg-white p-6 md:p-8">
          <h3 className="mb-6 text-[1.375rem] font-semibold">Keep the introduction handy.</h3>
          <div className="flex flex-col divide-y divide-[#e5e5e5]">
            <a href={resume} className="group flex items-center justify-between gap-4 py-4 font-medium"><span>View my résumé <span className="text-[0.875rem] text-[#646464]">(PDF)</span></span><LinkArrow /></a>
            <a href={SOCIAL.linkedin} className="group flex items-center justify-between gap-4 py-4 font-medium"><span>Connect on LinkedIn</span><LinkArrow /></a>
            <Link to="/guide" className="group flex items-center justify-between gap-4 py-4 font-medium"><span>Find a case study for your team</span><LinkArrow /></Link>
          </div>
          <p className="mt-5 text-[0.9375rem] leading-[1.8] text-[#646464]">You’re welcome to share this page with a hiring manager. The project links go straight to the relevant part of each case study.</p>
        </aside>
      </section>
    </main>
    <SiteFooter />
  </div>
}
