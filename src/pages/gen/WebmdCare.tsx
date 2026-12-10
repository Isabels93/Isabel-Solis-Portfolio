import CaseDomainTransfer from '../../components/CaseDomainTransfer'
import domainTransfer from '../../data/case-domain-transfer/webmd-care.json'
import CaseStudyHeading from '../../components/CaseStudyHeading'
import CaseHeroFrame from '../../components/CaseHeroFrame'
import SiteNav from '../../components/SiteNav'
import SiteFooter from '../../components/SiteFooter'
import { SiteCopyright } from '../../components/SiteFooter'
import { CaseHeroVideo, CaseStudyLoopVideo } from '../../components/AutoplayVideo'

const assetPathPrefix = "./assets";
const imgIconMedium = `${assetPathPrefix}/08e51.svg`;
const imgIconLinkden = `${assetPathPrefix}/7f7c5.svg`;
const imgHeroSection = `${assetPathPrefix}/optimized/8459f.webp`;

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

export default function TheWebMdCareSaaSPlatform() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center relative size-full">
      <div className="content-stretch flex flex-col section-gap items-center justify-center overflow-clip section-shell relative shrink-0 w-full">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-white inset-0" />
          <img decoding="async" alt="" className="absolute max-w-none object-cover opacity-80 size-full" src={imgHeroSection} />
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
                <CaseStudyHeading slug="webmd-care" />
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
                <div className="border border-[#757575] border-solid content-stretch flex flex-col items-start px-[0.625rem] py-[0.25rem] relative rounded-detail shrink-0">
                  <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[0.75rem] text-black tracking-[0.1rem] uppercase whitespace-nowrap">
                    B2B
                  </p>
                </div>
              </div>
            </div>
          </div>
          <CaseHeroVideo src="./assets/video/webmd-care.mp4" poster="./assets/optimized/hero/care.webp" title="WebMD Care" />
        </CaseHeroFrame>
      </div>
      <div className="content-stretch flex flex-col items-start section-shell relative shrink-0 w-full">
        <div className="border-[#c4c4c4] border-b border-solid border-t content-stretch grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 lg:flex items-center relative shrink-0 w-full">
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] border-[#c4c4c4] max-lg:border-b lg:border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] h-full items-start min-w-px px-6 md:px-[2rem] py-8 md:py-10 lg:py-[3.75rem] relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">{`Product `}</p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                WebMD’s Care App
              </p>
            </div>
          </div>
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] border-[#c4c4c4] max-lg:border-b lg:border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] h-full items-start min-w-px px-6 md:px-[2rem] py-8 md:py-10 lg:py-[3.75rem] relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                Skills
              </p>
              <div className="font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[1rem] w-full">
                <p className="leading-[normal] mb-0">Product Design</p>
                <p className="leading-[normal] mb-0">{`UX Research & Testing`}</p>
                <p className="leading-[normal] mb-0">Interaction Design</p>
                <p className="leading-[normal] mb-0">Prototyping</p>
                <p className="leading-[normal]">{`Native iOS & Android`}</p>
              </div>
            </div>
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
              <a className="[text-underline-position:from-font] block cursor-pointer decoration-from-font decoration-solid font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] underline w-full" href="https://apps.apple.com/us/app/webmd-symptom-checker/id295076329" target="_blank">
                apps.apple.com
              </a>
              <a className="[text-underline-position:from-font] block cursor-pointer decoration-from-font decoration-solid font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] underline w-full" href="https://play.google.com/store/apps/details?id=com.webmd.android&hl=en_US" target="_blank">
                play.google.com
              </a>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col section-gap items-start case-study-section relative shrink-0 w-full">
          <h2 className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">The project</h2>
          <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">I worked on the point where comparing providers becomes a decision to book. The WebMD Care design needed to carry what someone had learned about a provider into the scheduling step, with enough context for that choice to make sense.</p>
          <div className="case-study-project-cards">
            <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-start p-[2rem] relative rounded-detail shrink-0 w-full flex-wrap">
              <div className="bg-[#ffecbd] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                  👩🏽‍⚕️
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.125rem] items-start min-w-px relative text-black">
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                  Finding the right provider
                </p>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                  Specialty and location filters give someone a starting point for narrowing the provider search.
                </p>
              </div>
            </div>
            <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-start p-[2rem] relative rounded-detail shrink-0 w-full flex-wrap">
              <div className="bg-[#ffecbd] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                  🎬
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.125rem] items-start min-w-px relative text-black">
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                  Moving from research to action
                </p>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                  Once someone chooses a provider, the experience carries that choice into scheduling.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-center justify-center case-study-section relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-6 md:gap-[2rem] items-start relative shrink-0 w-full">
            <h2 className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">{`The Challenge `}</h2>
            <div className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[#444] text-[1rem] w-full whitespace-pre-wrap">
              <p className="leading-[normal] mb-0">A nearby provider is not necessarily the right provider. Someone may need to check insurance before they can consider an appointment. I wanted to understand which information people needed to rule an option in or out, and when it needed to appear.</p>
              <p className="leading-[normal] mb-0">​</p>
              <p className="leading-[normal]">Useful provider information was scattered across the experience. That made comparison harder and left people doing extra work before they could decide whom to contact.</p>
            </div>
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
                  How could someone find enough context to choose a provider and continue into booking without starting over?
                </p>
              </div>
            </div>
          </div>
          <img loading="lazy" decoding="async" alt="" src="./assets/optimized/slots/14934.webp" className="shrink-0 w-full h-auto block rounded-detail" />
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-center justify-center case-study-section relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[0.875rem] items-start relative shrink-0 text-black w-full">
            <h2 className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Research and Early Thinking
            </h2>
            <div className="font-['Manrope:Regular'] font-normal leading-[0] relative shrink-0 text-[1.125rem] w-full whitespace-pre-wrap">
              <p className="leading-[1.6] mb-0">I ran moderated usability testing with 10 participants aged 19 to 60. As they searched for care, I asked about the information they used to judge a provider. Their explanations helped me understand what needed to be available before someone could make a choice.</p>
              <p className="leading-[1.6] mb-0">​</p>
              <p className="leading-[1.6]">The research showed that merely providing the relevant options was not sufficient; users also needed some context in order to feel confident about making their choice.</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col section-gap items-start relative shrink-0 w-full">
            <div className="content-stretch flex gap-[1.5rem] items-center relative shrink-0 w-full max-md:flex-col max-md:items-stretch flex-wrap">
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px p-[1.5rem] relative rounded-detail">
                <div className="content-stretch flex gap-[1rem] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-white w-[1rem]">
                      🔎
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                      Search
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] text-black w-full">
                  I examined how patients narrowed the provider search. The early concepts gave the most useful criteria a clearer place in that decision, so someone would not have to work through every option at once.
                </p>
              </div>
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px p-[1.5rem] relative rounded-detail">
                <div className="content-stretch flex gap-[1rem] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                      👤
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                      Profiles
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] text-black w-full">
                  I looked at what patients needed to learn from a profile before considering an appointment. That helped me decide which information belonged near the first comparison and which details could be explored later.
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[1.5rem] items-center justify-center relative shrink-0 w-full max-md:flex-col max-md:items-stretch flex-wrap">
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px p-[1.5rem] relative rounded-detail">
                <div className="content-stretch flex gap-[1rem] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-white w-[1rem]">
                      🏔️
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                      Journey
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] text-black w-full">
                  I mapped the journey through to scheduling. A choice made during discovery should not be lost when someone is ready to book, so I looked for the points where the connection between those steps broke down.
                </p>
              </div>
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px p-[1.5rem] relative rounded-detail">
                <div className="content-stretch flex gap-[1rem] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                      📅
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                      Booking
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] text-black w-full">
                  I explored what the booking flow needed to communicate before asking someone to continue. Appointment availability was part of that question. The sequence should explain enough of the process for the next action to make sense.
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
              The research made me look past the results list. A useful option still needed enough context for someone to decide whether to act on it.
            </p>
          </div>
          <img loading="lazy" decoding="async" alt="" src="./assets/optimized/slots/14948.webp" className="shrink-0 w-full h-auto block rounded-detail" />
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
                  Large result sets felt overwhelming
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Organize filters into useful categories
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Provider information influenced trust
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Surface credentials and specialty information more clearly
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Reviews helped users evaluate options
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Give patient feedback greater visibility
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Users wanted a clear next step
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Integrate appointment booking into the experience
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Business visibility also mattered
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Accommodate featured providers without disrupting search usability
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-center justify-center case-study-section relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-6 md:gap-[2rem] items-start relative shrink-0 w-full">
            <h2 id="designing-around-the-healthcare-decision" data-case-section="" tabIndex={-1} className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Designing Around the Healthcare Decision
            </h2>
            <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[1rem] w-full">
              I used low-fidelity prototypes to explore how a patient would move from comparing providers to booking. That let me question the sequence before refining the screens.
            </p>
            <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-start p-[2rem] relative rounded-detail shrink-0 w-full flex-wrap">
              <div className="bg-[#ffd1a3] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                  🧩
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.125rem] items-start min-w-px relative">
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[1rem] w-full">
                  The experience needed to support a progression:
                </p>
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                  Search → narrow → compare → trust → book
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[#444] text-[1rem] w-full whitespace-pre-wrap">
              <p className="leading-[normal] mb-0">I organized the experience around the questions a patient brings to choosing care, so the directory structure would support the decision they were trying to make.</p>
              <p className="leading-[normal] mb-0">​</p>
              <p className="leading-[normal]">Narrowing the search was only one part of the task. A provider profile needed to help someone judge the option, and the availability information needed to make the next step possible.</p>
            </div>
          </div>
          <CaseStudyLoopVideo
            src="./assets/video/webmd-care-figma.mp4"
            poster="./assets/optimized/slots/14963.webp"
            label="WebMD Care design workflow walkthrough"
          />
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-start case-study-section relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[1rem] items-start justify-center leading-[normal] relative shrink-0 w-full">
            <h2 className="font-['Hanken_Grotesk:SemiBold'] font-semibold relative shrink-0 text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] text-black w-full">
              Turning Research Into Direction
            </h2>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal relative shrink-0 text-[#444] text-[1rem] w-full">
              The experience was influenced by four major decisions.
            </p>
          </div>
          <div className="[word-break:break-word] content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              01
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Make filters useful without making them overwhelming
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[62.5rem] relative shrink-0 text-[1rem] text-black w-full">
                I grouped filters around criteria that would help someone rule out an unsuitable provider early.
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              02
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Put trust-building information closer to the decision
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[62.5rem] relative shrink-0 text-[1rem] text-black w-full">
                A provider profile needed enough context for a patient to judge the option. I considered the profile as part of that comparison rather than as a page of credentials on its own.
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              03
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Keep booking inside the journey
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[62.5rem] relative shrink-0 text-[1rem] text-black w-full">
                I kept scheduling connected to the provider someone had chosen, so booking did not feel like beginning a separate task.
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              04
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Balance user and business needs
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[62.5rem] relative shrink-0 text-[1rem] text-black w-full">
                Featured placement needed to support the business without making the results harder to trust. I considered how it would be understood alongside the other providers.
              </p>
            </div>
          </div>
          <img loading="lazy" decoding="async" alt="" src="./assets/optimized/slots/14988.webp" className="h-[46.5625rem] shrink-0 w-full object-cover block rounded-detail" />
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex section-gap items-center case-study-section relative shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-6 md:gap-[2rem] items-start min-w-px relative">
            <h2 className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Reflection
            </h2>
            <div className="font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[1rem] text-black w-full whitespace-pre-wrap">
              <p className="leading-[normal] mb-0">{"The work changed how I thought about provider search. Finding a name is only a starting point; someone still needs a reason to trust the choice they are making."}</p>
              <p className="leading-[normal] mb-0">​</p>
              <p className="leading-[normal]">I carried that question through the design into scheduling. The case reinforced why a healthcare journey needs to remain understandable at the point where information becomes a decision to act.</p>
            </div>
          </div>
          <img loading="lazy" decoding="async" alt="" src="./assets/optimized/slots/14993.webp" className="h-[25rem] shrink-0 w-full max-w-[37.5rem] object-cover block rounded-detail" />
        </div>
        <CaseDomainTransfer content={domainTransfer} />
      </div>
      <SiteFooter withCopyright={false} />
      <SiteCopyright />
    </div>
  );
}
