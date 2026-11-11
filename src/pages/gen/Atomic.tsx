import SiteNav from '../../components/SiteNav'
import SiteFooter from '../../components/SiteFooter'
import { SiteCopyright } from '../../components/SiteFooter'
import { CaseHeroVideo } from '../../components/AutoplayVideo'

const assetPathPrefix = "./assets";
const imgIconMedium = `${assetPathPrefix}/08e51.svg`;
const imgIconLinkden = `${assetPathPrefix}/7f7c5.svg`;
const imgHeroSection = `${assetPathPrefix}/8459f.png`;
const imgImages = `${assetPathPrefix}/cde30.png`;
const imgImages1 = `${assetPathPrefix}/2d443.png`;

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

export default function Atomic() {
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
                Figma
              </p>
            </div>
            <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col gap-[24px] items-start justify-center overflow-clip px-6 py-8 md:p-8 lg:p-[40px] relative rounded-[18px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] shrink-0 w-full">
              <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[42px] relative shrink-0 text-[#2a2a28] text-[32px] w-full">
                  Atomic
                </p>
              </div>
              <div className="content-stretch flex gap-[16px] items-start relative shrink-0 flex-wrap">
                <div className="border border-[#757575] border-solid content-stretch flex flex-col items-start px-[10px] py-[4px] relative rounded-[16777200px] shrink-0">
                  <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-black tracking-[1.6px] uppercase whitespace-nowrap">
                    Figma
                  </p>
                </div>
                <div className="border border-[#757575] border-solid content-stretch flex flex-col items-start px-[10px] py-[4px] relative rounded-[16777200px] shrink-0">
                  <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] text-black tracking-[1.6px] uppercase whitespace-nowrap">
                    Resource
                  </p>
                </div>
              </div>
            </div>
          </div>
          <CaseHeroVideo src="./assets/video/atomic.mp4" poster="./assets/hero/atomic.png" title="Atomic Design System" />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start px-6 py-8 md:p-10 lg:px-[40px] lg:py-[80px] relative shrink-0 w-full">
        <div className="border-[#c4c4c4] border-b border-solid border-t content-stretch grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 lg:flex items-center relative shrink-0 w-full">
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] border-[#c4c4c4] max-lg:border-b lg:border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-full items-start min-w-px px-6 md:px-[32px] py-8 md:py-10 lg:py-[60px] relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">{`Product `}</p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                Atomic
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] border-[#c4c4c4] max-lg:border-b lg:border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px px-6 md:px-[32px] py-8 md:py-10 lg:py-[60px] relative text-black">
            <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
              Skills
            </p>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
              Design System
              <br aria-hidden />
              Technical Documentation
              <br aria-hidden />
              Figma
            </p>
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
              <a className="[text-underline-position:from-font] block cursor-pointer decoration-from-font decoration-solid font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] underline w-full" href="https://www.figma.com/community/file/1412891733403322028" target="_blank">
                figma.com/community/file
              </a>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-6 md:gap-[60px] items-start py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
            What is Atomic?
          </p>
          <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-full">
            Design systems should help teams move faster without necessarily making every product feel the same. Atomic started from a problem I kept seeing across projects: designers needed a solid basis for consistency, but they also needed enough flexibility to adapt that basis to different products and problems. I built Atomic as a Figma-based design system resource around the concept of reusable components and Atomic Design.
          </p>
          <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-start p-[32px] relative rounded-[8px] shrink-0 w-full flex-wrap">
            <div className="bg-[#ffecbd] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                ⚛️
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                The System
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                The structure follows Atomic Design principles and progresses from basic elements, such as atoms, through molecules, organisms, templates, and finally to complete pages. Rather than treating each screen as completely new, designers can build experiences using a common collection of flexible components
              </p>
            </div>
          </div>
          <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-start p-[32px] relative rounded-[8px] shrink-0 w-full flex-wrap">
            <div className="bg-[#ffecbd] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                🎨
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] w-full">
                Why It Matters
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] w-full">
                A design system is at its most useful when it achieves consistency without interfering. Atomic was created so that designers could understand it, reuse it, and adapt it in different product environments.
              </p>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col items-center justify-center py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-6 md:gap-[32px] items-start relative shrink-0 w-full">
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">{`The Challenge `}</p>
            <div className="font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[#444] text-[16px] w-full whitespace-pre-wrap">
              <p className="leading-[normal] mb-0">Design systems can easily become either too rigid or too loose.cxToo much structure makes it very difficult for the designer to deal with a new problem. Too little structure leads to duplication of work, inconsistent interfaces and components that are much harder to maintain.</p>
              <p className="leading-[normal] mb-0">​</p>
              <p className="leading-[normal]">The problem with Atomic was finding the space between the two: creating a system robust enough to deliver consistency, yet flexible enough to grow.</p>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-6 md:gap-[60px] items-center justify-center py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-6 md:gap-[32px] items-start leading-[normal] relative shrink-0 w-full">
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Turning Early Thinking Into Direction
            </p>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal relative shrink-0 text-[#444] text-[16px] w-full">
              Make the system understandable before making it extensive. The direction was less about building up a huge component library and more about establishing a clear system as to how the components relate to each other. Each layer needed to build naturally on the one before it:
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-6 md:gap-[60px] items-start relative shrink-0 w-full">
            <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full max-md:flex-col max-md:items-stretch flex-wrap">
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px p-[24px] relative rounded-[12px]">
                <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-white w-[16px]">
                      ⚛️
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                      Atoms
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] text-black w-full">
                  Establish the foundation.
                </p>
              </div>
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px p-[24px] relative rounded-[12px]">
                <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                      🔬
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                      Molecules
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] text-black w-full">
                  Combine elements into functional groups.
                </p>
              </div>
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px p-[24px] relative rounded-[12px]">
                <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                      🧫
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                      Organisms
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] text-black w-full whitespace-pre-wrap">{`Turn  groups into larger interface patterns.`}</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full max-md:flex-col max-md:items-stretch flex-wrap">
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px p-[24px] relative rounded-[12px]">
                <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-white w-[16px]">
                      🧱
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                      Templates
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] text-black w-full">
                  Establish page-level structure.
                </p>
              </div>
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px p-[24px] relative rounded-[12px]">
                <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                      📑
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                      Pages
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] text-black w-full">
                  Show how everything works in conjunction.
                </p>
              </div>
              <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-[127px] items-start min-w-px opacity-0 p-[24px] relative rounded-[12px]">
                <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[16px] text-black w-[16px]">
                      🎨
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                      Immediate use
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] text-black w-full">
                  The gap between finding an illustration and then adding it to the design should be as minimal as possible.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-6 md:gap-[60px] items-center justify-center py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
            From Building Blocks to a Flexible System
          </p>
          <div className="content-stretch flex flex-col gap-6 md:gap-[32px] items-start relative shrink-0 w-full">
            <div className="bg-white border border-[#e6e6e6] border-solid content-stretch flex gap-6 md:gap-[60px] items-center justify-center pr-[40px] relative rounded-[12px] shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
              <div className="flex-[1_0_0] h-[300px] max-w-[450px] min-w-px relative rounded-bl-[12px] rounded-tl-[12px]">
                <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-bl-[12px] rounded-tl-[12px] size-full" src={imgImages} />
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative text-black">
                <p className="font-['Hanken_Grotesk:Medium'] font-medium leading-[32px] relative shrink-0 text-[24px] w-full">
                  Designing the System
                </p>
                <div className="font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[16px] w-full whitespace-pre-wrap">
                  <p className="leading-[normal] mb-0">Instead of beginning with the finished screens and working backward, I organized Atomic from its most basic elements onward. The aim was to make the relationships between components obvious so designers would not only know which ones to use but also understand how the parts of the system fit together.</p>
                  <p className="leading-[normal] mb-0">​</p>
                  <p className="leading-[normal]">The documentation showed how the structure worked by making the resource easier to navigate and helping designers see how the various elements could be combined in different interfaces.</p>
                </div>
              </div>
            </div>
            <div className="bg-white border border-[#e6e6e6] border-solid content-stretch flex gap-6 md:gap-[60px] items-center justify-center pr-[40px] relative rounded-[12px] shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
              <div className="flex-[1_0_0] h-[300px] max-w-[450px] min-w-px relative rounded-bl-[12px] rounded-tl-[12px]">
                <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-bl-[12px] rounded-tl-[12px] size-full" src={imgImages1} />
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative text-black">
                <p className="font-['Hanken_Grotesk:Medium'] font-medium leading-[32px] relative shrink-0 text-[24px] w-full">
                  The System at a Glance
                </p>
                <div className="font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[16px] w-full whitespace-pre-wrap">
                  <p className="leading-[normal] mb-0">{`Atomic was developed as a Figma resource so designers could incorporate it into their work and adapt it to different product requirements. The structure establishes a common basis, even though each interface doesn't have to look identical.`}</p>
                  <p className="leading-[normal] mb-0">​</p>
                  <p className="leading-[normal]">{`The balance between repeatability and flexibility became the system's fundamental principle.`}</p>
                </div>
              </div>
            </div>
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
                Start with the smallest building blocks
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[1000px] relative shrink-0 text-[16px] text-black w-full">
                A foundation was established using atoms so larger patterns could inherit it, rather than making new decisions at each level.
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#444] text-[12px] tracking-[1.6px] uppercase w-[40px]">
              02
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[#0a0a0a] text-[18px] w-full">
                Make relationships between components clear
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[1000px] relative shrink-0 text-[16px] text-black w-full">
                The hierarchy enables designers to see how smaller elements come together to form more complex interface patterns.
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#444] text-[12px] tracking-[1.6px] uppercase w-[40px]">
              03
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[#0a0a0a] text-[18px] w-full">
                Design for flexibility, not just consistency
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[1000px] relative shrink-0 text-[16px] text-black w-full">
                Atomic had to include enough structure to achieve alignment without becoming so detailed that designers could no longer adapt it to their products.
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#444] text-[12px] tracking-[1.6px] uppercase w-[40px]">
              04
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[#0a0a0a] text-[18px] w-full">
                Make the resource approachable
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[1000px] relative shrink-0 text-[16px] text-black w-full">
                The system was designed for designers of all experience levels, which meant that its structure had to be easy to understand whether the person concerned was new to design systems or already at ease with them.
              </p>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col gap-6 md:gap-[60px] items-start justify-center py-8 md:py-16 lg:py-[80px] relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-6 md:gap-[32px] items-start leading-[normal] relative shrink-0 w-full">
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold relative shrink-0 text-[#0a0a0a] text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Reflection
            </p>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal relative shrink-0 text-[16px] text-black w-full">{`I released Atomic into the Figma Community after carrying out two weeks' worth of iteration and testing. The project showed me that designing a system isn't simply about producing reusable components; the bigger challenge is establishing a common language designers can understand, trust, and build on. It led me to think beyond individual interfaces and focus on the systems that make consistent product design possible.`}</p>
          </div>
          <img loading="lazy" decoding="async" alt="" src="./assets/slots/15245.png" className="shrink-0 w-full h-auto block rounded-[8px]" />
        </div>
      </div>
      <SiteFooter withCopyright={false} />
      <SiteCopyright />
    </div>
  );
}
