import CaseDomainTransfer from '../../components/CaseDomainTransfer'
import domainTransfer from '../../data/case-domain-transfer/sf-standard.json'
import CaseStudyHeading from '../../components/CaseStudyHeading'
import CaseHeroFrame from '../../components/CaseHeroFrame'
import SiteNav from '../../components/SiteNav'
import SiteFooter from '../../components/SiteFooter'
import { SiteCopyright } from '../../components/SiteFooter'
import { CaseHeroVideo, CaseStudyLoopVideo } from '../../components/AutoplayVideo'

const assetPathPrefix = "./assets";
const imgHeroSection = `${assetPathPrefix}/optimized/8459f.webp`;
const imgImages = `${assetPathPrefix}/268b2.png`;
const imgImageWebMdSearchFinalExperience = `${assetPathPrefix}/optimized/e60d2.webp`;
const imgImageWebMdSearchFinalExperience1 = `${assetPathPrefix}/b5441.png`;

export default function SfStandard() {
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
                SF Standard
              </p>
            </div>
            <div className="hero-card hero-card--padded bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col gap-[1.5rem] items-start justify-center overflow-clip relative rounded-panel shadow-[0rem_0.0625rem_0.1875rem_0rem_rgba(0,0,0,0.1),0rem_0.0625rem_0.125rem_-0.0625rem_rgba(0,0,0,0.1)] shrink-0 w-full">
              <div className="content-stretch flex flex-col gap-[1.5rem] items-start relative shrink-0 w-full">
                <CaseStudyHeading slug="sf-standard" />
              </div>
              <div className="content-stretch flex gap-[1rem] items-start relative shrink-0 flex-wrap">
                <div className="border border-[#757575] border-solid content-stretch flex flex-col items-start px-[0.625rem] py-[0.25rem] relative rounded-detail shrink-0">
                  <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[0.75rem] text-black tracking-[0.1rem] uppercase whitespace-nowrap">
                    Media Industry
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
          <CaseHeroVideo src="./assets/video/sf-standard.mp4" poster="./assets/optimized/hero/sf.webp" title="SF Standard" />
        </CaseHeroFrame>
      </div>
      <div className="content-stretch flex flex-col items-start section-shell relative shrink-0 w-full">
        <div className="border-[#c4c4c4] border-b border-solid border-t content-stretch grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 lg:flex items-center relative shrink-0 w-full">
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] border-[#c4c4c4] max-lg:border-b lg:border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] h-full items-start min-w-px px-6 md:px-[2rem] py-8 md:py-10 lg:py-[3.75rem] relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">{`Product `}</p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">{`SF Standard `}</p>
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
              <a className="[text-underline-position:from-font] block cursor-pointer decoration-from-font decoration-solid font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] underline w-full" href="https://sfstandard.com/" target="_blank">
                sfstandard.com
              </a>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col section-gap items-start case-study-section relative shrink-0 w-full">
          <h2 className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">The project</h2>
          <div className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[1rem] text-black w-full whitespace-pre-wrap">
            <p className="leading-[normal] mb-0">For The San Francisco Standard concept, I looked beyond the article page to the decisions around reading it. Research helped me examine what would bring someone into a story and what might make them continue afterward.</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal]">I used those moments to question the supporting interface. A recommendation, for example, should give someone a reason to keep reading without making them start their search again.</p>
          </div>
          <div className="case-study-project-cards">
            <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-start p-[2rem] relative rounded-detail shrink-0 w-full flex-wrap">
              <div className="bg-[#ffecbd] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                  📰
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.125rem] items-start min-w-px relative text-black">
                <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                  Local News
                </h3>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                  The publication offers local San Francisco reporting without requiring a paid subscription.
                </p>
              </div>
            </div>
            <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-start p-[2rem] relative rounded-detail shrink-0 w-full flex-wrap">
              <div className="bg-[#ffecbd] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                  🗞️
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.125rem] items-start min-w-px relative text-black">
                <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                  Article Experience
                </h3>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                  An article can include video alongside its written reporting. I considered how those formats could support the story without making the page harder to follow.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-center justify-center case-study-section relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-6 md:gap-[2rem] items-start relative shrink-0 w-full">
            <h2 className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">{`The Challenge `}</h2>
            <div className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[#444] text-[1rem] w-full whitespace-pre-wrap">
              <p className="leading-[normal] mb-0">The publication already had a clear local focus and free access to its reporting. I wanted to understand what happened after someone arrived. Research suggested that the experience around the story could make it harder to find a reason to stay.</p>
              <p className="leading-[normal] mb-0">​</p>
              <p className="leading-[normal]">Readers had difficulty finding a relevant story and then working through long blocks of text. The page also offered little guidance when they were ready to choose something else.</p>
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
                  How might we make local news easier to discover and consume and create an experience readers want to return to?
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-detail shrink-0 w-full">
            <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-detail size-full" src={imgImages} />
            <div className="content-stretch flex h-[40.49075rem] items-start p-[0.625rem] relative shrink-0 w-full">
              <div aria-hidden className="absolute inset-0 pointer-events-none">
                <div className="absolute bg-white inset-0" />
                <img loading="lazy" decoding="async" alt="" className="absolute max-w-none object-contain size-full" src={imgImageWebMdSearchFinalExperience} />
              </div>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-start justify-center case-study-section relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[1.5rem] items-start relative shrink-0 w-full">
            <h2 id="research-and-early-thinking" data-case-section="" tabIndex={-1} className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Research and Early Thinking
            </h2>
            <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[1rem] w-full">
              I began by asking how people decide to give a story their attention. Surveys helped me understand what they valued, while competitive analysis gave me other reading experiences to compare. An empathy map brought those observations together. I used that work to examine what encouraged someone to continue and what made them leave.
            </p>
            <div className="bg-[#fefefe] border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-start p-[2rem] relative rounded-detail shrink-0 w-full flex-wrap">
              <div className="bg-[#ffeaea] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                  🔎
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.125rem] items-start min-w-px relative text-black">
                <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                  Readers scan before they commit
                </h3>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                  A headline needs enough support from the hierarchy for someone to judge whether the story is worth opening.
                </p>
              </div>
            </div>
            <div className="bg-[#fefefe] border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-start p-[2rem] relative rounded-detail shrink-0 w-full flex-wrap">
              <div className="bg-[#ffeaea] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                  📖
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.125rem] items-start min-w-px relative text-black">
                <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                  Readability matters
                </h3>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                  A long article can seem more demanding when the page offers little help with scanning it.
                </p>
              </div>
            </div>
            <div className="bg-[#fefefe] border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-start p-[2rem] relative rounded-detail shrink-0 w-full flex-wrap">
              <div className="bg-[#ffeaea] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                  🤳
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.125rem] items-start min-w-px relative text-black">
                <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                  Relevance creates momentum
                </h3>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                  People reacted positively to the notion of personalized recommendations that would enable them to find another useful story without having to start again.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-start justify-center case-study-section relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-6 md:gap-[2rem] items-start relative shrink-0 w-full">
            <h2 className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Turning Research Into Direction
            </h2>
            <div className="font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[#444] text-[1rem] w-full">
              <p className="leading-[normal] mb-0">The research led me to consider the reader’s decisions around the article, not just the appearance of the page.</p>
              <p className="leading-[normal]">I followed what happens when someone first encounters a story through to the point where they are ready to read something else.</p>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-6 md:gap-[2rem] items-start relative shrink-0 w-full">
            <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
              What I heard
            </h3>
            <div className="border border-[#ebebeb] border-solid content-stretch flex flex-col items-start leading-[normal] overflow-clip relative rounded-detail shrink-0 text-[1rem] text-black w-full">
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
                  Readers responded positively to the idea of finding relevant content with less effort. That informed the navigation concepts.
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Many respondents visited only occasionally.
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  People were able to understand the stories through the use of images and videos.
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Long blocks of text made articles harder to read.
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  The topics that are popular are generally in line with reader interests.
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Readers wanted more control over readability and display.
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  No visual hierarchy
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  The image scrolling set by the user
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-start justify-center case-study-section relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-6 md:gap-[2rem] items-start relative shrink-0 w-full">
            <h2 className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Finding the Right Opportunities
            </h2>
            <div className="font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[#444] text-[1rem] w-full whitespace-pre-wrap">
              <p className="leading-[normal] mb-0">I applied the research to distinguish between useful ideas and those which merely sounded interesting. Not every engagement feature needed to be included; the survey showed readers valued multimedia more than polls or quizzes, and there was little interest in paid membership.</p>
              <p className="leading-[normal]">
                <br aria-hidden />
                I narrowed the direction around giving readers more control over the attention a story required. That gave the feature exploration a more specific purpose.
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
            <div className="[word-break:break-word] border border-[#ebebeb] border-solid content-stretch flex flex-col items-start leading-[normal] overflow-clip relative rounded-detail shrink-0 text-[1rem] text-black w-full">
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Bold'] font-bold gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Research signal
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Design opportunity
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start px-[1.25rem] py-[0.875rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Readers visit infrequently
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Make relevant stories easier to discover
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Long articles feel difficult to scan
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Improve hierarchy and reading controls
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Personalization is appealing
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Surface related and recommended stories
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Multimedia supports understanding
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Bring useful media closer to the article
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Interactive features received mixed interest
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Prioritize reading over novelty
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[3.75rem] items-start p-[1.5rem] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  No visual hierarchy
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  The image scrolling set by the user
                </p>
              </div>
            </div>
          </div>
          <img loading="lazy" decoding="async" alt="" src="./assets/optimized/slots/9976.webp" className="shrink-0 w-full h-auto block rounded-detail" />
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-center justify-center case-study-section relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[0.875rem] items-start relative shrink-0 text-black w-full">
            <h2 id="designing-around-the-reading-experience" data-case-section="" tabIndex={-1} className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Designing Around the Reading Experience
            </h2>
            <p className="font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] w-full">
              I explored alternatives for someone who wanted the story but found the current reading experience difficult. Each option needed to support the reporting without overwhelming it.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-6 md:gap-[2rem] items-start relative shrink-0 w-full">
            <div className="content-stretch flex gap-[1.5rem] items-center relative shrink-0 w-full flex-wrap">
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px p-[1.5rem] relative rounded-detail">
                <div className="content-stretch flex gap-[1rem] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                      🎧
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <h3 className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                      Listen
                    </h3>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] text-black w-full">
                  An audio option would let someone follow a story when they could not give the screen their full attention.
                </p>
              </div>
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px p-[1.5rem] relative rounded-detail">
                <div className="content-stretch flex gap-[1rem] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                      🧐
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <h3 className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                      Definitions
                    </h3>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] text-black w-full">
                  Quick definitions provide the reader with context around any unfamiliar language without them having to leave the story.
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[1.5rem] items-start relative shrink-0 w-full flex-wrap">
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px p-[1.5rem] relative rounded-detail">
                <div className="content-stretch flex gap-[1rem] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                      📄
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <h3 className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                      Commets
                    </h3>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] text-black w-full">
                  I looked at a more deliberate space for discussion which could take engagement beyond the article.
                </p>
              </div>
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px p-[1.5rem] relative rounded-detail">
                <div className="content-stretch flex gap-[1rem] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                      🔎
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <h3 className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                      Commets
                    </h3>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] text-black w-full">
                  I used a small shared system to keep the supporting interactions recognizable as someone moved through the reading experience.
                </p>
              </div>
            </div>
          </div>
          <CaseStudyLoopVideo
            src="./assets/video/sf-standard-final.mp4"
            poster="./assets/optimized/slots/9986.webp"
            label="SF Standard article experience walkthrough"
          />
        </div>
        <div className="[word-break:break-word] border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-start case-study-section relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[1rem] items-start justify-center leading-[normal] relative shrink-0 w-full">
            <h2 id="key-design-decisions" data-case-section="" tabIndex={-1} className="font-['Hanken_Grotesk:SemiBold'] font-semibold relative shrink-0 text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] text-black w-full">
              Key Design Decisions
            </h2>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal relative shrink-0 text-[#444] text-[1rem] w-full">
              The ultimate experience was influenced by four major decisions.
            </p>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              01
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Design for scanning before deep reading
              </h3>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
                I gave the hierarchy a clear job: help someone judge the story before committing to read the whole article.
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              02
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Give people more than one way to consume a story
              </h3>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
                The ability to listen provides readers with greater flexibility without altering the main content.
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              03
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Keep context close to the content
              </h3>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
                The need to stop and look something up elsewhere is reduced by the use of definitions.
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              04
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <h3 className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Make the experience feel connected
              </h3>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
                A recognizable pattern lets someone use a supporting feature without having to learn another interaction.
              </p>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex section-gap items-center case-study-section relative shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-6 md:gap-[2rem] items-start min-w-px relative">
            <h2 className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Reflection
            </h2>
            <div className="font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[1rem] text-black w-full whitespace-pre-wrap">
              <p className="leading-[normal] mb-0">{"This concept changed where I looked for opportunities to improve engagement. I became more interested in the moment a reader decides the experience is asking too much of them. The proposed features respond to that question. They still need to be tested with readers to establish whether they make continuing easier in practice."}</p>
              <p className="leading-[normal] mb-0">​</p>
              <p className="leading-[normal]">In a further iteration, I would test with a wider group of readers and examine which changes, if any, affected continued reading and return visits.</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[25rem] items-start overflow-clip relative rounded-detail shrink-0 w-full max-w-[37.5rem]">
            <div className="content-stretch flex h-[40.49075rem] items-start p-[0.625rem] relative shrink-0 w-full">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img loading="lazy" decoding="async" alt="" className="absolute h-full left-[-38.86%] max-w-none top-[-29.49%] w-[161.99%]" src={imgImageWebMdSearchFinalExperience1} />
              </div>
            </div>
          </div>
        </div>
        <CaseDomainTransfer content={domainTransfer} />
      </div>
      <SiteFooter withCopyright={false} />
      <SiteCopyright />
    </div>
  );
}
