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
    <div className={className || `relative ${isLinkden ? "size-[12px]" : "h-[12px] w-[15.083px]"}`} id={isLinkden ? "node-1_98" : "node-1_96"}>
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
    <div className={className || "bg-white border border-[#ebebeb] border-solid content-stretch flex items-center justify-center p-[12px] relative rounded-[100px] size-[42px]"}>
      <Icons className="h-[12px] relative shrink-0 w-[15.083px]" icon="Medium" />
    </div>
  );
}

export default function TheWebMdCareSaaSPlatform() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center relative size-full">
      <div className="content-stretch flex flex-col gap-6 md:gap-[60px] items-center justify-center overflow-clip px-6 py-8 md:p-10 lg:px-[40px] lg:py-[80px] relative shrink-0 w-full">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-white inset-0" />
          <img loading="lazy" decoding="async" alt="" className="absolute max-w-none object-cover opacity-80 size-full" src={imgHeroSection} />
        </div>
        <SiteNav variant="hero" ollieMode="ask" />
        <div className="content-stretch flex gap-6 md:gap-[60px] items-center justify-center relative shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[14px] items-start min-w-px relative">
            <div className="bg-white border border-[#c4c4c4] border-solid content-stretch flex gap-[8px] items-center px-[12px] py-[6px] relative rounded-[8px] shrink-0">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black whitespace-nowrap">
                WebMD
              </p>
            </div>
            <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col gap-[24px] items-start justify-center overflow-clip px-6 py-8 md:p-8 lg:p-[40px] relative rounded-[18px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] shrink-0 w-full">
              <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[42px] relative shrink-0 text-[#2a2a28] text-[32px] w-full">
                  WebMD Care
                </p>
              </div>
              <div className="content-stretch flex gap-[16px] items-start relative shrink-0 flex-wrap">
                <div className="border border-[#757575] border-solid content-stretch flex flex-col items-start px-[10px] py-[4px] relative rounded-[16777200px] shrink-0">
                  <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-black tracking-[1.6px] uppercase whitespace-nowrap">
                    Health
                  </p>
                </div>
                <div className="border border-[#757575] border-solid content-stretch flex flex-col items-start px-[10px] py-[4px] relative rounded-[16777200px] shrink-0">
                  <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-black tracking-[1.6px] uppercase whitespace-nowrap">
                    B2C
                  </p>
                </div>
                <div className="border border-[#757575] border-solid content-stretch flex flex-col items-start px-[10px] py-[4px] relative rounded-[16777200px] shrink-0">
                  <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-black tracking-[1.6px] uppercase whitespace-nowrap">
                    B2B
                  </p>
                </div>
              </div>
            </div>
          </div>
          <CaseHeroVideo src="./assets/video/webmd-care.mp4" poster="./assets/hero/care.png" title="WebMD Care" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start px-6 py-8 md:p-10 lg:px-[40px] lg:py-[80px] relative shrink-0 w-full">
        <div className="border-[#c4c4c4] border-b border-solid border-t content-stretch grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 lg:flex items-center relative shrink-0 w-full">
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] border-[#c4c4c4] max-lg:border-b lg:border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-full items-start min-w-px px-6 md:px-[32px] py-8 md:py-10 lg:py-[60px] relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">{`Product `}</p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                WebMD’s Care App
              </p>
            </div>
          </div>
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] border-[#c4c4c4] max-lg:border-b lg:border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-full items-start min-w-px px-6 md:px-[32px] py-8 md:py-10 lg:py-[60px] relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                Skills
              </p>
              <div className="font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[16px] w-full">
                <p className="leading-[normal] mb-0">Product Design</p>
                <p className="leading-[normal] mb-0">{`UX Research & Testing`}</p>
                <p className="leading-[normal] mb-0">Interaction Design</p>
                <p className="leading-[normal] mb-0">Prototyping</p>
                <p className="leading-[normal]">{`Native iOS & Android`}</p>
              </div>
            </div>
          </div>
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-full items-start min-w-px px-6 md:px-[32px] py-8 md:py-10 lg:py-[60px] relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                My Role
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                Lead Product Designer
              </p>
            </div>
          </div>
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] border-[#c4c4c4] lg:border-l border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-full items-start min-w-px px-6 md:px-[32px] py-8 md:py-10 lg:py-[60px] relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                Source
              </p>
              <a className="[text-underline-position:from-font] block cursor-pointer decoration-from-font decoration-solid font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] underline w-full" href="https://apps.apple.com/us/app/webmd-symptom-checker/id295076329" target="_blank">
                apps.apple.com
              </a>
              <a className="[text-underline-position:from-font] block cursor-pointer decoration-from-font decoration-solid font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] underline w-full" href="https://play.google.com/store/apps/details?id=com.webmd.android&hl=en_US" target="_blank">
                play.google.com
              </a>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-6 md:gap-[60px] items-start py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
            What is WebMD Care?
          </p>
          <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-full">
            WebMD Care assists individuals in finding healthcare providers according to their needs, location, specialty, and other factors which affect care choices. It combines information about the provider, customer reviews, filtering options, and the availability of appointments so that users are able to go from searching to scheduling without having to gather the information from a number of different sources.
          </p>
          <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-start p-[32px] relative rounded-[8px] shrink-0 w-full flex-wrap">
            <div className="bg-[#ffecbd] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                👩🏽‍⚕️
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                Finding the right provider
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                Users have the option of narrowing down their search according to specialty and location when they are comparing information about providers.
              </p>
            </div>
          </div>
          <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-start p-[32px] relative rounded-[8px] shrink-0 w-full flex-wrap">
            <div className="bg-[#ffecbd] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                🎬
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                Moving from research to action
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                When users have found a provider who meets their requirements, the experience then makes it easier to schedule an appointment.
              </p>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-6 md:gap-[60px] items-center justify-center py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-6 md:gap-[32px] items-start relative shrink-0 w-full">
            <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">{`The Challenge `}</p>
            <div className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[#444] text-[16px] w-full whitespace-pre-wrap">
              <p className="leading-[normal] mb-0">Getting a healthcare provider is not just a matter of looking for a name or a specialty. People would like to know whether the provider will accept their insurance, what other patients have experienced, if appointments are available, and whether they feel at ease in trusting that provider with their care.</p>
              <p className="leading-[normal] mb-0">​</p>
              <p className="leading-[normal]">The information available there was such that some of it was hard to compare. Search interfaces tended to be overwhelming, provider profiles did not include the necessary context, and the scattered information added extra work for users who were already attempting to make a healthcare decision.</p>
            </div>
            <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-start p-[32px] relative rounded-[8px] shrink-0 w-full flex-wrap">
              <div className="bg-[#ffd1a3] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                  ❓
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative">
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[16px] w-full">
                  Question
                </p>
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                  What could we do to make the process of finding and selecting a healthcare provider more transparent, manageable, and trustworthy?
                </p>
              </div>
            </div>
          </div>
          <img loading="lazy" decoding="async" alt="" src="./assets/slots/14934.png" className="shrink-0 w-full h-auto block rounded-[8px]" />
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-6 md:gap-[60px] items-center justify-center py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[14px] items-start relative shrink-0 text-black w-full">
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Research and Early Thinking
            </p>
            <div className="font-['Manrope:Regular'] font-normal leading-[0] relative shrink-0 text-[18px] w-full whitespace-pre-wrap">
              <p className="leading-[1.6] mb-0">I carried out moderated usability testing with 10 participants, their ages ranging from 19 to 60. While discussing how they assessed the results and what information affected their decisions, the participants looked for care based on the condition, specialty, and location.</p>
              <p className="leading-[1.6] mb-0">​</p>
              <p className="leading-[1.6]">The research showed that merely providing the relevant options was not sufficient; users also needed some context in order to feel confident about making their choice.</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-6 md:gap-[60px] items-start relative shrink-0 w-full">
            <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full max-md:flex-col max-md:items-stretch flex-wrap">
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px p-[24px] relative rounded-[12px]">
                <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-white w-[16px]">
                      🔎
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                      Search
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] text-black w-full">
                  The process by which patients search for healthcare providers was analyzed to identify opportunities for improving filtering, search relevance, and information hierarchy. Initial design concepts aimed to enable users to find providers who matched their healthcare needs with reduced effort.
                </p>
              </div>
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px p-[24px] relative rounded-[12px]">
                <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                      👤
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                      Profiles
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] text-black w-full">
                  The evaluation methods patients use to assess providers, including credentials, specialties, reviews, and availability, were examined. Early explorations prioritized organizing essential information to support informed decision-making and foster trust prior to appointment scheduling.
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[24px] items-center justify-center relative shrink-0 w-full max-md:flex-col max-md:items-stretch flex-wrap">
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px p-[24px] relative rounded-[12px]">
                <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-white w-[16px]">
                      🏔️
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                      Journey
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] text-black w-full">
                  The patient journey was mapped from initial provider discovery through appointment scheduling to identify friction points and disconnected interactions. Insights from this analysis informed the development of a more intuitive experience that supports patients throughout the decision-making process.
                </p>
              </div>
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px p-[24px] relative rounded-[12px]">
                <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                      📅
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                      Booking
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] text-black w-full">
                  Opportunities to reduce complexity within the appointment booking experience were investigated. Initial design concepts addressed clearer availability, simplified interactions, and more transparent scheduling steps to enable patients to book appointments with greater confidence.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-6 md:gap-[60px] items-start justify-center py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-6 md:gap-[32px] items-start leading-[normal] relative shrink-0 w-full">
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Turning Research Into Direction
            </p>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal relative shrink-0 text-[#444] text-[16px] w-full">
              The focus of the research changed from just improving the search results to helping with the broader process of making decisions about care.
            </p>
          </div>
          <img loading="lazy" decoding="async" alt="" src="./assets/slots/14948.png" className="shrink-0 w-full h-auto block rounded-[8px]" />
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
            <div className="[word-break:break-word] border border-[#ebebeb] border-solid content-stretch flex flex-col items-start leading-[normal] overflow-clip relative rounded-[8px] shrink-0 text-[16px] text-black w-full">
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Bold'] font-bold gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Insights
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Opportunity
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start px-[20px] py-[14px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Large result sets felt overwhelming
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Organize filters into useful categories
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Provider information influenced trust
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Surface credentials and specialty information more clearly
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Reviews helped users evaluate options
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Give patient feedback greater visibility
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Users wanted a clear next step
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Integrate appointment booking into the experience
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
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
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-6 md:gap-[60px] items-center justify-center py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-6 md:gap-[32px] items-start relative shrink-0 w-full">
            <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Designing Around the Healthcare Decision
            </p>
            <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[16px] w-full">
              Since most users of the WebMD app accessed it on Apple devices, I focused first on creating the interface for iPhone and iPad before making any adjustments for Android. To investigate the hierarchy of the drug pages I first used low-fidelity prototypes before proceeding with deeper visual design.
            </p>
            <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-start p-[32px] relative rounded-[8px] shrink-0 w-full flex-wrap">
              <div className="bg-[#ffd1a3] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                  🧩
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative">
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[16px] w-full">
                  The experience needed to support a progression:
                </p>
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                  Search → narrow → compare → trust → book
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[#444] text-[16px] w-full whitespace-pre-wrap">
              <p className="leading-[normal] mb-0">Instead of approaching provider discovery in the way of a directory, I based the process on the questions that users naturally asked when assessing care.</p>
              <p className="leading-[normal] mb-0">​</p>
              <p className="leading-[normal]">The use of filters decreased the search space, the provider profiles gave more meaningful context, the reviews introduced an extra level of transparency, and the information on appointment availability helped transform research into action.</p>
            </div>
          </div>
          <CaseStudyLoopVideo
            src="./assets/video/webmd-care-figma.mp4"
            poster="./assets/slots/14963.png"
            label="WebMD Care design workflow walkthrough"
          />
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-6 md:gap-[60px] items-start py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start justify-center leading-[normal] relative shrink-0 w-full">
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold relative shrink-0 text-[26px] md:text-[32px] lg:text-[36px] text-black w-full">
              Turning Research Into Direction
            </p>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal relative shrink-0 text-[#444] text-[16px] w-full">
              The experience was influenced by four major decisions.
            </p>
          </div>
          <div className="[word-break:break-word] content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#444] text-[12px] tracking-[1.6px] uppercase w-[40px]">
              01
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[#0a0a0a] text-[18px] w-full">
                Make filters useful without making them overwhelming
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[1000px] relative shrink-0 text-[16px] text-black w-full">
                Instead of showing the user all possible search options, we grouped the filters around the information that is most useful for narrowing down the results of the providers.
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#444] text-[12px] tracking-[1.6px] uppercase w-[40px]">
              02
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[#0a0a0a] text-[18px] w-full">
                Put trust-building information closer to the decision
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[1000px] relative shrink-0 text-[16px] text-black w-full">
                The credentials, specialties, and reviews were just as important as the other information in helping users decide if a provider was the right one for them.
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#444] text-[12px] tracking-[1.6px] uppercase w-[40px]">
              03
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[#0a0a0a] text-[18px] w-full">
                Keep booking inside the journey
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[1000px] relative shrink-0 text-[16px] text-black w-full">
                After users had chosen a provider, they should not then have to go through a separate process in order to book an appointment. In fact, the scheduling process became incorporated into the experience of discovering the provider.
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#444] text-[12px] tracking-[1.6px] uppercase w-[40px]">
              04
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[#0a0a0a] text-[18px] w-full">
                Balance user and business needs
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[1000px] relative shrink-0 text-[16px] text-black w-full">
                The placement of the featured provider helped achieve the business objectives, but it was still necessary for it to fit in a natural way within the experience and not make the search results seem less trustworthy.
              </p>
            </div>
          </div>
          <img loading="lazy" decoding="async" alt="" src="./assets/slots/14988.png" className="h-[745px] shrink-0 w-full object-cover block rounded-[8px]" />
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex gap-6 md:gap-[60px] items-center py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-6 md:gap-[32px] items-start min-w-px relative">
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Reflection
            </p>
            <div className="font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[16px] text-black w-full whitespace-pre-wrap">
              <p className="leading-[normal] mb-0">{`The project has shown that healthcare search is not merely an information-retrieval problem. People are not just asking 'Who is near me?' They are attempting to work out 'Who can I trust with my care?'`}</p>
              <p className="leading-[normal] mb-0">​</p>
              <p className="leading-[normal]">I created an experience which allowed people to find a suitable option and at the same time feel confident enough to take action by enhancing the search structure, the provider information, the reviews, and the scheduling process.</p>
            </div>
          </div>
          <img loading="lazy" decoding="async" alt="" src="./assets/slots/14993.png" className="h-[400px] shrink-0 w-full max-w-[600px] object-cover block rounded-[8px]" />
        </div>
      </div>
      <SiteFooter withCopyright={false} />
      <SiteCopyright />
    </div>
  );
}
