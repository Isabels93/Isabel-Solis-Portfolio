import Breadcrumbs from '../components/Breadcrumbs'
import RemoteStateDirectory from '../components/RemoteStateDirectory'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import { DotBackground, PageTag } from '../components/ui'
import { Link } from '../lib/router'

const examples = [
  {
    title: 'Give the team a question worth answering',
    text: 'In WebMD Search, research helped me see what people needed from a result before deciding to open it. That is the kind of evidence I want a team to be able to return to when a design decision is up for discussion.',
    to: '/portfolio/webmd-search/#turning-research-into-direction',
    label: 'See how research shaped WebMD Search',
  },
  {
    title: 'Make the reasoning visible',
    text: 'Homegenius asked buyers to share preferences before connecting with an agent. The case study walks through why some questions belonged early in that conversation and others could wait. Explaining that reasoning gives colleagues something more useful to respond to than a finished screen.',
    to: '/portfolio/homegenius/#designing-a-more-guided-search',
    label: 'Follow the decisions behind Homegenius',
  },
  {
    title: 'Build something others can work with',
    text: 'A design system has to make sense to someone who was not there when it was created. Atomic shows how I approached a foundation another designer could build on. That same care matters when teammates work in different places and need to move forward without waiting for a meeting.',
    to: '/portfolio/atomic/#designing-the-system',
    label: 'Explore the Atomic design system',
  },
]

export default function RemoteWork() {
  return <div className="flex w-full flex-col bg-white">
    <DotBackground className="section-shell flex w-full flex-col section-gap">
      <SiteNav />
      <div className="hero-frame relative flex flex-col items-start gap-4">
        <Breadcrumbs />
        <PageTag>Remote collaboration</PageTag>
        <div className="hero-card hero-card--padded flex w-full flex-col gap-6 rounded-panel border border-[#e5e5e5] bg-white shadow-sm">
          <h1 className="max-w-[24ch] text-[2.125rem] leading-tight font-semibold [text-wrap:balance] md:text-[2.75rem] lg:text-[3.4375rem]">Remote product design for teams across the United States</h1>
          <p className="max-w-[70ch] text-[1.125rem] leading-[1.7] [text-wrap:pretty]">I’m Isabel Solis, a Product Design Leader based in Dallas–Fort Worth. I’m available to work remotely with any company in the United States. A good design conversation does not depend on sharing an office, and my search for the right work extends well beyond Texas.</p>
          <Link to="/contact" className="site-button self-start">Let’s talk about your team</Link>
        </div>
      </div>
    </DotBackground>
    <main id="content" className="section-shell flex w-full flex-col gap-12">
      <section className="max-w-4xl">
        <h2 className="mb-4 text-[1.625rem] font-semibold md:text-[2rem]">Based in DFW, open to the work wherever it happens</h2>
        <p className="text-[1.0625rem] leading-[1.8] text-[#444]">If your company is in Austin, San Francisco, or New York, I’m available to join your team remotely from Dallas–Fort Worth. Those tech hubs are part of the picture, rather than the boundary of where I can contribute. I welcome conversations with companies anywhere in the country.</p>
        <p className="mt-4 text-[1.0625rem] leading-[1.8] text-[#444]">My work in healthcare has taught me to pay attention to what a decision asks of the person making it. Experience in real estate and the auto industry has broadened that perspective, including where those experiences overlap with finance or online retail. I bring that range to a new domain without assuming the last project already holds the answer.</p>
      </section>
      <section className="max-w-4xl">
        <h2 className="mb-4 text-[1.625rem] font-semibold md:text-[2rem]">Working together without sharing a desk</h2>
        <p className="text-[1.0625rem] leading-[1.8] text-[#444]">I want colleagues to understand why a design is taking shape, not just see where it ended up. I use Figma to put a question in front of the team while there is still room to change direction. Written context helps keep the discussion moving when someone cannot join a live review.</p>
        <p className="mt-4 text-[1.0625rem] leading-[1.8] text-[#444]">On software projects, I work with engineering as the design develops. A prototype gives us a way to examine behavior together before an assumption becomes expensive to change. The aim is a shared understanding of what we are building and why it deserves to be built that way.</p>
        <p className="mt-4 text-[1.0625rem] leading-[1.8] text-[#444]">We can agree on meeting overlap and how decisions will be shared around your team’s time zone. Some questions need a conversation; others benefit from time to think. I would rather make that distinction deliberately than fill the calendar to make remote work feel connected.</p>
      </section>
      <section aria-labelledby="remote-projects">
        <h2 id="remote-projects" className="mb-6 text-[1.625rem] font-semibold md:text-[2rem]">A closer look at how I work</h2>
        <p className="mb-6 max-w-4xl leading-[1.8] text-[#444]">These case studies show the thinking I would bring to your team. Follow each example into the part of the project where the decision took shape.</p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{examples.map(example => <Link key={example.to} to={example.to} className="flex min-w-0 flex-col gap-4 rounded-panel border border-[#e5e5e5] bg-white p-6 transition-[border-color,box-shadow,transform] hover:-translate-y-1 hover:border-[#4a3aff] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a3aff]">
          <h3 className="text-[1.375rem] font-semibold">{example.title}</h3>
          <p className="leading-[1.8] text-[#444]">{example.text}</p>
          <span className="mt-auto font-semibold text-[#4a3aff]">{example.label} <span aria-hidden="true">→</span></span>
        </Link>)}</div>
      </section>
      <section className="max-w-4xl">
        <h2 className="mb-4 text-[1.625rem] font-semibold">Explore the practice behind the work</h2>
        <p className="mb-4 leading-[1.8] text-[#444]">For more about how I approach a project, start with <Link to="/skills/product-design" className="underline underline-offset-4">product design</Link> or follow the evidence through my <Link to="/skills/ux-research" className="underline underline-offset-4">UX research</Link> work. My <Link to="/about/collaboration" className="underline underline-offset-4">approach to collaboration</Link> explains how I work through decisions with colleagues.</p>
      </section>
      <RemoteStateDirectory />
      <section className="flex flex-col items-start gap-4 rounded-panel bg-[#e9dbec] p-6 md:p-10">
        <h2 className="text-[1.625rem] font-semibold">Have a remote role or project in mind?</h2>
        <p className="max-w-3xl leading-[1.8] text-[#444]">Tell me what your team is working on and where you could use a design perspective. We can discuss the role and what working together remotely would look like.</p>
        <Link to="/contact" className="site-button">Contact Isabel</Link>
        <Link to="/areas" className="underline underline-offset-4">Explore all service areas</Link>
      </section>
    </main>
    <SiteFooter />
  </div>
}
