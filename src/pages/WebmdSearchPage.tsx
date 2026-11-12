import SearchFeatureTabs from '../components/SearchFeatureTabs'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import { SiteCopyright } from '../components/SiteFooter'
import { CaseHeroVideo } from '../components/AutoplayVideo'

const assetPathPrefix = "./assets";
const imgIconMedium = `${assetPathPrefix}/08e51.svg`;
const imgIconLinkden = `${assetPathPrefix}/7f7c5.svg`;
const imgHeroSection = `${assetPathPrefix}/8459f.png`;
const imgImageWebMdSearchFinalExperience = `${assetPathPrefix}/de68d.png`;
const imgImageEarlyFlowMappingAnnotatingEveryDecisionPointWhereUsersDroppedOff = `${assetPathPrefix}/b5588.png`;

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

export default function WebMdSearch() {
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
                  WebMD Search Experience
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
              </div>
            </div>
          </div>
          <CaseHeroVideo src="./assets/video/webmd-search.mp4" poster="./assets/hero/search.png" title="WebMD Search" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start px-6 py-8 md:p-10 lg:px-[40px] lg:py-[80px] relative shrink-0 w-full">
        <div className="border-[#c4c4c4] border-b border-solid border-t content-stretch grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 lg:flex items-center relative shrink-0 w-full">
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] border-[#c4c4c4] max-lg:border-b lg:border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-full items-start min-w-px px-6 md:px-[32px] py-8 md:py-10 lg:py-[60px] relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">{`Product `}</p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                WebMD Search
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] border-[#c4c4c4] max-lg:border-b lg:border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px px-6 md:px-[32px] py-8 md:py-10 lg:py-[60px] relative text-black">
            <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
              Skills
            </p>
            <div className="font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[16px] w-full">
              <p className="leading-[normal] mb-0">Product design</p>
              <p className="leading-[normal] mb-0">Stakeholder management</p>
              <p className="leading-[normal] mb-0">Interactive prototyping</p>
              <p className="leading-[normal]">{`User research & testing`}</p>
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
              <a className="[text-underline-position:from-font] block cursor-pointer decoration-from-font decoration-solid font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] underline w-full" href="https://www.webmd.com/" target="_blank">
                webmd.com
              </a>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-6 md:gap-[60px] items-start py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">{`What does WebMD Search do? `}</p>
          <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-full">{`With WebMD Search, individuals can find information on a wide range of subjects, including symptoms, conditions, medications, treatments, and other health-related topics. For most users, search isn't really for browsing; it's for getting answers to questions they already have, so relevance, clarity, and trust matter most.`}</p>
          <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-start p-[32px] relative rounded-[8px] shrink-0 w-full flex-wrap">
            <div className="bg-[#ffecbd] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                🔎
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                Search
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                People can enter a health topic and then view related information on WebMD.
              </p>
            </div>
          </div>
          <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-start p-[32px] relative rounded-[8px] shrink-0 w-full flex-wrap">
            <div className="bg-[#ffecbd] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                🏔️
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                Discovery
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                The results will take users further into the various conditions, medications, articles, slideshows, and other supporting material.
              </p>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-6 md:gap-[60px] items-center justify-center py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-6 md:gap-[32px] items-start relative shrink-0 w-full">
            <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">{`The Challenge `}</p>
            <div className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[#444] text-[16px] w-full whitespace-pre-wrap">
              <p className="leading-[normal] mb-0">People often came to WebMD via external search engines rather than using the WebMD Search feature to begin with.</p>
              <p className="leading-[normal] mb-0">​</p>
              <p className="leading-[normal]">After getting in, research indicated that it was possible to make the results easier to scan, clarify the different types of content, improve relevance, and assist people in deciding where to go next.</p>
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
                  What could we do to help people locate relevant health information more quickly at the same time as making WebMD Search simpler to understand and use?
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[8px] shrink-0 w-full">
            <div className="content-stretch flex h-[647.852px] items-start p-[10px] relative shrink-0 w-full">
              <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImageWebMdSearchFinalExperience} />
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-6 md:gap-[60px] items-start justify-center py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
            <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Research and Early Thinking
            </p>
            <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[16px] w-full">
              My first step was to examine how people carried out searches, not just what they searched for. I carried out unmoderated usability testing involving 15 participants using both desktop and mobile devices. While searching for symptoms, conditions, medications, and treatments, the participants also provided feedback on the relevance, navigation, comprehension, and their overall search experience. The aim was to find out the decisions that people made as they went through the results.
            </p>
            <div className="bg-[#fefefe] border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-start p-[32px] relative rounded-[8px] shrink-0 w-full flex-wrap">
              <div className="bg-[#ffeaea] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                  🔎
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative text-black">
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                  Scanning was difficult
                </p>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">{`The results didn't always offer enough visual structure for users to quickly understand what was available.`}</p>
              </div>
            </div>
            <div className="bg-[#fefefe] border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-start p-[32px] relative rounded-[8px] shrink-0 w-full flex-wrap">
              <div className="bg-[#ffeaea] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                  📖
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative text-black">
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                  Content types blurred together
                </p>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                  Users needed clearer indications in order to understand the difference between the various types of results they were seeing.
                </p>
              </div>
            </div>
            <div className="bg-[#fefefe] border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-start p-[32px] relative rounded-[8px] shrink-0 w-full flex-wrap">
              <div className="bg-[#ffeaea] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                  📚
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative text-black">
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                  Large amounts of content created friction
                </p>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                  Although the experience contained useful information, finding the right piece of it might require too much effort.
                </p>
              </div>
            </div>
          </div>
          <img loading="lazy" decoding="async" alt="" src="./assets/slots/10076.png" className="shrink-0 w-full h-auto block rounded-[8px]" />
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-6 md:gap-[60px] items-start justify-center py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-6 md:gap-[32px] items-start leading-[normal] relative shrink-0 w-full">
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Turning Research Into Direction
            </p>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal relative shrink-0 text-[#444] text-[16px] w-full">{`The issue wasn't that there wasn't enough content; it was that the right content wasn't standing out. WebMD already contained a great deal of useful health information,, and the opportunity was to give it a stronger structure. It therefore involved prioritizing hierarchy, relevance, filtering, consistency, and the difference between editorial information and advertising.`}</p>
          </div>
          <div className="case-study-image-pair content-stretch flex gap-6 md:gap-[60px] items-start relative shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
            <div className="border border-[#c4c4c4] border-solid content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative rounded-[8px]">
              <div className="content-stretch flex flex-col items-center justify-center max-h-[450px] overflow-clip relative shrink-0 w-full">
                <div className="h-[332.625px] relative shrink-0 w-full">
                  <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImageEarlyFlowMappingAnnotatingEveryDecisionPointWhereUsersDroppedOff} />
                </div>
              </div>
              <div className="bg-[#f3f5fd] content-stretch flex flex-col h-[72px] items-start justify-center px-[20px] py-[16px] relative shrink-0 w-full">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-full">
                  WebMD Search User Journey Map
                </p>
              </div>
            </div>
            <img loading="lazy" decoding="async" alt="" src="./assets/slots/10083.png" className="flex-[1_0_0] h-[406.625px] min-w-px object-cover block rounded-[8px]" />
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-6 md:gap-[32px] items-start relative shrink-0 w-full">
            <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[#0a0a0a] text-[18px] w-full">
              What I heard
            </p>
            <div className="border border-[#ebebeb] border-solid content-stretch flex flex-col items-start leading-[normal] overflow-clip relative rounded-[8px] shrink-0 text-[16px] text-black w-full">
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
                  Results were difficult to scan
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Create stronger hierarchy
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Users wanted better organization
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Introduce content-type filters
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Important sections were overlooked
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Surface high-value content more clearly
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Some areas felt overwhelming
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Simplify presentation
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Ads and content needed clearer separation
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Strengthen visual distinction
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-6 md:gap-[60px] items-center justify-center py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[14px] items-start relative shrink-0 text-black w-full">
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Designing a Clearer Search Experience
            </p>
            <p className="font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">
              Aiming to get users to understand what they are seeing before asking them to investigate further, I looked into ways of improving discovery without introducing unnecessary complexity.
            </p>
          </div>
          <SearchFeatureTabs />
        </div>
        <div className="[word-break:break-word] border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-6 md:gap-[60px] items-start py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[16px] items-start justify-center leading-[normal] relative shrink-0 w-full">
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold relative shrink-0 text-[26px] md:text-[32px] lg:text-[36px] text-black w-full">
              Key Design Decisions
            </p>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal relative shrink-0 text-[#444] text-[16px] w-full">
              The ultimate experience was influenced by four major decisions.
            </p>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#444] text-[12px] tracking-[1.6px] uppercase w-[40px]">
              01
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[#0a0a0a] text-[18px] w-full">
                Surface useful information sooner
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-full">{`Users shouldn't have to go through the whole set of results in order to find high-value content.`}</p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#444] text-[12px] tracking-[1.6px] uppercase w-[40px]">
              02
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[#0a0a0a] text-[18px] w-full">
                Let users narrow the experience
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-full">
                Filters enable users to go from a general query to the kind of information they really need.
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#444] text-[12px] tracking-[1.6px] uppercase w-[40px]">
              03
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[#0a0a0a] text-[18px] w-full">
                Create consistency across results
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-full">
                The use of conventional typography, a clear hierarchy, and standard content arrangements makes it easier to scan.
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#444] text-[12px] tracking-[1.6px] uppercase w-[40px]">
              04
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[#0a0a0a] text-[18px] w-full">
                Design for searches that fail too
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-full">
                Misspelled words and blank result states belong to the search experience rather than being exceptions within it.
              </p>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col items-start justify-center pt-[80px] relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-6 md:gap-[32px] items-start relative shrink-0 w-full">
            <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Reflection
            </p>
            <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-start p-[32px] relative rounded-[8px] shrink-0 w-full flex-wrap">
              <div className="bg-[#ffeaea] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                  👩🏻‍💻
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative text-black">
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                  Search design is in fact decision design.
                </p>
                <div className="font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[16px] w-full whitespace-pre-wrap">
                  <p className="leading-[normal] mb-0">The project has shown that enhancing search is not merely a matter of the search box or the algorithm behind it. Each result requires the user to decide whether it is relevant, whether they can trust it, whether it is the information they were looking for, and where they should go from there. Research allowed us to spot the points at which those decisions became unnecessarily difficult and then led to a more structured method of carrying out content discovery.</p>
                  <p className="leading-[normal] mb-0">​</p>
                  <p className="leading-[normal]">It likewise highlighted the importance of working closely with Product, Engineering, and Editorial, since the experience is just as much a matter of content strategy as it is of on interface design.</p>
                </div>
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
