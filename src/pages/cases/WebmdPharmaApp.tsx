import CaseDomainTransfer from '../../components/CaseDomainTransfer'
import CaseHeroFrame from '../../components/CaseHeroFrame'
import CaseStudyHeading from '../../components/CaseStudyHeading'
import { CaseHeroVideo, CaseStudyLoopVideo } from '../../components/AutoplayVideo'
import InteractiveDotPattern from '../../components/InteractiveDotPattern'
import SiteFooter from '../../components/SiteFooter'
import SiteNav from '../../components/SiteNav'
import domainTransfer from '../../data/case-domain-transfer/webmd-pharma-app.json'
import { portfolioVideos } from '../../data/portfolioVideos'

const findings = [
  ['Navigation', 'Users needed a more straightforward way to move between sections of medication information. With several categories available, locating a specific answer could require more effort than necessary.'],
  ['Layout & content', 'The amount of information on medication pages made it difficult to quickly identify important details. Improving the organization of content became a priority, particularly for people looking for one specific piece of information.'],
  ['Visual design', 'The interface needed a clearer visual hierarchy to distinguish headings, supporting information, and interactive elements. Establishing a more consistent layout would make the experience easier to scan.'],
  ['Tools & features', 'The research highlighted opportunities to make existing tools and supporting features easier to discover. These elements could provide additional value, but their placement and presentation needed to feel more connected to the overall experience.'],
] as const

export default function WebmdPharmaApp() {
  return <div className="bg-white">
    <header className="dot-pattern-hero content-stretch flex flex-col section-gap items-center justify-center overflow-clip section-shell relative shrink-0 w-full">
      <InteractiveDotPattern />
      <SiteNav variant="hero" ollieMode="ask" />
      <CaseHeroFrame>
        <div className="case-hero-copy flex min-w-0 flex-col items-start gap-4">
          <p className="rounded-detail border border-[#c4c4c4] bg-white px-3 py-1.5">WebMD</p>
          <div className="hero-card hero-card--padded flex w-full flex-col gap-6 rounded-panel border border-[#e5e5e5] bg-white">
            <CaseStudyHeading slug="webmd-pharma-app" />
            <p className="text-[1rem] leading-[1.75] text-[#444]">A mobile medication-reference experience that makes detailed information easier to find, read, and navigate without reducing the depth people need.</p>
            <div className="flex flex-wrap gap-2" aria-label="Project context"><span className="rounded-detail border border-[#757575] px-2.5 py-1 text-xs uppercase tracking-wider">Health</span><span className="rounded-detail border border-[#757575] px-2.5 py-1 text-xs uppercase tracking-wider">Mobile</span><span className="rounded-detail border border-[#757575] px-2.5 py-1 text-xs uppercase tracking-wider">B2C</span></div>
          </div>
        </div>
        <CaseHeroVideo {...portfolioVideos.drugMobileBrowser} title="WebMD Pharmaceutical Database App" />
      </CaseHeroFrame>
    </header>

    <main id="content">
      <section className="section-shell section-gap grid gap-8 border-y border-[#c4c4c4] py-8 sm:grid-cols-2 lg:grid-cols-4">
        <div><p className="text-sm font-semibold uppercase tracking-wider text-[#555]">Product</p><p>WebMD</p></div>
        <div><p className="text-sm font-semibold uppercase tracking-wider text-[#555]">Skills</p><p>UI Design<br />Prototyping<br />Native iOS<br />Native Android</p></div>
        <div><p className="text-sm font-semibold uppercase tracking-wider text-[#555]">My role</p><p>Lead Product Designer</p></div>
        <div><p className="text-sm font-semibold uppercase tracking-wider text-[#555]">Source</p><p className="flex flex-col gap-1"><a href="https://apps.apple.com/us/app/webmd-symptom-checker/id295076329" target="_blank" rel="noreferrer" className="text-[#4a3aff] underline underline-offset-4">WebMD on the App Store ↗</a><a href="https://play.google.com/store/apps/details?id=com.webmd.android" target="_blank" rel="noreferrer" className="text-[#4a3aff] underline underline-offset-4">WebMD on Google Play ↗</a></p></div>
      </section>

      <section className="section-shell section-gap max-w-[75rem] space-y-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#555]">Overview</p>
        <h2 className="site-display-title">Making medication information easier to navigate on mobile.</h2>
        <p>WebMD&apos;s Pharmaceutical Database gives people access to medication information, including uses, side effects, interactions, warnings, and patient reviews. While the platform offers substantial information, presenting it in a way that&apos;s easy to understand and navigate can be challenging, particularly on smaller screens.</p>
        <p>The goal was to improve the mobile experience by examining how people find, read, and interact with medication information. Rather than removing content, I focused on improving how that information was organized and presented so users could find what they needed without working through everything on the page.</p>
      </section>

      <section className="section-shell section-gap bg-[#f7f7f7]">
        <div className="max-w-[75rem] space-y-6"><p className="text-sm font-semibold uppercase tracking-wider text-[#555]">The challenge</p><h2 className="site-display-title">Making complex information easier to understand.</h2><p>Medication information can be difficult to navigate when a single page contains sections covering everything from dosage instructions to potential side effects. The challenge was finding a way to make this information more approachable without compromising the detail people expect from a healthcare resource.</p><p>The existing experience presented opportunities to improve navigation, content hierarchy, and the overall structure of medication pages. On mobile, these issues became more noticeable because of limited screen space and the amount of information people needed to review. I wanted to understand which parts of the experience were creating unnecessary friction and how the design could better support people looking for specific answers.</p></div>
      </section>

      <section className="section-shell section-gap max-w-[75rem] space-y-6" aria-labelledby="research-and-discovery">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#555]">Research & discovery</p><h2 id="research-and-discovery" data-case-section="" tabIndex={-1} className="site-display-title">Understanding how people navigate medication information.</h2>
        <p>I began by reviewing the existing experience and examining how other healthcare platforms organize medication information. The research included unmoderated usability testing, competitive analysis, and a review of user feedback. Across these activities, approximately 300 data points were collected and organized to identify recurring usability concerns.</p>
        <p>Rather than treating each observation as an isolated issue, I looked for patterns in how users navigated the experience, interpreted information, and interacted with the tools available to them. The findings grouped into four areas:</p>
        <div className="grid gap-4 md:grid-cols-2">{findings.map(([title, text]) => <article key={title} className="rounded-panel border border-[#e5e5e5] bg-white p-6"><h3 className="text-xl font-semibold">{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className="section-shell section-gap bg-[#f7f7f7]" aria-labelledby="defining-the-design-direction"><div className="max-w-[75rem] space-y-6"><p className="text-sm font-semibold uppercase tracking-wider text-[#555]">Defining the design direction</p><h2 id="defining-the-design-direction" data-case-section="" tabIndex={-1} className="site-display-title">Turning research into design decisions.</h2><p>After reviewing the findings, I identified which problems could be addressed through changes to the interface and information architecture. One of the biggest considerations was how to simplify the experience without simplifying the information itself.</p><p>Medication content requires a certain level of detail, and removing information purely to create a cleaner interface wasn&apos;t the right approach. Instead, I explored ways to give users more control over how they moved through the content. The direction focused on improving readability, establishing consistent navigation patterns, and creating a clearer relationship between the sections of a medication page.</p></div></section>

      <section className="section-shell section-gap max-w-[75rem] space-y-6" aria-labelledby="design-process"><p className="text-sm font-semibold uppercase tracking-wider text-[#555]">Design process</p><h2 id="design-process" data-case-section="" tabIndex={-1} className="site-display-title">Organizing information around user needs.</h2><p>I reviewed the structure of existing medication pages and identified opportunities to improve how information was grouped, including the relationship between content categories, navigation elements, and supporting tools.</p><p>From there, I explored layouts that would let people scan information more easily while retaining access to detailed content. As the interface developed, I paid particular attention to spacing, typography, navigation, and the placement of interactive elements. Each decision was intended to make longer medication pages feel more manageable on mobile.</p><CaseStudyLoopVideo src="./assets/portfolio-videos/drug-app-macbook-no-browser.mp4" poster="./assets/portfolio-videos/drug-app-macbook-no-browser.png" label="WebMD Pharmaceutical Database App design process walkthrough" aspectRatio="16 / 9" staticWhenReducedMotion /></section>

      <section className="section-shell section-gap bg-[#f7f7f7]" aria-labelledby="solution"><div className="max-w-[75rem] space-y-6"><p className="text-sm font-semibold uppercase tracking-wider text-[#555]">The solution</p><h2 id="solution" data-case-section="" tabIndex={-1} className="site-display-title">A more structured medication experience.</h2><p>The redesigned experience focused on improving how users navigate and understand medication information without taking away the depth of content available to them.</p><div className="grid gap-4 md:grid-cols-2"><article><h3 className="text-xl font-semibold">Improved navigation</h3><p>A more organized navigation structure helps users move between medication categories and locate the information they are looking for.</p></article><article><h3 className="text-xl font-semibold">Clearer content hierarchy</h3><p>Adjustments to typography, spacing, and content organization establish a more consistent reading experience while keeping supporting details accessible.</p></article><article><h3 className="text-xl font-semibold">Better use of visual elements</h3><p>Visual elements support understanding and create clearer distinctions between sections, with an emphasis on usability rather than decoration.</p></article><article><h3 className="text-xl font-semibold">More accessible tools</h3><p>Supporting tools and features are integrated so people can recognize their purpose and access them when they are useful.</p></article></div></div></section>

      <section className="section-shell section-gap max-w-[75rem] space-y-6" aria-labelledby="prototyping-and-validation"><p className="text-sm font-semibold uppercase tracking-wider text-[#555]">Prototyping & validation</p><h2 id="prototyping-and-validation" data-case-section="" tabIndex={-1} className="site-display-title">Evaluating the experience.</h2><p>Prototyping made it possible to explore how the proposed changes would work together, particularly when moving between medication sections. I used the research findings to guide interaction patterns and evaluate whether the updated structure addressed the problems identified earlier.</p><p>An important part of this process was considering how the experience would behave across screen sizes, including how navigation and content would adapt to mobile. The objective was a consistent, usable experience without forcing the same layout across every device.</p></section>

      <section className="section-shell section-gap bg-[#f7f7f7]" aria-labelledby="outcomes-and-impact"><div className="max-w-[75rem] space-y-6"><p className="text-sm font-semibold uppercase tracking-wider text-[#555]">Outcomes & impact</p><h2 id="outcomes-and-impact" data-case-section="" tabIndex={-1} className="site-display-title">Improving clarity without reducing content.</h2><p>The proposed redesign addressed opportunities identified during research, including navigation, content hierarchy, and the discoverability of supporting features. By reorganizing how medication information was presented, the design aimed to reduce the effort required to locate specific details and make longer pages easier to navigate.</p><p>The project established a clearer direction for presenting complex healthcare information on smaller screens while maintaining consistency with the broader WebMD experience. These are intended improvements of the redesign, not measured post-launch performance.</p></div></section>

      <section className="section-shell section-gap max-w-[75rem] space-y-6" aria-labelledby="reflection"><p className="text-sm font-semibold uppercase tracking-wider text-[#555]">Final thoughts</p><h2 id="reflection" data-case-section="" tabIndex={-1} className="site-display-title">Clarity without losing depth.</h2><p>This project reinforced that simplifying healthcare information doesn&apos;t necessarily mean showing less. Sometimes the bigger design problem is helping people know where to look. The goal wasn&apos;t to shorten the experience for the sake of making it look cleaner, but to make the information easier to navigate and understand.</p><p>It also reminded me how much influence information architecture and visual hierarchy have on the overall experience. Even relatively small changes to the way content is grouped and presented can make a complicated interface feel more approachable.</p></section>
      <div className="section-shell"><CaseDomainTransfer content={domainTransfer} /></div>
    </main>
    <SiteFooter />
  </div>
}
