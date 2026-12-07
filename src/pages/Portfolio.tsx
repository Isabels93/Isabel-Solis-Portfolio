import Breadcrumbs from '../components/Breadcrumbs'
import { useEffect, useMemo, useRef } from 'react'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import Reveal from '../components/Reveal'
import { DotBackground, LinkArrow } from '../components/ui'
import { Link, usePath } from '../lib/router'
import { portfolioDescription } from '../lib/routes'
import { caseStudies, categories, type CaseCategory } from '../data/caseStudies'
import AutoplayVideo from '../components/AutoplayVideo'
import { companyLogos } from '../data/companyLogos'

const slugToCategory: Record<string, CaseCategory> = { '': 'ux', ux: 'ux', product: 'product', figma: 'figma', brand: 'brand' }
const categoryToSlug: Record<CaseCategory, string> = { ux: '/portfolio', product: '/portfolio/product', figma: '/portfolio/figma', brand: '/portfolio/brand' }

export default function Portfolio() {
  const path = usePath()
  const active = slugToCategory[path.replace(/^\/portfolio\/?/, '')] ?? 'ux'
  const items = useMemo(() => caseStudies.filter((c) => c.category === active), [active])
  const categoryBar = useRef<HTMLElement>(null)
  const results = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = categoryBar.current
    const selected = bar?.querySelector<HTMLElement>('[aria-current="page"]')
    if (!bar || !selected) return
    const container = bar.getBoundingClientRect()
    const tab = selected.getBoundingClientRect()
    // Reveal the active category on narrow screens without moving the page.
    if (tab.left < container.left) bar.scrollLeft += tab.left - container.left
    else if (tab.right > container.right) bar.scrollLeft += tab.right - container.right
  }, [active])

  useEffect(() => {
    const resetHeight = () => { if (results.current) results.current.style.minHeight = '' }
    window.addEventListener('resize', resetHeight)
    return () => window.removeEventListener('resize', resetHeight)
  }, [])

  return (
    <div className="flex w-full flex-col items-start bg-white">
      <DotBackground className="flex w-full flex-col items-start justify-center section-gap section-shell">
        <SiteNav />
        <div className="relative mx-auto flex w-full hero-frame flex-col items-start gap-[0.875rem]">
          <Breadcrumbs />
          <div className="flex items-center gap-2 rounded-detail border border-solid border-[#c4c4c4] bg-white px-3 py-[0.375rem]">
            <img alt="" src="./assets/55a14.svg" className="block size-[0.953125rem]" />
            <p className="font-['Hanken_Grotesk:Regular'] text-[1rem] leading-[normal] whitespace-nowrap text-black">Portfolio</p>
          </div>
          <div className="hero-card hero-card--padded flex w-full flex-col items-start justify-center gap-6 overflow-clip rounded-panel border border-solid border-[#e5e5e5] bg-white shadow-[0_0.0625rem_0.1875rem_0_rgba(0,0,0,0.1),0_0.0625rem_0.125rem_-0.0625rem_rgba(0,0,0,0.1)]">
            <h1 className="w-full text-balance font-['Hanken_Grotesk:Medium'] text-[2.125rem] leading-[1.2] font-medium text-[#16150f] md:text-[2.75rem] lg:text-[3.4375rem]">
              Finding the right problem. Making the next{' '}
              <span className="whitespace-nowrap">move clear.</span>
            </h1>
            <p className="w-full text-pretty font-['Hanken_Grotesk:Regular'] text-[1.125rem] leading-[1.6] text-[#444]">{portfolioDescription.replace(/ (?=\S+$)/, '\u00a0')}</p>
          </div>
        </div>

      </DotBackground>

      <section id="portfolio-results" tabIndex={-1} aria-label="Portfolio case studies" className="flex w-full scroll-mt-8 flex-col items-start gap-8 section-shell focus:outline-none md:gap-10">
        <nav ref={categoryBar} aria-label="Portfolio categories" className="portfolio-category-tabs">
          {categories.map(category => <Link
            key={category.id}
            to={categoryToSlug[category.id]}
            preserveScroll
            onClick={event => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
              if (category.id === active) { event.preventDefault(); return }
              const list = results.current
              if (!list) return
              // Leave only the space needed to avoid browser clamping when the
              // next category is shorter than the current viewport position.
              const outsideList = document.documentElement.scrollHeight - list.getBoundingClientRect().height
              const minimum = window.scrollY > 0 ? Math.max(0, window.scrollY + window.innerHeight - outsideList) : 0
              list.style.minHeight = `${Math.ceil(minimum)}px`
            }}
            aria-current={category.id === active ? 'page' : undefined}
            className="portfolio-category-tab"
          >
            {category.label}
          </Link>)}
        </nav>
        <div ref={results} className="flex w-full flex-col items-start section-gap">
          {items.map((c, i) => (
            <Reveal key={c.slug} delay={i * 70} className="w-full">
              <article className="w-full">
                <Link to={c.to} aria-label={`${c.cta}: ${c.title}`} className="group grid w-full grid-cols-1 items-center gap-6 rounded-detail focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a3aff] md:gap-10 lg:grid-cols-2">
                  <div className="relative block aspect-[4/3] w-full min-w-0 overflow-hidden rounded-detail border border-solid border-[#e6e6e6] bg-white">
                    <AutoplayVideo
                      src={c.video}
                      poster={c.thumb}
                      label={`${c.title} preview`}
                      className="absolute inset-0 size-full object-contain"
                    />
                  </div>
                  <div className="flex min-w-0 flex-col items-start justify-center gap-8">
                    <div className="flex w-full flex-col items-start gap-4 [word-break:break-word]">
                      <div className="flex w-full flex-col items-start gap-[0.375rem]">
                        <p className="w-full font-['Hanken_Grotesk:Regular'] text-[0.75rem] leading-[1rem] font-normal text-[#444]">{c.title} · {c.eyebrow}</p>
                        <div className="flex w-full min-w-0 items-center gap-4">
                          {c.company && <img
                            src={companyLogos[c.company].src}
                            alt={companyLogos[c.company].alt}
                            width="56"
                            height="56"
                            loading="lazy"
                            decoding="async"
                            className="size-12 shrink-0 rounded-detail object-contain md:size-14"
                          />}
                          <h2 className="min-w-0 flex-1 text-balance font-['Hanken_Grotesk:SemiBold'] text-[1.625rem] leading-[2.125rem] font-semibold text-black md:text-[2rem] md:leading-[2.625rem]">{c.headline.replace(/ (?=\S+$)/, '\u00a0')}</h2>
                        </div>
                      </div>
                      <p className="w-full font-['Hanken_Grotesk:Regular'] text-[1rem] leading-[normal] font-normal text-[#444]">{c.blurb}</p>
                    </div>
                    <span aria-hidden="true" className="inline-flex items-center justify-center gap-[0.875rem]">
                      <span className="font-['Hanken_Grotesk:SemiBold'] text-[1rem] font-semibold whitespace-nowrap text-black underline decoration-solid [text-underline-position:from-font]">{c.cta}</span>
                      <LinkArrow />
                    </span>
                  </div>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
