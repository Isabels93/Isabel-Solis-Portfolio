import SiteNav from '../../components/SiteNav'
import SiteFooter from '../../components/SiteFooter'
import { SiteCopyright } from '../../components/SiteFooter'
import { CaseHeroVideo } from '../../components/AutoplayVideo'

const assetPathPrefix = "./assets";
const imgIconMedium = `${assetPathPrefix}/08e51.svg`;
const imgIconLinkden = `${assetPathPrefix}/7f7c5.svg`;
const imgHeroSection = `${assetPathPrefix}/8459f.png`;
const imgImageWebMdSearchFinalExperience = `${assetPathPrefix}/e7da0.png`;
const imgImageWebMdSearchFinalExperience1 = `${assetPathPrefix}/736f2.png`;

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

export default function WebMdClassroom() {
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
                  WebMD Classroom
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
          <CaseHeroVideo src="./assets/video/classroom.mp4" poster="./assets/hero/classroom.png" title="WebMD Classroom" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start px-6 py-8 md:p-10 lg:px-[40px] lg:py-[80px] relative shrink-0 w-full">
        <div className="border-[#c4c4c4] border-b border-solid border-t content-stretch grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 lg:flex items-center relative shrink-0 w-full">
          <div className="flex flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] border-[#c4c4c4] max-lg:border-b lg:border-r border-solid content-stretch flex flex-col gap-[16px] h-full items-start px-6 md:px-[32px] py-8 md:py-10 lg:py-[60px] relative shrink-0 text-black w-full lg:w-auto xl:w-[426.667px]">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">{`Product `}</p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                WebMD Pharmaceutical Database
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] border-[#c4c4c4] max-lg:border-b lg:border-r border-solid content-stretch flex flex-col gap-[16px] items-start px-6 md:px-[32px] py-8 md:py-10 lg:py-[60px] relative shrink-0 text-black w-full lg:w-auto xl:w-[426.667px]">
            <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
              Skills
            </p>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
              UX Research
              <br aria-hidden />
              Product Design
              <br aria-hidden />
              Interaction Design
              <br aria-hidden />
              Prototyping
              <br aria-hidden />
              Accessibility
            </p>
          </div>
          <div className="flex flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] h-full items-start px-6 md:px-[32px] py-8 md:py-10 lg:py-[60px] relative shrink-0 text-black w-full lg:w-auto xl:w-[426.667px]">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                My Role
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                Lead Product Designer
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-6 md:gap-[60px] items-start py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
            What is WebMD Classroom?
          </p>
          <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-full">
            WebMD Classroom presents health education in the form of a structured learning experience by leading individuals through the lessons, videos, and other supporting material rather than asking them to navigate a great deal of information on their own.
          </p>
          <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-start p-[32px] relative rounded-[8px] shrink-0 w-full flex-wrap">
            <div className="bg-[#ffecbd] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                😵‍💫
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                The Need
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                Health education can easily become overwhelming for users if they have to go through a number of lessons, videos, and other materials without having a clear idea of their progress.
              </p>
            </div>
          </div>
          <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-start p-[32px] relative rounded-[8px] shrink-0 w-full flex-wrap">
            <div className="bg-[#ffecbd] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                🧠
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                Why It Matters
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                For those who are already responsible for making health-related decisions or looking after somebody else, the experience should aim at reducing the amount of effort required rather than increasing it. Providing clear navigation and a smooth progression would help users concentrate on learning instead of having to work out how the product functioned.
              </p>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-6 md:gap-[60px] items-center justify-center py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-6 md:gap-[32px] items-start relative shrink-0 w-full">
            <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">{`The Challenge `}</p>
            <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[16px] w-full">
              Although the content was valuable, the overall experience made it difficult to go through the program when it was not necessary. Users had a tendency to forget where they were, the navigation between lessons was not always clear, and certain aspects of the mobile experience introduced extra difficulty. The chance was not about rethinking the educational content, but about making the structure surrounding that content easier to understand.
            </p>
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
                  What could we do to make a health education program consisting of multiple lessons easier to understand and navigate particularly when using a mobile device?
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
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-6 md:gap-[60px] items-center justify-center py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[14px] items-start relative shrink-0 text-black w-full">
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Research and Early Thinking
            </p>
            <p className="font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">
              To find out how people actually went through the lessons, where they paused, and what made the program seem difficult to use, I carried out some tests with six Medicare caregivers.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-6 md:gap-[32px] items-start relative shrink-0 w-full">
            <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full flex-wrap">
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px p-[24px] relative rounded-[12px]">
                <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-white w-[16px]">
                      🧠
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">{`UX `}</p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[0] relative shrink-0 text-[18px] text-black w-full">
                  <span className="leading-[1.6]">{`Orientation wasn't always clear. `}</span>
                  <span className="leading-[1.6]">At times users would begin a lesson without at once knowing their position within the entire program or what was expected of them afterwards.</span>
                </p>
              </div>
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px p-[24px] relative rounded-[12px]">
                <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                      🧭
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                      Navigation
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] text-black w-full">
                  Navigation was needed to make it feel more predictable. The table of contents and lesson navigation never gave users enough information about what they had finished or where to go next.
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full flex-wrap">
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px p-[24px] relative rounded-[12px]">
                <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                      📱
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                      Mobile
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] text-black w-full">
                  Mobile changed the experience. The behavior, controls, and layout designed for smaller screens caused some friction, even though this kind of friction was not as apparent on desktop systems.
                </p>
              </div>
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px p-[24px] relative rounded-[12px]">
                <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                      ♿️
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                      Accessibility
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] text-black w-full">
                  The solution had to include accessibility. Design contrast and interaction patterns to work for a wide audience, not merely for visual appeal at the end of the process.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-6 md:gap-[60px] items-start justify-center py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-6 md:gap-[32px] items-start relative shrink-0 w-full">
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Turning Research Into Direction
            </p>
            <div className="font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[#444] text-[16px] w-full whitespace-pre-wrap">
              <p className="leading-[normal] mb-0">The research indicated a basic principle: people should be made aware of their progress and the following action should be clear.</p>
              <p className="leading-[normal] mb-0">​</p>
              <p className="leading-[normal]">{`Rather than including any new UI features, I concentrated on improving the current structure by making the lesson focus more clear, ensuring more predictable navigation, establishing a stronger hierarchy, and enhancing the app's performance on mobile devices.`}</p>
            </div>
          </div>
          <img loading="lazy" decoding="async" alt="" src="./assets/slots/10280.png" className="shrink-0 w-full h-auto block rounded-[8px]" />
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
                  Users needed more context when entering a lesson
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Make the current lesson and position in the course more obvious
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Progress was difficult to understand
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Create stronger signals around completion and what comes next
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Navigation required too much interpretation
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Simplify how users move between lessons
                </p>
              </div>
              <div className="bg-[#f5f5f5] border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Mobile introduced additional friction
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Treat smaller screens as a core experience, not a scaled-down desktop layout
                </p>
              </div>
              <div className="bg-white border-[#e6e6e6] border-b border-solid content-stretch flex font-['Hanken_Grotesk:Regular'] font-normal gap-4 md:gap-[60px] items-start p-[24px] relative shrink-0 w-full">
                <p className="flex-[1_0_0] min-w-px relative">
                  Accessibility issues affected usability
                </p>
                <p className="flex-[1_0_0] min-w-px relative">
                  Improve contrast, controls, and hierarchy throughout the experience
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-6 md:gap-[60px] items-center justify-center py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-6 md:gap-[32px] items-start relative shrink-0 w-full">
            <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Designing a Clearer Learning Path
            </p>
            <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[16px] w-full">
              The emphasis of the redesign was not so much on including new features as it was on making the learning experience seem more connected. Each screen needed to answer three questions without making the user think about them:
            </p>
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
                  Where do I currently happen to be? What is my present activity? And what will take place next?
                </p>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[16px] w-full">
              The way people thought about the subject determined the structure of the lessons, the methods of navigation, the indications of progress, and the way supporting material appeared as part of the experience.
            </p>
          </div>
        </div>
        <div className="[word-break:break-word] border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-6 md:gap-[60px] items-start py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[16px] items-start justify-center leading-[normal] relative shrink-0 w-full">
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold relative shrink-0 text-[26px] md:text-[32px] lg:text-[36px] text-black w-full">
              Turning Research Into Direction
            </p>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal relative shrink-0 text-[#444] text-[16px] w-full">
              The experience was influenced by four major decisions.
            </p>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#444] text-[12px] tracking-[1.6px] uppercase w-[40px]">
              01
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[#0a0a0a] text-[18px] w-full">
                Give every lesson a stronger sense of place
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[1000px] relative shrink-0 text-[16px] text-black w-full">
                People need not remember their position within a learning experience, and to that end I have introduced better orientation so that each lesson seems to be part of the overall course rather than merely being a separate page.
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#444] text-[12px] tracking-[1.6px] uppercase w-[40px]">
              02
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[#0a0a0a] text-[18px] w-full">
                Make the next action easier to find
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[1000px] relative shrink-0 text-[16px] text-black w-full">
                For progression to seem natural, the navigation and completion hints were created with the aim of helping users understand what they had completed and where they could proceed to next.
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#444] text-[12px] tracking-[1.6px] uppercase w-[40px]">
              03
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[#0a0a0a] text-[18px] w-full">
                Design mobile as its own experience
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[1000px] relative shrink-0 text-[16px] text-black w-full">
                The video and the lessons had to function well on smaller screens as well, and mobile usage was incorporated into the interaction strategy rather than being dealt with after the desktop layouts had been finished.
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#444] text-[12px] tracking-[1.6px] uppercase w-[40px]">
              04
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[#0a0a0a] text-[18px] w-full">
                Treat accessibility as part of the interaction design
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[1000px] relative shrink-0 text-[16px] text-black w-full">
                The degree to which users could go through the experience with confidence was directly influenced by contrast, hierarchy, controls, and readability, and these factors were included in the design decisions right from the start.
              </p>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex gap-6 md:gap-[60px] items-center py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-6 md:gap-[32px] items-start leading-[normal] min-w-px relative">
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Reflection
            </p>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal relative shrink-0 text-[16px] text-black w-full">{`The project showed just how much an organized structure affects one's ability to understand. The greatest gains weren't the result of adding more features; instead they were achieved by eliminating uncertainty, making progress visible, ensuring navigation was predictable, and making each lesson feel linked to the one before. It made me realize that in educational products, good user experience usually involves providing sufficient structure so that the interface can simply get out of the way.`}</p>
          </div>
          <div className="content-stretch flex flex-col h-[400px] items-start overflow-clip relative rounded-[8px] shrink-0 w-full max-w-[600px]">
            <div className="content-stretch flex h-[647.852px] items-start p-[10px] relative shrink-0 w-full">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img loading="lazy" decoding="async" alt="" className="absolute h-full left-[-17.72%] max-w-none top-[-16.08%] w-[130.76%]" src={imgImageWebMdSearchFinalExperience1} />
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
