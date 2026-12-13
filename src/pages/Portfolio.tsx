import Breadcrumbs from '../components/Breadcrumbs'
import { useEffect, useMemo, useRef } from 'react'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import Reveal from '../components/Reveal'
import { DotBackground } from '../components/ui'
import { Link, navigate, usePath } from '../lib/router'
import { caseStudies, categories, type CaseCategory } from '../data/caseStudies'
import PortfolioProjectCard from '../components/PortfolioProjectCard'
import OlliePortfolioCard from '../components/OlliePortfolioCard'
import { portfolioConversations } from '../data/ollie-portfolio'
import './portfolio-cards.css'

const slugToCategory: Record<string, CaseCategory> = { '': 'ux', ux: 'ux', brand: 'brand', engineering: 'engineering', 'design-systems': 'design-systems', 'artificial-intelligence': 'artificial-intelligence' }
const categoryToSlug: Record<CaseCategory, string> = { ux: '/portfolio', brand: '/portfolio/brand', engineering: '/portfolio/engineering', 'design-systems': '/portfolio/design-systems', 'artificial-intelligence': '/portfolio/artificial-intelligence' }

export default function Portfolio() {
  const path = usePath()
  const active = slugToCategory[path.replace(/^\/portfolio\/?/, '')] ?? 'ux'
  const items = useMemo(() => caseStudies.filter((c) => c.category === active), [active])
  const conversationPosition = Math.min(portfolioConversations[active].insertAfter, items.length)
  const gridItems = [...items.slice(0, conversationPosition), null, ...items.slice(conversationPosition)]
  const categoryControls = useRef<HTMLDivElement>(null)
  const results = useRef<HTMLDivElement>(null)

  const preserveListPosition = () => {
    const list = results.current
    if (!list) return
    const outsideList = document.documentElement.scrollHeight - list.getBoundingClientRect().height
    const minimum = window.scrollY > 0 ? Math.max(0, window.scrollY + window.innerHeight - outsideList) : 0
    list.style.minHeight = `${Math.ceil(minimum)}px`
  }

  useEffect(() => {
    const resetHeight = () => { if (results.current) results.current.style.minHeight = '' }
    let previousWidth = categoryControls.current?.getBoundingClientRect().width
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width !== previousWidth) { previousWidth = entry.contentRect.width; resetHeight() }
    })
    if (categoryControls.current) observer.observe(categoryControls.current)
    window.addEventListener('resize', resetHeight)
    return () => { observer.disconnect(); window.removeEventListener('resize', resetHeight) }
  }, [])

  return (
    <div className="flex w-full flex-col items-start bg-white">
      <DotBackground className="portfolio-header flex w-full flex-col items-start justify-center section-shell">
        <SiteNav />
        <div className="portfolio-header-meta relative mx-auto flex w-full hero-frame flex-col items-start">
          <Breadcrumbs />
          <div className="flex items-center gap-2 rounded-detail border border-solid border-[#c4c4c4] bg-white px-3 py-[0.375rem]">
            <img alt="" src="./assets/55a14.svg" className="block size-[0.953125rem]" />
            <h1 className="font-['Hanken_Grotesk:Regular'] text-[1rem] font-normal leading-[normal] whitespace-nowrap text-black">Portfolio</h1>
          </div>
        </div>

      </DotBackground>

      <section id="portfolio-results" tabIndex={-1} aria-label="Portfolio case studies" className="portfolio-results flex w-full scroll-mt-8 flex-col items-start gap-8 section-shell focus:outline-none md:gap-10">
        <div ref={categoryControls} className="portfolio-category-controls">
        <label className="portfolio-category-picker" htmlFor="portfolio-category">
          <span>Project category</span>
          <span className="portfolio-category-select-wrap">
            <select id="portfolio-category" value={active} onChange={event => {
              const category = event.target.value as CaseCategory
              if (category === active) return
              preserveListPosition()
              navigate(categoryToSlug[category], { preserveScroll: true })
            }}>{categories.map(category => <option key={category.id} value={category.id}>{category.label}</option>)}</select>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="m7 10 5 5 5-5" /></svg>
          </span>
        </label>
        <nav aria-label="Portfolio categories" className="portfolio-category-tabs">
          {categories.map(category => <Link
            key={category.id}
            to={categoryToSlug[category.id]}
            preserveScroll
            onClick={event => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
              if (category.id === active) { event.preventDefault(); return }
              preserveListPosition()
            }}
            aria-current={category.id === active ? 'page' : undefined}
            className="portfolio-category-tab"
          >
            {category.label}
          </Link>)}
        </nav>
        </div>
        <div ref={results} className="portfolio-project-grid">
          {gridItems.map((c, i) => (
            <Reveal key={c?.slug ?? `ollie-${active}`} delay={i * 70} className="w-full">
              {c ? <PortfolioProjectCard project={c} /> : <OlliePortfolioCard category={active} />}
            </Reveal>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
