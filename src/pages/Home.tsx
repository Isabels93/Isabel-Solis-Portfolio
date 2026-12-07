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
        <Reveal className="flex w-full items-center justify-center gap-10 rounded-panel border border-solid border-[#c4c4c4] bg-white p-6 md:gap-[3.75rem] md:p-8 lg:p-[2.5rem] max-md:flex-col max-md:items-stretch">
          <div className="flex min-w-px flex-1 flex-col items-start gap-3 text-left [word-break:break-word]">
            <p className="w-full font-['Montserrat:Regular'] text-[0.75rem] leading-[1rem] tracking-[0.1rem] text-[#444] uppercase">Skills</p>
            <p className="w-full font-['Hanken_Grotesk:SemiBold'] text-[1.625rem] leading-[normal] font-semibold text-black md:text-[2rem] lg:text-[2.25rem]">Designing across systems, services, and high-stakes moments.</p>
          </div>
          <ul className="grid min-w-px flex-1 grid-cols-2 gap-x-4 gap-y-4 md:grid-cols-3 md:gap-x-6 md:gap-y-6">
            {skills.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 70} className="group flex items-center gap-[0.375rem] font-['Hanken_Grotesk:Regular'] text-[1rem] leading-[normal] text-black">
                <img alt="" src="./assets/7f5f2.svg" className="block size-[0.75rem] transition-transform duration-300 group-hover:scale-150" />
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
        <Reveal className="relative flex w-full flex-col items-end justify-center overflow-clip rounded-panel px-6 py-8 md:p-10 lg:p-[3.75rem]">
          <img alt="" src="./assets/8459f.png" className="pointer-events-none absolute inset-0 size-full rounded-panel object-cover opacity-80" />
          <div className="relative flex w-full flex-col items-start gap-4">
            <div className="flex items-center gap-2 rounded-detail border border-solid border-[#c4c4c4] bg-white px-3 py-[0.375rem]">
              <img alt="" src="./assets/9ef4c.svg" className="block size-[1rem]" />
              <p className="font-['Hanken_Grotesk:Regular'] text-[1rem] leading-[normal] whitespace-nowrap text-black">Portfolio</p>
            </div>
            <div className="flex w-full flex-col items-center justify-center gap-6 overflow-clip rounded-panel border border-solid border-[#e5e5e5] bg-white p-6 shadow-[0_0.0625rem_0.1875rem_0_rgba(0,0,0,0.1),0_0.0625rem_0.125rem_-0.0625rem_rgba(0,0,0,0.1)] md:p-10 lg:p-[3.75rem]">
              <p className="w-full text-center font-['Hanken_Grotesk:SemiBold'] text-[2rem] leading-[normal] font-semibold text-[#16150f] md:text-[2.5rem] lg:text-[3rem]">Design in practice</p>
              <p className="w-full text-center font-['Hanken_Grotesk:Regular'] text-[1.125rem] leading-[1.75rem] font-normal text-[#2a2a28] md:text-[1.5rem] md:leading-[2rem]">Projects that show how I turn complex problems into thoughtful experiences.</p>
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
