import { useEffect, useRef } from 'react'
import { ArrowLink, PrimaryButton } from '../ui'
import { layoutPixels } from '../../lib/layout'
import { companyLogos } from '../../data/companyLogos'

type Job = { company: string; role: string; badges: string[]; blurb: string; domain: string; url: string; logo: string; contain?: boolean }

const jobs: Job[] = [
  {
    company: 'Good Sam',
    badges: ['Automotive', 'B2C'],
    role: 'Sr. Product Designer',
    blurb: "I work with product teams to turn complicated requirements into an experience a customer can follow. Getting engineers involved early helps us work through the difficult decisions while the direction is still open.",
    domain: 'Goodsam.com',
    url: 'https://www.goodsam.com',
    logo: companyLogos.goodSam.src,
  },
  {
    company: 'Homegenius',
    badges: ['Real Estate', 'B2C', 'B2B'],
    role: 'Sr. Product Designer',
    blurb: "I designed real estate experiences that help people work through consequential property decisions. The work connected UX strategy to the details of the product.",
    domain: 'Homegenius.com',
    url: 'https://www.homegenius.com',
    logo: companyLogos.homegenius.src,
  },
  {
    company: 'WebMD',
    badges: ['Healthcare', 'B2C', 'SaaS'],
    role: 'Lead Product Designer',
    blurb: 'Led research and product design for search and health education tools, making it easier for people to find and understand reliable health information.',
    domain: 'Webmd.com',
    url: 'https://www.webmd.com',
    logo: companyLogos.webmd.src,
  },
  {
    company: 'Associa',
    badges: ['Real Estate', 'HOA', 'B2B', 'B2C'],
    role: 'Product Design Leader',
    blurb: "I led the research that shaped our product direction and stayed involved as the designs developed. Mentoring designers was also part of the role, with an emphasis on helping people explain and question their decisions.",
    domain: 'associaonline.com',
    url: 'https://www.associaonline.com',
    logo: companyLogos.associa.src,
    contain: true,
  },
]

const STICKY_TOP = 104
const STEP = 22

/**
 * Employment cards that pin to the top of the viewport and overlap one another as you scroll,
 * so the whole history is read in a single short scroll. Earlier cards recede (scale, dim) as the next one covers them.
 */
export default function ExperienceStack() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const wrapRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const update = () => {
      raf = 0
      const unit = layoutPixels(1)
      const n = jobs.length
      for (let i = 0; i < n; i++) {
        const card = cardRefs.current[i]
        const next = wrapRefs.current[i + 1]
        if (!card) continue
        let depth = 0
        // How far the following card has travelled over this one (0 = not touching, 1 = fully stacked).
        if (next) {
          const top = next.getBoundingClientRect().top
          const stuckAt = (STICKY_TOP + (i + 1) * STEP) * unit
          const approach = 520 * unit
          depth = Math.min(1, Math.max(0, (stuckAt + approach - top) / approach))
        }
        // Cards further back keep receding while later cards pile on.
        let behind = 0
        for (let j = i + 1; j < n; j++) {
          const w = wrapRefs.current[j]
          if (!w) continue
          const top = w.getBoundingClientRect().top
          const stuckAt = (STICKY_TOP + j * STEP) * unit
          behind += Math.min(1, Math.max(0, (stuckAt + 520 * unit - top) / (520 * unit)))
        }
        const p = reduce ? 0 : Math.min(behind, 3)
        const scale = 1 - p * 0.035
        card.style.transform = `scale(${scale.toFixed(4)})`
        card.style.filter = `brightness(${(1 - Math.min(depth, 1) * 0.04 - p * 0.015).toFixed(3)})`
        card.style.boxShadow = `0 ${(6 + depth * 10) * unit}px ${(18 + depth * 22) * unit}px rgba(30, 20, 120, ${0.05 + depth * 0.09})`
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id="experience" className="relative flex w-full items-start bg-[#f3f5fd] section-shell section-gap max-md:flex-col">
      <div className="flex min-w-px flex-1 flex-col items-start gap-6 md:sticky" style={{ top: `${STICKY_TOP / 16}rem` }}>
        <div className="flex w-full flex-col items-start gap-[0.875rem] text-left text-black [word-break:break-word]">
          <p className="w-full font-['Hanken_Grotesk:SemiBold'] text-[2.25rem] leading-[normal] font-semibold">Professional experience</p>
          <p className="w-full font-['Manrope:Regular'] text-[1.125rem] leading-[1.6] font-normal">
            I’ve spent more than 10 years designing digital products, with much of that work in healthcare and real estate. I’m drawn to projects where the person using a product has an important decision to make.
          </p>
        </div>
        <PrimaryButton href="./assets/IsabelSolis-Resume.pdf" download="IsabelSolis-Resume.pdf">Download Resume</PrimaryButton>
      </div>

      <div className="flex min-w-px flex-1 flex-col items-start pb-6">
        {jobs.map((job, i) => (
          <div
            key={job.company}
            ref={(el) => {
              wrapRefs.current[i] = el
            }}
            className="sticky w-full pb-6 md:pb-8"
            style={{ top: `${(STICKY_TOP + i * STEP) / 16}rem`, zIndex: i + 1 }}
          >
            <div
              ref={(el) => {
                cardRefs.current[i] = el
              }}
              className="flex w-full origin-top flex-col items-start justify-center gap-4 overflow-clip rounded-detail border border-solid border-[#f5f5f5] bg-white p-6 will-change-transform md:p-8"
            >
              <div className="flex w-full items-center gap-4" data-experience-heading>
                <div className="relative size-[4.3125rem] shrink-0 overflow-hidden rounded-detail">
                  <img loading="lazy" decoding="async" alt={`${job.company} logo`} src={job.logo} className={`absolute inset-0 size-full rounded-detail ${job.contain ? 'object-contain' : 'object-cover'}`} />
                </div>
                <div className="flex min-w-0 flex-1 flex-col items-start gap-1 [word-break:break-word]">
                  <h3 className="w-full font-['Hanken_Grotesk:Bold'] text-[1.25rem] leading-[normal] font-bold text-[#2a2a28] md:text-[1.5rem]">{job.company}</h3>
                  <p className="w-full font-['Hanken_Grotesk:Regular'] text-[1.125rem] leading-[normal] font-normal text-[#444] md:text-[1.5rem]">{job.role}</p>
                </div>
              </div>
              <ul className="flex w-full flex-wrap items-start gap-2" aria-label={`${job.company} industry and audience`} data-experience-badges>
                {job.badges.map(badge => <li key={badge} className="rounded-detail border border-solid border-[#757575] px-[0.625rem] py-[0.25rem] font-['Montserrat:Regular'] text-[0.75rem] leading-[1rem] font-normal tracking-[0.1rem] text-black uppercase">{badge}</li>)}
              </ul>
              <div className="flex w-full flex-col items-start gap-[1.125rem]">
                <p className="w-full font-['Manrope:Regular'] text-[1.125rem] leading-[1.6] font-normal text-[#444] [word-break:break-word]">{job.blurb}</p>
                <ArrowLink to={job.url}>{job.domain}</ArrowLink>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
