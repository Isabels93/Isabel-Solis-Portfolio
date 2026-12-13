import FigJamHero from '../components/home/FigJamHero'
import ExperienceStack from '../components/home/ExperienceStack'
import Testimonials from '../components/home/Testimonials'
import JournalCarousel from '../components/home/JournalCarousel'
import Reveal from '../components/Reveal'
import SiteFooter from '../components/SiteFooter'
import { PrimaryButton } from '../components/ui'
import SkillsExplorer from '../components/home/SkillsExplorer'
import OllieDiscovery from '../components/OllieDiscovery'

export default function Home() {
  return (
    <main className="flex w-full flex-col items-center justify-center">
      <FigJamHero />

      <ExperienceStack />

      <SkillsExplorer />

      <div className="section-shell w-full"><OllieDiscovery /></div>

      <Reveal className="w-full">
        <Testimonials />
      </Reveal>

      <JournalCarousel />

      <section className="flex w-full flex-col items-start bg-white section-shell">
        <Reveal className="relative flex w-full flex-col items-end justify-center overflow-clip rounded-panel px-6 py-8 md:p-10 lg:p-[3.75rem]">
          <img alt="" src="./assets/optimized/8459f.webp" className="pointer-events-none absolute inset-0 size-full rounded-panel object-cover opacity-80" />
          <div className="relative flex w-full flex-col items-start gap-4">
            <div className="flex items-center gap-2 rounded-detail border border-solid border-[#c4c4c4] bg-white px-3 py-[0.375rem]">
              <img alt="" src="./assets/9ef4c.svg" className="block size-[1rem]" />
              <p className="font-['Hanken_Grotesk:Regular'] text-[1rem] leading-[normal] whitespace-nowrap text-black">Portfolio</p>
            </div>
            <div className="flex w-full flex-col items-center justify-center gap-6 overflow-clip rounded-panel border border-solid border-[#e5e5e5] bg-white p-6 shadow-[0_0.0625rem_0.1875rem_0_rgba(0,0,0,0.1),0_0.0625rem_0.125rem_-0.0625rem_rgba(0,0,0,0.1)] md:p-10 lg:p-[3.75rem]">
              <p className="site-display-title w-full text-center font-['Hanken_Grotesk:SemiBold'] font-semibold text-[#16150f]">Design in practice</p>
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
