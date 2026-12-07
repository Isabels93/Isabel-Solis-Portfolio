import CaseHeroFrame from '../../components/CaseHeroFrame'
import SiteNav from '../../components/SiteNav'
import SiteFooter from '../../components/SiteFooter'
import { SiteCopyright } from '../../components/SiteFooter'
import { CaseHeroVideo, CaseStudyLoopVideo } from '../../components/AutoplayVideo'

const assetPathPrefix = "./assets";
const imgIconMedium = `${assetPathPrefix}/08e51.svg`;
const imgIconLinkden = `${assetPathPrefix}/7f7c5.svg`;
const imgHeroSection = `${assetPathPrefix}/8459f.png`;

type IconsProps = {
  className?: string;
  icon?: "Medium" | "Linkden";
};

function Icons({ className, icon = "Linkden" }: IconsProps) {
  const isLinkden = icon === "Linkden";
  return (
    <div className={className || `relative ${isLinkden ? "size-[0.75rem]" : "h-[0.75rem] w-[0.9426875rem]"}`} id={isLinkden ? "node-1_98" : "node-1_96"}>
      {icon === "Medium" && (
        <div className="absolute inset-[0_-6.08%_0_0]">
          <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgIconMedium} />
        </div>
      )}
      {isLinkden && <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLinkden} />}
    </div>
  );
}

type ButtonProps = {
  className?: string;
  type?: "Circle Button";
};

function Button({ className, type = "Circle Button" }: ButtonProps) {
  return (
    <div className={className || "bg-white border border-[#ebebeb] border-solid content-stretch flex items-center justify-center p-[0.75rem] relative rounded-detail size-[2.625rem]"}>
      <Icons className="h-[0.75rem] relative shrink-0 w-[0.9426875rem]" icon="Medium" />
    </div>
  );
}

export default function WebMdPharmaceuticalDatabase() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center relative size-full">
      <div className="content-stretch flex flex-col section-gap items-center justify-center overflow-clip section-shell relative shrink-0 w-full">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-white inset-0" />
          <img loading="lazy" decoding="async" alt="" className="absolute max-w-none object-cover opacity-80 size-full" src={imgHeroSection} />
        </div>
        <SiteNav variant="hero" ollieMode="ask" />
        <CaseHeroFrame>
          <div className="case-hero-copy flex min-w-0 flex-col items-start">
            <div className="bg-white border border-[#c4c4c4] border-solid content-stretch flex gap-[0.5rem] items-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black whitespace-nowrap">
                WebMD
              </p>
            </div>
            <div className="hero-card hero-card--padded bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col gap-[1.5rem] items-start justify-center overflow-clip relative rounded-panel shadow-[0rem_0.0625rem_0.1875rem_0rem_rgba(0,0,0,0.1),0rem_0.0625rem_0.125rem_-0.0625rem_rgba(0,0,0,0.1)] shrink-0 w-full">
              <div className="content-stretch flex flex-col gap-[1.5rem] items-start relative shrink-0 w-full">
                <h1 className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[2.625rem] relative shrink-0 text-[#2a2a28] text-[2rem] w-full">{`WebMD Pharmaceutical Database `}</h1>
              </div>
              <div className="content-stretch flex gap-[1rem] items-start relative shrink-0 flex-wrap">
                <div className="border border-[#757575] border-solid content-stretch flex flex-col items-start px-[0.625rem] py-[0.25rem] relative rounded-detail shrink-0">
                  <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[0.75rem] text-black tracking-[0.1rem] uppercase whitespace-nowrap">
                    Health
                  </p>
                </div>
                <div className="border border-[#757575] border-solid content-stretch flex flex-col items-start px-[0.625rem] py-[0.25rem] relative rounded-detail shrink-0">
                  <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[0.75rem] text-black tracking-[0.1rem] uppercase whitespace-nowrap">
                    B2C
                  </p>
                </div>
              </div>
            </div>
          </div>
          <CaseHeroVideo src="./assets/video/pharma.mp4" poster="./assets/hero/pharma.png" title="WebMD Pharmaceutical Database" />
        </CaseHeroFrame>
      </div>
      <div className="content-stretch flex flex-col items-start section-shell relative shrink-0 w-full">
        <div className="border-[#c4c4c4] border-b border-solid border-t content-stretch grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 lg:flex items-center relative shrink-0 w-full">
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] border-[#c4c4c4] max-lg:border-b lg:border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] h-full items-start min-w-px px-6 md:px-[2rem] py-8 md:py-10 lg:py-[3.75rem] relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">{`Product `}</p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                WebMD Pharmaceutical Database
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] border-[#c4c4c4] max-lg:border-b lg:border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px px-6 md:px-[2rem] py-8 md:py-10 lg:py-[3.75rem] relative text-black">
            <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
              Skills
            </p>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
              Research,
              <br aria-hidden />
              UX Strategy
              <br aria-hidden />
              UI Design
              <br aria-hidden />
              Prototyping
            </p>
          </div>
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1rem] h-full items-start min-w-px px-6 md:px-[2rem] py-8 md:py-10 lg:py-[3.75rem] relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                My Role
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                Lead Product Designer
              </p>
            </div>
          </div>
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] border-[#c4c4c4] lg:border-l border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] h-full items-start min-w-px px-6 md:px-[2rem] py-8 md:py-10 lg:py-[3.75rem] relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                Source
              </p>
              <a className="[text-underline-position:from-font] block cursor-pointer decoration-from-font decoration-solid font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] underline w-full" href="https://www.webmd.com/drugs/2/index" target="_blank">
                webmd.com/drugs
              </a>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col section-gap items-start case-study-section relative shrink-0 w-full">
          <h2 className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
            What is WebMD Pharmaceutical Database?
          </h2>
          <div className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[1rem] text-black w-full whitespace-pre-wrap">
            <p className="leading-[normal] mb-0">The Pharmaceutical Database from WebMD provides people with access to information on prescription drugs, over-the-counter medications, vitamins, and supplements via the web and through mobile devices.</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal]">Users are able to research drugs, understand the side effects and precautions, check for possible interactions, identify different pills, and look into other drug information all in one place.</p>
          </div>
          <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-start p-[2rem] relative rounded-detail shrink-0 w-full flex-wrap">
            <div className="bg-[#ffecbd] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                🤝
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.125rem] items-start min-w-px relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                Finding trusted information
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                People usually have a particular question in mind, for example whether a symptom is a side effect, whether two medications interact, or what information they should have before starting something new. It should assist them in getting to that information swiftly
              </p>
            </div>
          </div>
          <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-start p-[2rem] relative rounded-detail shrink-0 w-full flex-wrap">
            <div className="bg-[#ffecbd] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                🧠
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.125rem] items-start min-w-px relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                Making complexity manageable
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                The information included in drug monographs is extensively reviewed from a clinical point of view. The problem was to make this level of detail accessible without taking away any information that people might need.
              </p>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-center justify-center case-study-section relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-6 md:gap-[2rem] items-start relative shrink-0 w-full">
            <h2 className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">{`The Challenge `}</h2>
            <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[1rem] w-full">
              Medication pages offer a lot of information, but having more details does not always make them easier to use. Research showed that users could navigate the site, but they sometimes missed important tools and content. The crowded layout made the pages feel overwhelming. The search feature was sometimes hard to find, and valuable features like images, reviews, and the interaction checker had to compete with many other elements on the page. The goal was to create a clearer structure for the information people most wanted to find.
            </p>
            <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-start p-[2rem] relative rounded-detail shrink-0 w-full flex-wrap">
              <div className="bg-[#ffd1a3] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                  ❓
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.125rem] items-start min-w-px relative">
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[1rem] w-full">
                  Question
                </p>
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                  What could we do to make complex medication information easier to find and understand without compromising the depth and credibility that users expect from WebMD?
                </p>
              </div>
            </div>
          </div>
          <img loading="lazy" decoding="async" alt="" src="./assets/slots/10170.png" className="shrink-0 w-full h-auto block rounded-detail" />
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-center justify-center case-study-section relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[0.875rem] items-start relative shrink-0 text-black w-full">
            <h2 id="research-and-early-thinking" data-case-section="" tabIndex={-1} className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Research and Early Thinking
            </h2>
            <div className="font-['Manrope:Regular'] font-normal leading-[0] relative shrink-0 text-[1.125rem] w-full whitespace-pre-wrap">
              <p className="leading-[1.6] mb-0">To understand how people searched for medications, navigated drug monographs, and decided what mattered most, I reviewed the experience on both desktop and mobile devices.</p>
              <p className="leading-[1.6] mb-0">​</p>
              <p className="leading-[1.6]">For the broader pharmaceutical experience, I conducted usability testing with 15 participants on desktop and mobile devices, and additional app research produced about 300 data points, which I grouped into four recurring themes.</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-6 md:gap-[2rem] items-start relative shrink-0 w-full">
            <div className="content-stretch flex gap-[1.5rem] items-center relative shrink-0 w-full flex-wrap">
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px p-[1.5rem] relative rounded-detail">
                <div className="content-stretch flex gap-[1rem] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                      🧭
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                      Navigation
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] text-black w-full">
                  A clearer content hierarchy and navigation help people move between medication details, precautions, side effects, and interaction information without losing their place.
                </p>
              </div>
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px p-[1.5rem] relative rounded-detail">
                <div className="content-stretch flex gap-[1rem] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                      📰
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">{`Layout & Content`}</p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] text-black w-full">
                  Although sections like Uses and Precautions were useful, the amount of information made the pages feel crowded.
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[1.5rem] items-start relative shrink-0 w-full flex-wrap">
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px p-[1.5rem] relative rounded-detail">
                <div className="content-stretch flex gap-[1rem] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                      🎨
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                      Visual Design
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] text-black w-full">
                  People reacted positively to the experience but wished that images of medication should play a more prominent role.
                </p>
              </div>
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px p-[1.5rem] relative rounded-detail">
                <div className="content-stretch flex gap-[1rem] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                      🛠️
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                      Tools
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] text-black w-full">
                  Although Rx Search was useful, its presentation made it blend into the surrounding content and made it more likely to be overlooked.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-start justify-center case-study-section relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-6 md:gap-[2rem] items-start leading-[normal] relative shrink-0 w-full">
            <h2 className="font-['Hanken_Grotesk:SemiBold'] font-semibold relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Turning Research Into Direction
            </h2>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal relative shrink-0 text-[#444] text-[1rem] w-full">
              The research changed the project’s focus. Instead of just reorganizing drug pages, we aimed to make the information easier to find and understand. We wanted the experience to guide people from their question to the right answer, without making them learn the whole pharmaceutical database first.
            </p>
          </div>
          <img loading="lazy" decoding="async" alt="" src="./assets/slots/10185.png" className="shrink-0 w-full h-auto block rounded-detail" />
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
            <div className="[word-break:break-word] border border-[#ebebeb] border-solid content-stretch flex flex-col items-start leading-[normal] overflow-clip relative rounded-detail shrink-0 text-[1rem] text-black w-full">
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Bold'] font-bold gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Insights
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Opportunity
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start px-[1.25rem] py-[0.875rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Important tools were being overlooked
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Give high-value utilities greater prominence
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Dense pages created cognitive load
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Break information into clearer, scannable sections
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Users wanted more visual medication information
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Make imagery easier to discover
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Search played a critical role in discovery
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Strengthen entry points into medication search
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Mobile users needed faster access
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Prioritize the most important information earlier in the experience
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-center justify-center case-study-section relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-6 md:gap-[2rem] items-start leading-[normal] relative shrink-0 w-full">
            <h2 id="from-design-to-live-product" data-case-section="" tabIndex={-1} className="font-['Hanken_Grotesk:SemiBold'] font-semibold relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              From Design to Live Product
            </h2>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal relative shrink-0 text-[#444] text-[1rem] w-full">
              The WebMD Monograph redesign is now live. The final product brings together clearer medication information, improved imagery, stronger content hierarchy, and supporting tools designed to make dense drug information easier to scan, understand, and navigate across devices.
            </p>
          </div>
          <CaseStudyLoopVideo
            src="./assets/video/webmd-pharma-desktop.m4v"
            poster="./assets/slots/10194.png"
            label="WebMD pharmaceutical database live product walkthrough"
          />
        </div>
        <div className="[word-break:break-word] border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-start case-study-section relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[1rem] items-start justify-center leading-[normal] relative shrink-0 w-full">
            <h2 className="font-['Hanken_Grotesk:SemiBold'] font-semibold relative shrink-0 text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] text-black w-full">
              Key Design Decisions
            </h2>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal relative shrink-0 text-[#444] text-[1rem] w-full">
              The experience was influenced by four major decisions.
            </p>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              01
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Design around scanning, not reading everything
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[62.5rem] relative shrink-0 text-[1rem] text-black w-full">
                Drug monographs can be long by necessity. Rather than reducing valuable information, I focused on helping users scan the page and recognize relevant sections faster.
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              02
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Give important tools room to stand out
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[62.5rem] relative shrink-0 text-[1rem] text-black w-full">
                Features like medication search and interaction checking could not provide value if people did not notice them. Their placement and visual hierarchy became core to the experience.
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              03
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Use imagery as information
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[62.5rem] relative shrink-0 text-[1rem] text-black w-full">
                Medication imagery was not treated as decoration. Users actively looked for visual confirmation, so images needed to be easier to find and more useful.
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              04
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Build one experience across different contexts
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[62.5rem] relative shrink-0 text-[1rem] text-black w-full">
                Someone researching medication on a desktop may behave differently from someone checking information quickly on their phone. The hierarchy remained consistent while adapting to each device.
              </p>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-start justify-center case-study-section relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-6 md:gap-[2rem] items-start relative shrink-0 w-full">
            <h2 id="reflection" data-case-section="" tabIndex={-1} className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Reflection
            </h2>
            <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-start p-[2rem] relative rounded-detail shrink-0 w-full flex-wrap">
              <div className="bg-[#ffeaea] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                  👁️
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.125rem] items-start min-w-px relative text-black">
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                  Helping Users Know Where to Look
                </p>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">{`This project reinforced that simplifying healthcare information doesn't necessarily mean showing less. Sometimes the bigger design problem is helping people know where to look. By creating a clearer hierarchy for search, medication information, imagery, and tools, I made a dense healthcare product feel more approachable while preserving the depth users depend on.`}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <SiteFooter withCopyright={false} />
      <SiteCopyright />
    </div>
  );
}
