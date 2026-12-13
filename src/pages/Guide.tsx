import Breadcrumbs from '../components/Breadcrumbs'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import { DotBackground, PageTag } from '../components/ui'
import { Link } from '../lib/router'
import { publicPages } from '../lib/routes'
import guide from '../data/portfolio-guide.json'
import HiringEvidence, { HiringPriorityLinks } from '../components/HiringEvidence'

const groups = [
  { label: 'Portfolio case studies', matches: (path: string) => path.startsWith('/portfolio/') && !['product', 'figma', 'brand'].includes(path.split('/').at(-1)!) },
  { label: 'Design approaches and toolkit', matches: (path: string) => path.startsWith('/about/') },
  { label: 'Design skills', matches: (path: string) => path.startsWith('/skills/') },
  { label: 'Service areas', matches: (path: string) => path.startsWith('/areas/') },
]

export default function Guide() {
  return <div className="flex w-full flex-col bg-white">
    <DotBackground className="section-shell flex w-full flex-col section-gap">
      <SiteNav />
      <div className="hero-frame relative flex flex-col items-start gap-4">
        <Breadcrumbs />
        <PageTag>Portfolio guide</PageTag>
        <div className="hero-card hero-card--padded flex w-full flex-col gap-6 rounded-panel border border-[#e5e5e5] bg-white">
          <h1 className="text-[2.125rem] leading-tight font-semibold md:text-[2.75rem] lg:text-[3.4375rem]">A guide to my portfolio</h1>
          <p className="max-w-[70ch] text-[1.125rem] leading-[1.7]">{guide.summary}</p>
          <p className="max-w-[70ch] leading-[1.8]">{guide.positioning}</p>
        </div>
      </div>
    </DotBackground>
    <main id="content" className="section-shell flex w-full flex-col gap-12">
      <section aria-labelledby="hiring-priorities">
        <h2 id="hiring-priorities" className="mb-4 text-[1.75rem] font-semibold md:text-[2.25rem]">Find evidence for a design role</h2>
        <p className="mb-6 max-w-[70ch] text-pretty leading-[1.8]">Choose the responsibility you need to assess, then follow the linked decisions in the work. For availability, a résumé, and contact details, visit the <Link to="/recruiters" className="text-[#4a3aff] underline underline-offset-4">recruiter introduction</Link>.</p>
        <HiringPriorityLinks />
        <HiringEvidence />
      </section>
      <section aria-labelledby="reading-paths">
        <h2 id="reading-paths" className="mb-6 text-[1.75rem] font-semibold md:text-[2.25rem]">More ways to explore the work</h2>
        <div className="grid gap-6 md:grid-cols-2">{guide.readingPaths.map((path, index) => <article key={path.title} className="flex min-w-0 flex-col gap-4 rounded-panel border border-[#e5e5e5] p-6 md:p-8">
          <p className="text-[0.875rem] font-semibold text-[#4a3aff]">{String(index + 1).padStart(2, '0')}</p>
          <h3 className="text-[1.375rem] font-semibold">{path.title}</h3>
          <p className="leading-[1.8]">{path.description}</p>
          <ul className="flex flex-col gap-3">{path.links.map(link => <li key={link.path}><Link to={link.path} className="underline underline-offset-4">{link.label}</Link></li>)}</ul>
        </article>)}</div>
      </section>
      <section className="max-w-[75ch]">
        <h2 className="mb-4 text-[1.75rem] font-semibold">Reading the work in context</h2>
        <p className="leading-[1.8]">{guide.context}</p>
      </section>
      <section aria-labelledby="page-directory">
        <h2 id="page-directory" className="mb-6 text-[1.75rem] font-semibold md:text-[2.25rem]">Explore the full portfolio</h2>
        <ul className="mb-8 flex flex-wrap gap-5">{publicPages.filter(page => !page.restricted && page.path !== '/guide' && page.path.split('/').length <= 2).map(page => <li key={page.path}><Link to={page.path} className="underline underline-offset-4">{page.path === '/' ? 'Home' : page.title}</Link></li>)}</ul>
        <div className="grid gap-8 md:grid-cols-2">{groups.map(group => <section key={group.label}>
          <h3 className="mb-4 text-[1.375rem] font-semibold">{group.label}</h3>
          <ul className="flex flex-col gap-3">{publicPages.filter(page => !page.restricted && group.matches(page.path)).map(page => <li key={page.path}><Link to={page.path} className="underline underline-offset-4">{page.title}</Link></li>)}</ul>
        </section>)}</div>
      </section>

    </main>
    <SiteFooter />
  </div>
}
