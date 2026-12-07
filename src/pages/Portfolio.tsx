import Breadcrumbs from '../components/Breadcrumbs'
import { useMemo } from 'react'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import Reveal from '../components/Reveal'
import { ArrowLink, DotBackground } from '../components/ui'
import { Link, usePath } from '../lib/router'
import { caseStudies, categories, type CaseCategory } from '../data/caseStudies'
import AutoplayVideo from '../components/AutoplayVideo'

const slugToCategory: Record<string, CaseCategory> = { '': 'ux', ux: 'ux', product: 'product', figma: 'figma', brand: 'brand' }
const categoryToSlug: Record<CaseCategory, string> = { ux: '/portfolio', product: '/portfolio/product', figma: '/portfolio/figma', brand: '/portfolio/brand' }

export default function Portfolio() {
  const path = usePath()
  const active = slugToCategory[path.replace(/^\/portfolio\/?/, '')] ?? 'ux'
  const items = useMemo(() => caseStudies.filter((c) => c.category === active), [active])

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
            <h1 className="w-full font-['Hanken_Grotesk:Medium'] text-[2.125rem] leading-[normal] font-medium text-[#16150f] md:text-[2.75rem] lg:text-[3.4375rem]">Simplifying complex experiences through thoughtful design.</h1>
            <p className="w-full font-['Hanken_Grotesk:Regular'] text-[1.125rem] leading-[1.6] text-[#444]">View case studies</p>
          </div>
        </div>
        <div className="relative hero-frame grid w-full grid-cols-2 auto-rows-fr gap-4 md:grid-cols-4 lg:gap-10" role="tablist">
          {categories.map((c) => {
            const on = c.id === active
            return (
              <Link
                key={c.id}
                to={categoryToSlug[c.id]}
                role="tab"
                aria-selected={on}
                className={`flex min-w-0 flex-col items-center justify-center rounded-detail border border-solid px-3 py-[0.375rem] text-center text-[1rem] leading-[normal] text-black transition-all duration-300 ${
                  on
                    ? "border-transparent bg-[#e9dbec] font-['Hanken_Grotesk:SemiBold'] font-semibold shadow-[0_0.375rem_1rem_rgba(233,219,236,0.9)]"
                    : "border-[#757575] bg-white font-['Hanken_Grotesk:Regular'] font-normal hover:-translate-y-0.5 hover:border-black hover:shadow-[0_0.375rem_0.875rem_rgba(0,0,0,0.08)]"
                }`}
              >
                {c.label}
              </Link>
            )
          })}
        </div>
      </DotBackground>

      <section className="flex w-full flex-col items-start section-shell">
        <div key={active} className="flex w-full flex-col items-start section-gap border-t border-solid border-white">
          {items.map((c, i) => (
            <Reveal key={c.slug} delay={i * 70} className="w-full">
              <article className="group grid w-full grid-cols-1 items-center gap-6 md:gap-10 lg:grid-cols-2">
                <Link to={c.to} aria-label={c.title} className="relative block aspect-[4/3] w-full min-w-0 overflow-hidden rounded-detail border border-solid border-[#e6e6e6] bg-white">
                  <AutoplayVideo
                    src={c.video}
                    poster={c.thumb}
                    label={`${c.title} preview`}
                    className="absolute inset-0 size-full object-contain"
                  />
                </Link>
                <div className="flex min-w-0 flex-col items-start justify-center gap-8">
                  <div className="flex w-full flex-col items-start gap-4 [word-break:break-word]">
                    <div className="flex w-full flex-col items-start gap-[0.375rem]">
                      <p className="w-full font-['Hanken_Grotesk:Regular'] text-[0.75rem] leading-[1rem] font-normal text-[#444]">{c.eyebrow}</p>
                      <p className="w-full font-['Hanken_Grotesk:SemiBold'] text-[1.625rem] leading-[2.125rem] font-semibold text-black md:text-[2rem] md:leading-[2.625rem]">{c.title}</p>
                    </div>
                    <p className="w-full font-['Hanken_Grotesk:Regular'] text-[1rem] leading-[normal] font-normal text-[#444]">{c.blurb}</p>
                  </div>
                  <ArrowLink to={c.to}>{c.cta}</ArrowLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
