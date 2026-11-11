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
      <DotBackground className="flex w-full flex-col items-start justify-center gap-6 md:gap-[60px] px-6 py-8 md:p-10 lg:px-[40px] lg:py-[80px]">
        <SiteNav />
        <div className="relative flex w-full flex-col items-start gap-[14px]">
          <div className="flex items-center gap-2 rounded-[12px] border border-solid border-[#c4c4c4] bg-white px-3 py-[6px]">
            <img alt="" src="./assets/55a14.svg" className="block size-[15.25px]" />
            <p className="font-['Hanken_Grotesk:Regular'] text-[16px] leading-[normal] whitespace-nowrap text-black">Case Studies</p>
          </div>
          <div className="flex w-full flex-col items-center justify-center overflow-clip rounded-[18px] border border-solid border-[#e5e5e5] bg-white p-6 shadow-[0_1px_3px_0_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1)] md:p-10 lg:p-[60px]">
            <h1 className="w-full font-['Hanken_Grotesk:Medium'] text-[34px] leading-[normal] font-medium text-[#16150f] md:text-[44px] lg:text-[55px]">Simplifying complex experiences through thoughtful design.</h1>
          </div>
        </div>
        <div className="relative flex w-full items-start gap-3 max-md:flex-wrap md:gap-10" role="tablist">
          {categories.map((c) => {
            const on = c.id === active
            return (
              <Link
                key={c.id}
                to={categoryToSlug[c.id]}
                role="tab"
                aria-selected={on}
                className={`flex min-w-px flex-1 flex-col items-center justify-center rounded-[16777200px] px-3 py-[6px] text-center text-[16px] leading-[normal] text-black transition-all duration-300 max-md:min-w-[44%] ${
                  on
                    ? "bg-[#e9dbec] font-['Hanken_Grotesk:SemiBold'] font-semibold shadow-[0_6px_16px_rgba(233,219,236,0.9)]"
                    : "border border-solid border-[#757575] bg-white font-['Hanken_Grotesk:Regular'] font-normal hover:-translate-y-0.5 hover:border-black hover:shadow-[0_6px_14px_rgba(0,0,0,0.08)]"
                }`}
              >
                {c.label}
              </Link>
            )
          })}
        </div>
      </DotBackground>

      <section className="flex w-full flex-col items-start px-6 py-8 md:p-10 lg:px-[40px] lg:py-[80px]">
        <div key={active} className="flex w-full flex-col items-start gap-6 md:gap-[60px] border-t border-solid border-white">
          {items.map((c, i) => (
            <Reveal key={c.slug} delay={i * 70} className="w-full">
              <article className="group flex w-full items-center justify-center gap-6 md:gap-10 max-md:flex-col max-md:items-stretch">
                <Link to={c.to} aria-label={c.title} className="relative block h-[260px] w-full shrink-0 overflow-hidden rounded-[12px] border border-solid border-[#e6e6e6] bg-white sm:h-[300px] md:h-[300px] md:max-h-[400px] md:min-w-px md:max-w-[400px] md:flex-1">
                  <AutoplayVideo
                    src={c.video}
                    poster={c.thumb}
                    label={`${c.title} preview`}
                    className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                </Link>
                <div className="flex min-w-px flex-1 flex-col items-start justify-center gap-8">
                  <div className="flex w-full flex-col items-start gap-4 [word-break:break-word]">
                    <div className="flex w-full flex-col items-start gap-[6px]">
                      <p className="w-full font-['Hanken_Grotesk:Regular'] text-[12px] leading-[16px] font-normal text-[#444]">{c.eyebrow}</p>
                      <p className="w-full font-['Hanken_Grotesk:SemiBold'] text-[26px] leading-[34px] font-semibold text-black md:text-[32px] md:leading-[42px]">{c.title}</p>
                    </div>
                    <p className="w-full font-['Hanken_Grotesk:Regular'] text-[16px] leading-[normal] font-normal text-[#444]">{c.blurb}</p>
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
