import CaseDomainTransfer from '../../components/CaseDomainTransfer'
import domainTransfer from '../../data/case-domain-transfer/digi.json'
import CaseStudyHeading from '../../components/CaseStudyHeading'
import CaseHeroFrame from '../../components/CaseHeroFrame'
import SiteNav from '../../components/SiteNav'
import SiteFooter from '../../components/SiteFooter'
import { SiteCopyright } from '../../components/SiteFooter'
import { CaseHeroVideo } from '../../components/AutoplayVideo'

const assetPathPrefix = "./assets";
const imgIconMedium = `${assetPathPrefix}/08e51.svg`;
const imgIconLinkden = `${assetPathPrefix}/7f7c5.svg`;
const imgHeroSection = `${assetPathPrefix}/optimized/8459f.webp`;
const imgImages = `${assetPathPrefix}/efd57.png`;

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

export default function Digi() {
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
                Figma
              </p>
            </div>
            <div className="hero-card hero-card--padded bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col gap-[1.5rem] items-start justify-center overflow-clip relative rounded-panel shadow-[0rem_0.0625rem_0.1875rem_0rem_rgba(0,0,0,0.1),0rem_0.0625rem_0.125rem_-0.0625rem_rgba(0,0,0,0.1)] shrink-0 w-full">
              <div className="content-stretch flex flex-col gap-[1.5rem] items-start relative shrink-0 w-full">
                <CaseStudyHeading slug="digi" />
              </div>
              <div className="content-stretch flex gap-[1rem] items-start relative shrink-0 flex-wrap">
                <div className="border border-[#757575] border-solid content-stretch flex flex-col items-start px-[0.625rem] py-[0.25rem] relative rounded-detail shrink-0">
                  <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[0.75rem] text-black tracking-[0.1rem] uppercase whitespace-nowrap">
                    Figma
                  </p>
                </div>
                <div className="border border-[#757575] border-solid content-stretch flex flex-col items-start px-[0.625rem] py-[0.25rem] relative rounded-detail shrink-0">
                  <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[0.75rem] text-black tracking-[0.1rem] uppercase whitespace-nowrap">
                    Plugin
                  </p>
                </div>
                <div className="border border-[#757575] border-solid content-stretch flex flex-col items-start px-[0.625rem] py-[0.25rem] relative rounded-detail shrink-0">
                  <p className="[word-break:break-word] font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[0.75rem] text-black tracking-[0.1rem] uppercase whitespace-nowrap">
                    Resource
                  </p>
                </div>
              </div>
            </div>
          </div>
          <CaseHeroVideo src="./assets/video/digi.mp4" poster="./assets/optimized/hero/digi.webp" title="Digi" />
        </CaseHeroFrame>
      </div>
      <div className="content-stretch flex flex-col items-start section-shell relative shrink-0 w-full">
        <div className="border-[#c4c4c4] border-b border-solid border-t content-stretch grid grid-cols-[minmax(0,1fr)] sm:grid-cols-2 lg:flex items-center relative shrink-0 w-full">
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch min-w-0">
            <div className="[word-break:break-word] border-[#c4c4c4] max-lg:border-b lg:border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] h-full items-start min-w-px px-6 md:px-[2rem] py-8 md:py-10 lg:py-[3.75rem] relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">{`Product `}</p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                Digi
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] border-[#c4c4c4] max-lg:border-b lg:border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px px-6 md:px-[2rem] py-8 md:py-10 lg:py-[3.75rem] relative text-black">
            <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
              Skills
            </p>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
              Product Design
              <br aria-hidden />
              Plugin UX
              <br aria-hidden />
              Figma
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
              <a className="[text-underline-position:from-font] block cursor-pointer decoration-from-font decoration-solid font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] underline w-full" href="https://www.figma.com/community/plugin/1410307423662651413" target="_blank">
                figma.com/community/plugin
              </a>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col section-gap items-start case-study-section relative shrink-0 w-full">
          <h2 className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">The project</h2>
          <div className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[1rem] text-black w-full whitespace-pre-wrap">
            <p className="leading-[normal] mb-0">Digi brings illustration browsing into Figma. I designed the interaction from choosing an asset to placing it in the file, then used a prototype to examine how it would fit into an active design session.</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal]">The work concentrated on the small handoffs between choosing an asset and using it, rather than adding a broad set of unrelated features.</p>
          </div>
          <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-start p-[2rem] relative rounded-detail shrink-0 w-full flex-wrap">
            <div className="bg-[#ffecbd] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black whitespace-nowrap">
                🥅
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.125rem] items-start min-w-px relative text-black">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] w-full">
                The Goal
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] w-full">
                I focused on the interruption between needing an illustration and getting one into the design. Reducing that interruption gave the plugin a specific purpose.
              </p>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-center justify-center case-study-section relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[0.875rem] items-start relative shrink-0 text-black w-full">
            <h2 id="understanding-the-workflow" data-case-section="" tabIndex={-1} className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Understanding the Workflow
            </h2>
            <p className="font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] w-full">{"Designers already had places to find illustrations. The interruption came from leaving the file to use them. I followed that small task through its steps:"}</p>
          </div>
          <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-start p-[2rem] relative rounded-detail shrink-0 w-full flex-wrap">
            <div className="bg-[#ffd1a3] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                🧩
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[1.125rem] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[1rem] w-full">
                Each step takes little effort on its own. Repeating the sequence throughout a project breaks attention, especially when the first illustration turns out not to fit.
              </p>
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                Leaving Figma. → Opening another resource. → Browsing through illustrations. → Downloading an asset. → Returning to the file. →<br aria-hidden />
                {`Importing it. → Then repeat the process when the first option doesn't work. `}
              </p>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-center justify-center case-study-section relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-6 md:gap-[2rem] items-start leading-[normal] relative shrink-0 w-full">
            <h2 className="font-['Hanken_Grotesk:SemiBold'] font-semibold relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Reduce the Distance Between Discovery and Use
            </h2>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal relative shrink-0 text-[#444] text-[1rem] w-full">{"I kept illustration browsing inside Figma so the designer could judge an option in the context of the file they were working on. That decision also gave me a reason to keep the plugin’s scope narrow."}</p>
          </div>
          <div className="content-stretch flex gap-[1.5rem] items-center relative shrink-0 w-full flex-wrap">
            <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px p-[1.5rem] relative rounded-detail">
              <div className="content-stretch flex gap-[1rem] items-center justify-center relative shrink-0 w-full flex-wrap">
                <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                  <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-white w-[1rem]">
                    💡
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                  <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                    Fast discovery
                  </p>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] text-black w-full">{"I gave the illustrations enough room to be scanned without making someone learn a complicated interface first."}</p>
            </div>
            <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px p-[1.5rem] relative rounded-detail">
              <div className="content-stretch flex gap-[1rem] items-center justify-center relative shrink-0 w-full flex-wrap">
                <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                  <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                    🙇‍♂️
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                  <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                    Minimal interruption
                  </p>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] text-black w-full">
                The plugin should be supporting the current design task rather than creating a completely separate workflow.
              </p>
            </div>
            <div className="bg-[#f9f9f9] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px p-[1.5rem] relative rounded-detail">
              <div className="content-stretch flex gap-[1rem] items-center justify-center relative shrink-0 w-full flex-wrap">
                <div className="bg-[#e9dbec] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[2rem]">
                  <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-[1rem]">
                    🎨
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
                  <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                    Immediate use
                  </p>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] text-black w-full">
                Choosing an illustration should lead directly into using it in the file.
              </p>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-center justify-center case-study-section relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-6 md:gap-[2rem] items-start leading-[normal] relative shrink-0 w-full">
            <h2 id="designing-the-experience" data-case-section="" tabIndex={-1} className="font-['Hanken_Grotesk:SemiBold'] font-semibold relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Designing the Experience
            </h2>
            <p className="font-['Hanken_Grotesk:Regular'] font-normal relative shrink-0 text-[#444] text-[1rem] w-full">{"The plugin window left little room for anything that competed with the illustrations. I gave the assets most of the space and made the supporting controls visually secondary. Familiar Figma conventions helped me avoid introducing another set of interactions for someone to learn before completing a small task."}</p>
          </div>
          <div className="case-study-image-pair case-study-image-pair--short content-stretch flex section-gap items-start relative shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
            <figure className="case-study-image-card case-study-image-card--media-only">
              <div className="case-study-image-card__media">
                <img loading="lazy" decoding="async" alt="Digi illustration assets open in Adobe Illustrator" src={imgImages} />
              </div>
            </figure>
            <figure className="case-study-image-card case-study-image-card--media-only">
              <div className="case-study-image-card__media">
                <img loading="lazy" decoding="async" alt="Digi SVG illustration source code open in Visual Studio Code" src="./assets/e53b6.png" />
              </div>
            </figure>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-start case-study-section relative shrink-0 w-full">
          <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full">
            <h2 id="key-design-decisions" data-case-section="" tabIndex={-1} className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] text-black w-full">
              Key Design Decisions
            </h2>
          </div>
          <div className="[word-break:break-word] content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              01
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Keep discovery visual
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[62.5rem] relative shrink-0 text-[1rem] text-black w-full">
                I treated browsing as a visual decision. Someone should be able to judge an illustration by seeing it in context instead of working through text navigation to find it.
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              02
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Keep the plugin intentionally small
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[62.5rem] relative shrink-0 text-[1rem] text-black w-full">{"Digi has a narrow role inside Figma. Once an illustration is in the file, the designer should be able to return to the rest of their work."}</p>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              03
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Reduce context switching
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[62.5rem] relative shrink-0 text-[1rem] text-black w-full">
                Keeping discovery in the file removes the round trip through a separate resource when an illustration is needed.
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              04
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Respect existing Figma conventions
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[62.5rem] relative shrink-0 text-[1rem] text-black w-full">{`Rather than inventing some new interaction pattern, I've designed it to be compatible with the environment that the designers are already working in.`}</p>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.75rem] tracking-[0.1rem] uppercase w-[2.5rem]">
              05
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[#0a0a0a] text-[1.125rem] w-full">
                Prioritize the asset, not the interface
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] max-w-[62.5rem] relative shrink-0 text-[1rem] text-black w-full">
                I kept the controls visually secondary so the illustrations could remain the first thing someone noticed.
              </p>
            </div>
          </div>
        </div>
        <div className="border-[#c4c4c4] border-solid border-t content-stretch flex flex-col section-gap items-start justify-center case-study-section relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-6 md:gap-[2rem] items-start relative shrink-0 w-full">
            <h2 className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#0a0a0a] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Reflection
            </h2>
            <div className="font-['Hanken_Grotesk:Regular'] font-normal leading-[0] relative shrink-0 text-[1rem] text-black w-full whitespace-pre-wrap">
              <p className="leading-[normal] mb-0">{"Digi made me pay attention to how little a useful tool should demand from someone. The measure I kept returning to was whether the plugin helped a designer complete the task and get back to work. Adding more options would not necessarily have improved that experience."}</p>
              <p className="leading-[normal] mb-0">​</p>
              <p className="leading-[normal]">Keeping the scope small gave me a clearer basis for deciding what belonged in the interface. Each addition had to justify the attention it would take from browsing the illustrations.</p>
            </div>
          </div>
          <img loading="lazy" decoding="async" alt="" src="./assets/optimized/slots/15163.webp" className="shrink-0 w-full h-auto block rounded-detail" />
        </div>
        <CaseDomainTransfer content={domainTransfer} />
      </div>
      <SiteFooter withCopyright={false} />
      <SiteCopyright />
    </div>
  );
}
