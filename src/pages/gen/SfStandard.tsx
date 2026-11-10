import SiteNav from '../../components/SiteNav'
import SiteFooter from '../../components/SiteFooter'
import { SiteCopyright } from '../../components/SiteFooter'
import { CaseHeroVideo } from '../../components/AutoplayVideo'

const assetPathPrefix = "/assets";
const imgImageEarlyFlowMappingAnnotatingEveryDecisionPointWhereUsersDroppedOff = "/assets/c4c06.png";
const imgHeroSection = `${assetPathPrefix}/8459f.png`;
const imgImages = `${assetPathPrefix}/268b2.png`;
const imgImageWebMdSearchFinalExperience = `${assetPathPrefix}/e60d2.png`;
const imgImageWebMdSearchFinalExperience1 = `${assetPathPrefix}/b5441.png`;

type ImagesProps = {
  className?: string;
  image?: "Case Study Small Image";
};

function Images({ className, image = "Case Study Small Image" }: ImagesProps) {
  return (
    <div className={className || "border border-[#c4c4c4] border-solid content-stretch flex flex-col h-[406.625px] items-start overflow-clip relative rounded-[8px] w-[453.5px]"}>
      <div className="bg-[#e7e0d4] content-stretch flex flex-col items-center justify-center max-h-[450px] overflow-clip relative shrink-0 w-full">
        <div className="h-[332.625px] relative shrink-0 w-full">
          <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageEarlyFlowMappingAnnotatingEveryDecisionPointWhereUsersDroppedOff} />
        </div>
      </div>
      <div className="bg-[#f3f5fd] content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px px-[20px] py-[16px] relative w-full">
        <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-full">
          Early flow mapping — annotating every decision point where users dropped off.
        </p>
      </div>
    </div>
  );
}

export default function SfStandard() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center relative size-full">
      <div className="content-stretch flex flex-col gap-[60px] items-center justify-center overflow-clip p-5 md:p-10 lg:px-[40px] lg:py-[80px] relative shrink-0 w-full">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-white inset-0" />
          <img loading="lazy" decoding="async" alt="" className="absolute max-w-none object-cover opacity-80 size-full" src={imgHeroSection} />
        </div>
        <SiteNav variant="hero" ollieMode="ask" />
        <div className="content-stretch flex gap-[60px] items-center justify-center relative shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[14px] items-start min-w-px relative">
            <div className="bg-white border border-[#c4c4c4] border-solid content-stretch flex gap-[8px] items-center px-[12px] py-[6px] relative rounded-[8px] shrink-0">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black whitespace-nowrap">
                SF Standard
              </p>
            </div>
            <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col gap-[24px] items-start justify-center overflow-clip p-5 md:p-8 lg:p-[40px] relative rounded-[18px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] shrink-0 w-full">
              <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[42px] relative shrink-0 text-[#2a2a28] text-[32px] w-full whitespace-pre-wrap">
                  Making Local News More Accessible
                  <br aria-hidden />
                  {` and Engaging`}
                </p>
              </div>
              <div className="content-stretch flex gap-[16px] items-start relative shrink-0 flex-wrap">
                <div className="border border-[#757575] border-solid content-stretch flex flex-col items-start px-[10px] py-[4px] relative rounded-[16777200px] shrink-0">
                  <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-black tracking-[1.6px] uppercase whitespace-nowrap">
                    Media Industry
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
          <CaseHeroVideo src="/assets/video/sf-standard.mp4" poster="/assets/hero/sf.png" title="SF Standard" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start p-5 md:p-10 lg:px-[40px] lg:py-[80px] relative shrink-0 w-full">
        <div className="border-[#c4c4c4] border-b border-solid border-t content-stretch grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 lg:flex items-center relative shrink-0 w-full">
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] border-[#c4c4c4] max-lg:border-b lg:border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-full items-start min-w-px px-5 md:px-[32px] py-8 md:py-10 lg:py-[60px] relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">{`Product `}</p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">{`SF Standard `}</p>
            </div>
          </div>
          <div className="[word-break:break-word] border-[#c4c4c4] max-lg:border-b lg:border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px px-5 md:px-[32px] py-8 md:py-10 lg:py-[60px] relative text-black">
            <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
              Skills
            </p>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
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
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-full items-start min-w-px px-5 md:px-[32px] py-8 md:py-10 lg:py-[60px] relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                My Role
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                Lead Product Designer
              </p>
            </div>
          </div>
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] border-[#c4c4c4] lg:border-l border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-full items-start min-w-px px-5 md:px-[32px] py-8 md:py-10 lg:py-[60px] relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                Source
              </p>
              <a className="[text-underline-position:from-font] block cursor-pointer decoration-from-font decoration-solid font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] underline w-full" href="https://sfstandard.com/" target="_blank">
                sfstandard.com
              </a>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[60px] items-start py-12 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
            What is that SF Standard Experience?
          </p>
          <div className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[16px] text-black w-full whitespace-pre-wrap">
            <p className="leading-[normal] mb-0">The SF Standard provides readers with local coverage ranging from breaking news and politics to culture and city life. However, getting people to read an article is only one aspect of the experience; the greater difficulty lies in helping them find out what is important to them and giving them a reason to continue reading.</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal]">For this idea, I examined the whole reading process, from coming across a story to working through an article and deciding what to read next.</p>
          </div>
          <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-start p-[32px] relative rounded-[8px] shrink-0 w-full flex-wrap">
            <div className="bg-[#ffecbd] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                📰
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                Local News
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                People who wish to read the reporting that focuses on San Francisco need not have a paid subscription.
              </p>
            </div>
          </div>
          <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-start p-[32px] relative rounded-[8px] shrink-0 w-full flex-wrap">
            <div className="bg-[#ffecbd] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                🗞️
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                Article Experience
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                Stories integrate written reporting, imagery, and multimedia to offer readers multiple ways to engage with local news.
              </p>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-[60px] items-center justify-center py-12 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
            <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">{`The Challenge `}</p>
            <div className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[#444] text-[16px] w-full whitespace-pre-wrap">
              <p className="leading-[normal] mb-0">Getting people to visit is one matter; giving them a reason to come back is something else. The SF Standard was already well established because it offered free access and had a clear emphasis on local reporting; however, my research indicated problems relating to navigation, readability, and personalization.</p>
              <p className="leading-[normal] mb-0">​</p>
              <p className="leading-[normal]">Initially readers do not find relevant stories quickly, since long blocks of text make articles more difficult to scan and the experience gives them little assistance in deciding which story to read next.</p>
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
                  How might we make local news easier to discover and consume and create an experience readers want to return to?
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[8px] shrink-0 w-full">
            <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgImages} />
            <div className="content-stretch flex h-[647.852px] items-start p-[10px] relative shrink-0 w-full">
              <div aria-hidden className="absolute inset-0 pointer-events-none">
                <div className="absolute bg-white inset-0" />
                <img loading="lazy" decoding="async" alt="" className="absolute max-w-none object-contain size-full" src={imgImageWebMdSearchFinalExperience} />
              </div>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-[60px] items-start justify-center py-12 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
            <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Research and Early Thinking
            </p>
            <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[16px] w-full">
              Before making any changes, I wanted to find out how people read news online. Rather than start with features, I focused on behavior. To find out what encouraged people to continue reading and what caused them to leave, I carried out surveys, prepared an empathy map, and conducted competitive analysis. A pattern began to appear: people wanted control over the amount of attention reading needed.
            </p>
            <div className="bg-[#fefefe] border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-start p-[32px] relative rounded-[8px] shrink-0 w-full flex-wrap">
              <div className="bg-[#ffeaea] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                  🔎
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative text-black">
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                  Readers scan before they commit
                </p>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                  Headlines, the bold type and the visual hierarchy enable people to decide quickly whether or not an article is worth their time.
                </p>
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
                  Readability matters
                </p>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                  The length of the stories can make them seem more demanding than they have to be because of large amounts of text and a limited number of display options.
                </p>
              </div>
            </div>
            <div className="bg-[#fefefe] border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-start p-[32px] relative rounded-[8px] shrink-0 w-full flex-wrap">
              <div className="bg-[#ffeaea] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                  🤳
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative text-black">
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                  Relevance creates momentum
                </p>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                  People reacted positively to the notion of personalized recommendations that would enable them to find another useful story without having to start again.
                </p>
              </div>
            </div>
          </div>
          <img loading="lazy" decoding="async" alt="" src="/assets/slots/9959.png" className="shrink-0 w-full h-auto block rounded-[8px]" />
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-[60px] items-start justify-center py-12 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Turning Research Into Direction
            </p>
            <div className="font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[#444] text-[16px] w-full">
              <p className="leading-[normal] mb-0">As a result of the research I moved away from the idea of just redesigning the interface and started to focus on improving the various moments that surround the content.</p>
              <p className="leading-[normal]">It meant concentrating on the way people find stories, on how smoothly they go through an article, and on what takes place after they have finished reading.</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[60px] items-start relative shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
            <Images className="border border-[#c4c4c4] border-solid content-stretch flex flex-[1_0_0] flex-col h-[406.625px] items-start min-w-px overflow-clip relative rounded-[8px]" />
            <Images className="border border-[#c4c4c4] border-solid content-stretch flex flex-[1_0_0] flex-col h-[406.625px] items-start min-w-px overflow-clip relative rounded-[8px]" />
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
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
                  People reacted positively to the improved navigation and the content that was tailored to them.
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Many respondents visited only occasionally.
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  People were able to understand the stories through the use of images and videos.
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Long blocks of text made articles harder to read.
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  The topics that are popular are generally in line with reader interests.
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Readers wanted more control over readability and display.
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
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
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-[60px] items-start justify-center py-12 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Finding the Right Opportunities
            </p>
            <div className="font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[#444] text-[16px] w-full whitespace-pre-wrap">
              <p className="leading-[normal] mb-0">I applied the research to distinguish between useful ideas and those which merely sounded interesting. Not every engagement feature needed to be included; the survey showed readers valued multimedia more than polls or quizzes, and there was little interest in paid membership.</p>
              <p className="leading-[normal]">
                <br aria-hidden />
                This narrowed the design to several promising areas: making articles easier to read, improving discovery, and providing more natural ways to continue reading.
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
            <div className="[word-break:break-word] border border-[#ebebeb] border-solid content-stretch flex flex-col items-start leading-[normal] overflow-clip relative rounded-[8px] shrink-0 text-[16px] text-black w-full">
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Bold'] font-bold gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Research signal
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Design opportunity
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start px-[20px] py-[14px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Readers visit infrequently
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Make relevant stories easier to discover
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Long articles feel difficult to scan
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Improve hierarchy and reading controls
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Personalization is appealing
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Surface related and recommended stories
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Multimedia supports understanding
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Bring useful media closer to the article
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Interactive features received mixed interest
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Prioritize reading over novelty
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  No visual hierarchy
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  The image scrolling set by the user
                </p>
              </div>
            </div>
          </div>
          <img loading="lazy" decoding="async" alt="" src="/assets/slots/9976.png" className="shrink-0 w-full h-auto block rounded-[8px]" />
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-[60px] items-center justify-center py-12 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[14px] items-start relative shrink-0 text-black w-full">
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Designing Around the Reading Experience
            </p>
            <p className="font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">
              Giving readers more control without getting in the way of the story. After it was known what the direction was, I looked at various features that would allow for different ways of reading without making the experience too complicated.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
            <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full flex-wrap">
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px p-[24px] relative rounded-[12px]">
                <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                      🎧
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                      Listen
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] text-black w-full">
                  Audio articles are a great way to stay informed whilst on the move, whilst doing other things, or just taking a break from the screen.
                </p>
              </div>
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px p-[24px] relative rounded-[12px]">
                <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                      🧐
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                      Definitions
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] text-black w-full">
                  Quick definitions provide the reader with context around any unfamiliar language without them having to leave the story.
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full flex-wrap">
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px p-[24px] relative rounded-[12px]">
                <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                      📄
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                      Commets
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] text-black w-full">
                  I looked at a more deliberate space for discussion which could take engagement beyond the article.
                </p>
              </div>
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px p-[24px] relative rounded-[12px]">
                <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                      🔎
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                      Commets
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] text-black w-full">
                  A small design system helped establish more consistent patterns across navigation, content, and supporting components.
                </p>
              </div>
            </div>
          </div>
          <img loading="lazy" decoding="async" alt="" src="/assets/slots/9986.png" className="shrink-0 w-full h-auto block rounded-[8px]" />
        </div>
        <div className="[word-break:break-word] border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-[60px] items-start py-12 md:py-16 lg:py-[80px] relative shrink-0 w-full">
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
                Design for scanning before deep reading
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-full">
                A clear hierarchy together with content that is easy to understand enables readers to grasp the story before they decide to read the entire article.
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#444] text-[12px] tracking-[1.6px] uppercase w-[40px]">
              02
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[#0a0a0a] text-[18px] w-full">
                Give people more than one way to consume a story
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-full">
                The ability to listen provides readers with greater flexibility without altering the main content.
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#444] text-[12px] tracking-[1.6px] uppercase w-[40px]">
              03
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[#0a0a0a] text-[18px] w-full">
                Keep context close to the content
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-full">
                The need to stop and look something up elsewhere is reduced by the use of definitions.
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#444] text-[12px] tracking-[1.6px] uppercase w-[40px]">
              04
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[#0a0a0a] text-[18px] w-full">
                Make the experience feel connected
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-full">
                The presence of consistent patterns in the product makes the navigation and other features seem purposeful rather than disjointed.
              </p>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex gap-[60px] items-center py-12 md:py-16 lg:py-[80px] relative shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start min-w-px relative">
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Reflection
            </p>
            <div className="font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[16px] text-black w-full whitespace-pre-wrap">
              <p className="leading-[normal] mb-0">{`The best chances arose from grasping the small moments which make readers leave. This project affected the way I regarded engagement; it doesn't have to involve adding more things for people to do in order to achieve retention, since at times it results from lowering the amount of effort needed to read, understand, and go on exploring. The last aspect was about making the content easier for people to deal with while at the same time giving readers more control over their experience.`}</p>
              <p className="leading-[normal] mb-0">​</p>
              <p className="leading-[normal]">If I carried on with the work, I would carry out tests with a wider group of readers and find out which of the changes have the greatest effect on people continuing to read and on the number of return visits.</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[400px] items-start overflow-clip relative rounded-[8px] shrink-0 w-full max-w-[600px]">
            <div className="content-stretch flex h-[647.852px] items-start p-[10px] relative shrink-0 w-full">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img loading="lazy" decoding="async" alt="" className="absolute h-full left-[-38.86%] max-w-none top-[-29.49%] w-[161.99%]" src={imgImageWebMdSearchFinalExperience1} />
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
