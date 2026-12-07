import FigJamHero from '../components/home/FigJamHero'
import ExperienceStack from '../components/home/ExperienceStack'
import Testimonials from '../components/home/Testimonials'
import JournalCarousel from '../components/home/JournalCarousel'
import Reveal from '../components/Reveal'
import SiteFooter from '../components/SiteFooter'
import { PrimaryButton } from '../components/ui'
import { Link } from '../lib/router'
import skills from '../data/skill-index.json'

export default function Home() {
  return (
    <main className="flex w-full flex-col items-center justify-center">
      <FigJamHero />

      <ExperienceStack />

      <section className="flex w-full flex-col items-center justify-center section-shell">
        <Reveal className="flex w-full items-center justify-center gap-10 rounded-panel border border-solid border-[#c4c4c4] bg-white p-6 md:gap-[60px] md:p-8 lg:p-[40px] max-md:flex-col max-md:items-stretch">
          <div className="flex min-w-px flex-1 flex-col items-start gap-3 text-left [word-break:break-word]">
            <p className="w-full font-['Montserrat:Regular'] text-[12px] leading-[16px] tracking-[1.6px] text-[#444] uppercase">Skills</p>
            <p className="w-full font-['Hanken_Grotesk:SemiBold'] text-[26px] leading-[normal] font-semibold text-black md:text-[32px] lg:text-[36px]">Designing across systems, services, and high-stakes moments.</p>
          </div>
          <ul className="grid min-w-px flex-1 grid-cols-2 gap-x-4 gap-y-4 md:grid-cols-3 md:gap-x-6 md:gap-y-6">
            {skills.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 70} className="group flex items-center gap-[6px] font-['Hanken_Grotesk:Regular'] text-[16px] leading-[normal] text-black">
                <img alt="" src="./assets/7f5f2.svg" className="block size-[12px] transition-transform duration-300 group-hover:scale-150" />
                <Link to={`/skills/${s.slug}`} className="hover:underline underline-offset-4">{s.label}</Link>
              </Reveal>
            ))}
          </ul>
        </Reveal>
      </section>

      <Reveal className="w-full">
        <Testimonials />
      </Reveal>

      <JournalCarousel />

      <section className="flex w-full flex-col items-start bg-white section-shell">
        <Reveal className="relative flex w-full flex-col items-end justify-center overflow-clip rounded-panel px-6 py-8 md:p-10 lg:p-[60px]">
          <img alt="" src="./assets/8459f.png" className="pointer-events-none absolute inset-0 size-full rounded-panel object-cover opacity-80" />
          <div className="relative flex w-full flex-col items-start gap-4">
            <div className="flex items-center gap-2 rounded-detail border border-solid border-[#c4c4c4] bg-white px-3 py-[6px]">
              <img alt="" src="./assets/9ef4c.svg" className="block size-[16px]" />
              <p className="font-['Hanken_Grotesk:Regular'] text-[16px] leading-[normal] whitespace-nowrap text-black">Portfolio</p>
            </div>
            <div className="flex w-full flex-col items-center justify-center gap-6 overflow-clip rounded-panel border border-solid border-[#e5e5e5] bg-white p-6 shadow-[0_1px_3px_0_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1)] md:p-10 lg:p-[60px]">
              <p className="w-full text-center font-['Hanken_Grotesk:SemiBold'] text-[32px] leading-[normal] font-semibold text-[#16150f] md:text-[40px] lg:text-[48px]">Design in practice</p>
              <p className="w-full text-center font-['Hanken_Grotesk:Regular'] text-[18px] leading-[28px] font-normal text-[#2a2a28] md:text-[24px] md:leading-[32px]">Projects that show how I turn complex problems into thoughtful experiences.</p>
              <PrimaryButton to="/portfolio" className="design-in-practice-cta">
                View Work
              </PrimaryButton>
            </div>
          </div>
        </Reveal>
      </section>

      <SiteFooter />
    </main>
  )
}
