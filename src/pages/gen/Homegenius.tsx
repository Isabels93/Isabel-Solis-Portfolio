import CaseHeroFrame from '../../components/CaseHeroFrame'
import SiteNav from '../../components/SiteNav'
import SiteFooter from '../../components/SiteFooter'
import { SiteCopyright } from '../../components/SiteFooter'
import { CaseHeroVideo } from '../../components/AutoplayVideo'

const assetPathPrefix = "./assets";
const imgIconMedium = `${assetPathPrefix}/08e51.svg`;
const imgIconLinkden = `${assetPathPrefix}/7f7c5.svg`;
const imgHeroSection = `${assetPathPrefix}/8459f.png`;
const imgImageWebMdSearchFinalExperience = `${assetPathPrefix}/bcc36.png`;
const imgImages = `${assetPathPrefix}/f8b33.png`;
const imgImages1 = `${assetPathPrefix}/fafd2.png`;
const imgImages2 = `${assetPathPrefix}/69c7b.png`;
const imgImages3 = `${assetPathPrefix}/77c39.png`;
const imgImageWebMdSearchFinalExperience1 = `${assetPathPrefix}/e2cef.png`;
const imgBudgetStep = `${assetPathPrefix}/6ca99.png`;
const imgAutofillStep = `${assetPathPrefix}/02f62.png`;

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

export default function Homegenius() {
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
                Homegenius
              </p>
            </div>
            <div className="hero-card hero-card--padded bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col gap-[1.5rem] items-start justify-center overflow-clip relative rounded-panel shadow-[0rem_0.0625rem_0.1875rem_0rem_rgba(0,0,0,0.1),0rem_0.0625rem_0.125rem_-0.0625rem_rgba(0,0,0,0.1)] shrink-0 w-full">
              <div className="content-stretch flex flex-col gap-[1.5rem] items-start relative shrink-0 w-full">
                <h1 className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[2.625rem] relative shrink-0 text-[#2a2a28] text-[2rem] w-full">
                  Homegenius Wizard
                </h1>
              </div>
              <div className="content-stretch flex gap-[1rem] items-start relative shrink-0 flex-wrap">
                <div className="border border-[#757575] border-solid content-stretch flex flex-col items-start px-[0.625rem] py-[0.25rem] relative rounded-detail shrink-0">
                  <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[0.75rem] text-black tracking-[0.1rem] uppercase whitespace-nowrap">
                    Real Estate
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
          <CaseHeroVideo src="./assets/video/homegenius.mp4" poster="./assets/hero/homegenius.png" title="Homegenius Wizard" />
        </CaseHeroFrame>
      </div>
      <div className="content-stretch flex flex-col items-start section-shell relative shrink-0 w-full">
        <div className="border-[#c4c4c4] border-b border-solid border-t content-stretch grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 lg:flex items-center relative shrink-0 w-full">
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] border-[#c4c4c4] max-lg:border-b lg:border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] h-full items-start min-w-px px-6 md:px-[2rem] py-8 md:py-10 lg:py-[3.75rem] relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">{`Product `}</p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                Homegenius Wizard
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] border-[#c4c4c4] max-lg:border-b lg:border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px px-6 md:px-[2rem] py-8 md:py-10 lg:py-[3.75rem] relative text-black">
            <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
              Skills
            </p>
            <div className="font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[1rem] w-full">
              <p className="leading-[normal] mb-0">Product Design</p>
              <p className="leading-[normal] mb-0">Competitive Analysis</p>
              <p className="leading-[normal] mb-0">UX Research</p>
              <p className="leading-[normal] mb-0">Interaction Design</p>
              <p className="leading-[normal]">Prototyping</p>
            </div>
          </div>
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1rem] h-full items-start min-w-px px-6 md:px-[2rem] py-8 md:py-10 lg:py-[3.75rem] relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                My Role
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                Senior Product Designer
              </p>
            </div>
          </div>
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] border-[#c4c4c4] lg:border-l border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] h-full items-start min-w-px px-6 md:px-[2rem] py-8 md:py-10 lg:py-[3.75rem] relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                Source
              </p>
              <a className="[text-underline-position:from-font] block cursor-pointer decoration-from-font decoration-solid font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] underline w-full" href="https://homegeniusrealestate.com/" target="_blank">
                homegeniusrealestate.com
              </a>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col section-gap items-start case-study-section relative shrink-0 w-full">
          <h2 className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
            What is Homegenius Wizard?
          </h2>
          <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
            The Homegenius Wizard assists home buyers in working out what they want before pairing them with a local real estate agent. Buyers will be able to give information such as their location, price range, and property preferences without having to start with a complicated search interface, thanks to a series of guided questions.
          </p>
          <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-start p-[2rem] relative rounded-detail shrink-0 w-full flex-wrap">
            <div className="bg-[#ffecbd] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                🏠
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.125rem] items-start min-w-px relative text-black">
              <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                Understanding the search
              </h3>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                The process of buying a house usually starts with some general preferences which then become more specific as time goes on. The wizard provides users with a structured method of expressing those needs.
              </p>
            </div>
          </div>
          <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-start p-[2rem] relative rounded-detail shrink-0 w-full flex-wrap">
            <div className="bg-[#ffecbd] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                🤝
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.125rem] items-start min-w-px relative text-black">
              <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                Connecting to expertise
              </h3>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">{`The experience isn't intended to take the place of an agent; instead, it enables buyers to contact an agent having already established some useful context, which in turn makes the following conversation more relevant.`}</p>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-center justify-center case-study-section relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-6 md:gap-[2rem] items-start relative shrink-0 w-full">
            <h2 className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">{`The Challenge `}</h2>
            <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[1rem] w-full">
              Home searches can become complicated very quickly. When people are looking for a property in a new market they have to consider location, their budget, the type of property, the facilities on offer, and a number of other minor preferences. At the same time, requesting an excessive amount of information too early can cause a guided experience to come across as a form. The difficulty consisted in achieving a balance between gathering useful information and at the same time keeping the process going.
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
                  What could we do to help buyers express what they want without making the start of their home search a lengthy and complicated one?
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-detail shrink-0 w-full">
            <div className="content-stretch flex h-[40.49075rem] items-start p-[0.625rem] relative shrink-0 w-full">
              <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImageWebMdSearchFinalExperience} />
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-center justify-center case-study-section relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[0.875rem] items-start relative shrink-0 w-full">
            <h2 id="research-and-early-thinking" data-case-section="" tabIndex={-1} className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Research and Early Thinking
            </h2>
            <p className="font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] text-black w-full">
              To get an understanding of what users already expected from digital home-search products, I examined buyer behaviour and the wider real estate landscape. Secondary research showed just how digital the process of buying a home had become, since buyers would spend weeks researching properties on the internet before making a decision, which made the initial search experience a key part of the relationship. To get an idea of typical patterns and possibilities, I looked at a number of existing products.
            </p>
          </div>
          <div className="content-stretch flex section-gap items-start relative shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-6 md:gap-[2rem] items-start min-w-px relative">
              <div className="bg-[#f9f9f9] content-stretch flex gap-[1.5rem] items-center justify-center p-[1.5rem] relative shrink-0 w-full flex-wrap">
                <div className="relative rounded-panel shrink-0 size-[6.25rem]">
                  <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-panel size-full" src={imgImages} />
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-center justify-center min-w-px relative text-black">
                  <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                    Redfin
                  </h3>
                  <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                    The use of map-based search and frequently updated listings meant that location became a key aspect of the experience.
                  </p>
                </div>
              </div>
              <div className="bg-[#f9f9f9] content-stretch flex gap-[1.5rem] items-center justify-center p-[1.5rem] relative shrink-0 w-full flex-wrap">
                <div className="relative rounded-panel shrink-0 size-[6.25rem]">
                  <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-panel size-full" src={imgImages1} />
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-center justify-center min-w-px relative text-black">
                  <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                    Realtor.com
                  </h3>
                  <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                    Buyers who wished to gradually narrow down their search were given detailed filters and market information.
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-6 md:gap-[2rem] items-start min-w-px relative">
              <div className="bg-[#f9f9f9] content-stretch flex gap-[1.5rem] items-center justify-center p-[1.5rem] relative shrink-0 w-full flex-wrap">
                <div className="relative rounded-panel shrink-0 size-[6.25rem]">
                  <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-panel size-full" src={imgImages2} />
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative text-black">
                  <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                    Homes.com
                  </h3>
                  <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                    The fact that it stressed linking buyers with local professionals was in close agreement with the service-oriented opportunity available to Homegenius.
                  </p>
                </div>
              </div>
              <div className="bg-[#f9f9f9] content-stretch flex gap-[1.5rem] items-center justify-center p-[1.5rem] relative shrink-0 w-full flex-wrap">
                <div className="relative rounded-panel shrink-0 size-[6.25rem]">
                  <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-panel size-full" src={imgImages3} />
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative text-black">
                  <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                    Zillow
                  </h3>
                  <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                    The wide range of property data together with well-known search habits led to many of the expectations that buyers had already formed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-start justify-center case-study-section relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-6 md:gap-[2rem] items-start leading-[normal] relative shrink-0 w-full">
            <h2 className="font-['Hanken_Grotesk:SemiBold'] font-semibold relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Turning Research Into Direction
            </h2>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal relative shrink-0 text-[#444] text-[1rem] w-full">{`You couldn't match a guided experience just by copying another property search engine. The better option was to simplify the way to personalization.`}</p>
          </div>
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
                  Buyers already understand common property-search patterns
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Use familiar interactions rather than reinventing them
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Location is central to the decision
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Make location selection more visual and intuitive
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Re-entering known information creates friction
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Use saved information and smart defaults when possible
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Buyers progressively narrow their criteria
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Break decisions into manageable steps
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  The agent relationship still matters
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Use the wizard to create a stronger handoff to a local expert
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative rounded-panel shrink-0 w-full">
            <img loading="lazy" decoding="async" alt="" src="./assets/slots/10398.png" className="h-[25rem] shrink-0 w-full object-cover block rounded-detail" />
          </div>
          <div className="content-stretch flex flex-col items-start relative rounded-panel shrink-0 w-full">
            <img loading="lazy" decoding="async" alt="" src="./assets/slots/10400.png" className="h-[25rem] shrink-0 w-full object-cover block rounded-detail" />
          </div>
          <div className="content-stretch flex flex-col items-start relative rounded-panel shrink-0 w-full">
            <img loading="lazy" decoding="async" alt="" src="./assets/slots/10402.png" className="h-[37.5rem] shrink-0 w-full object-cover block rounded-detail" />
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-start justify-center case-study-section relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-6 md:gap-[2rem] items-start relative shrink-0 w-full">
            <h2 id="designing-a-more-guided-search" data-case-section="" tabIndex={-1} className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Designing a More Guided Search
            </h2>
            <div className="font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[#444] text-[1rem] w-full whitespace-pre-wrap">
              <p className="leading-[normal] mb-0">{`The experience was centered on making one decision at a time. Rather than showing the buyer all the filters at once, the wizard gradually gathered the buyer's preferences while keeping a clear sense of progress.`}</p>
              <p className="leading-[normal] mb-0">​</p>
              <p className="leading-[normal]">For returning users, existing information could be pre-filled to avoid unnecessary work, and location-aware interactions, along with map features, made it easier to communicate geographic preferences than relying solely on text fields.</p>
            </div>
          </div>
          <div className="case-study-image-pair content-stretch flex section-gap items-start relative shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
            <figure className="case-study-image-card">
              <div className="case-study-image-card__media">
                <img loading="lazy" decoding="async" alt="Homegenius budget step showing an approximate price range" src={imgBudgetStep} />
              </div>
              <figcaption>Budget Step Homegenius</figcaption>
            </figure>
            <figure className="case-study-image-card">
              <div className="case-study-image-card__media">
                <img loading="lazy" decoding="async" alt="Homegenius contact information step with autofill annotations" src={imgAutofillStep} />
              </div>
              <figcaption>Early flow mapping — annotating every decision point where users dropped off.</figcaption>
            </figure>
          </div>
        </div>
        <div className="[word-break:break-word] border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-start case-study-section relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[1rem] items-start justify-center leading-[normal] relative shrink-0 w-full">
            <h2 className="font-['Hanken_Grotesk:SemiBold'] font-semibold relative shrink-0 text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] text-black w-full">
              Turning Research Into Direction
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
              <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Ask one meaningful question at a time
              </h3>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[62.5rem] relative shrink-0 text-[1rem] text-black w-full">
                Dividing the experience down into a series of focused decisions helped to reduce the amount of cognitive load involved in setting up a complete property search at one time.
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              02
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">{`Don't ask users for information we already know`}</h3>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[62.5rem] relative shrink-0 text-[1rem] text-black w-full">
                For users who have been authenticated, the information could be filled in ahead of time and intelligent default settings could lessen the amount of repetitive data entry.
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              03
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Make location visual
              </h3>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[62.5rem] relative shrink-0 text-[1rem] text-black w-full">{`It isn't always easy to express your preferences regarding a neighbourhood and location just by using text, so users were given another option in the form of map-based concepts to indicate where they wanted to search.`}</p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              04
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Treat agent connection as part of the experience
              </h3>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[62.5rem] relative shrink-0 text-[1rem] text-black w-full">{`Getting matched with an agent wasn't just the final call to action; the information gathered during the wizard process helped to make the shift from searching online to receiving human assistance more meaningful.`}</p>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex section-gap items-center case-study-section relative shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-6 md:gap-[2rem] items-start leading-[normal] min-w-px relative">
            <h2 id="reflection" data-case-section="" tabIndex={-1} className="font-['Hanken_Grotesk:SemiBold'] font-semibold relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Reflection
            </h2>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal relative shrink-0 text-[1rem] text-black w-full">{`The project demonstrated that a common pattern—namely, a multi-step wizard, can still call for careful product thinking. The problem wasn't about adding more steps; it was about deciding which decisions should in fact have a step. The experience could seem more personal since redundant input is reduced, the user's familiar search habits are used, and a picture of what the buyer wanted is slowly formed.`}</p>
          </div>
          <div className="content-stretch flex flex-col h-[25rem] items-start overflow-clip relative rounded-detail shrink-0 w-full max-w-[37.5rem]">
            <div className="content-stretch flex h-[40.49075rem] items-start p-[0.625rem] relative shrink-0 w-full">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img loading="lazy" decoding="async" alt="" className="absolute h-[69.46%] left-[-0.08%] max-w-none top-[-0.09%] w-full" src={imgImageWebMdSearchFinalExperience1} />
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
