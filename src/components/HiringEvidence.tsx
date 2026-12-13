import { Link, usePath } from '../lib/router'
import guide from '../data/portfolio-guide.json'

export function HiringPriorityLinks() {
  const path = usePath()
  return <nav aria-label="Hiring priorities" className="mb-6 flex flex-wrap gap-2">
    {guide.hiringPriorities.map(item => <Link key={item.id} to={`${path}#hiring-${item.id}`} className="site-button site-button--secondary site-button--compact">{item.title}</Link>)}
  </nav>
}

/** The same claims and source links appear in both hiring entry points. */
export default function HiringEvidence() {
  return <div data-hiring-evidence="" className="grid gap-6 md:grid-cols-2">
    {guide.hiringPriorities.map((item, index) => <article key={item.id} id={`hiring-${item.id}`} tabIndex={-1} aria-labelledby={`hiring-${item.id}-title`} className={`flex min-w-0 flex-col items-start gap-4 rounded-panel border border-[#e5e5e5] bg-white p-6 focus:outline-2 focus:outline-offset-3 focus:outline-[#4a3aff] md:p-8 ${index === guide.hiringPriorities.length - 1 ? 'md:col-span-2' : ''}`}>
      <p className="text-[0.8125rem] font-semibold tracking-[0.06em] text-[#4a3aff]">{String(index + 1).padStart(2, '0')}</p>
      <h3 id={`hiring-${item.id}-title`} className="text-[1.375rem] leading-snug font-semibold">{item.title}</h3>
      <p className="max-w-[65ch] text-pretty text-[1.125rem] leading-relaxed font-medium text-[#16150f]">{item.question}</p>
      <p className="max-w-[70ch] text-pretty leading-[1.8] text-[#444]">{item.summary}</p>
      <ul className="mt-auto flex flex-col gap-3 pt-2">{item.links.map(link => <li key={link.path}><Link to={link.path} className="text-[0.9375rem] leading-relaxed font-medium text-[#4a3aff] underline underline-offset-4">{link.label}</Link></li>)}</ul>
      {item.note && <p className="max-w-[75ch] border-t border-[#e5e5e5] pt-4 text-pretty text-[0.875rem] leading-[1.7] text-[#646464]">{item.note}</p>}
    </article>)}
  </div>
}
