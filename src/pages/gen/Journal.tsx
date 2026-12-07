import SiteNav from '../../components/SiteNav'
import { DotBackground, PageTag } from '../../components/ui'
import SiteFooter from '../../components/SiteFooter'
import { SiteCopyright } from '../../components/SiteFooter'
import AutoplayVideo from '../../components/AutoplayVideo'
import { PrimaryButton } from '../../components/ui'

const assetPathPrefix = "./assets";
const imgIconArrow = `${assetPathPrefix}/42be1.svg`;
const imgIconMedium = `${assetPathPrefix}/08e51.svg`;
const imgIconLinkden = `${assetPathPrefix}/7f7c5.svg`;
const imgIconsPortfolio = `${assetPathPrefix}/9ef4c.svg`;
const imgArrow = `${assetPathPrefix}/7056f.svg`;
const imgIcons = `${assetPathPrefix}/b3d13.svg`;
const imgSocialIcons = `${assetPathPrefix}/71f35.svg`;
const imgFigmaCommunity = `${assetPathPrefix}/figma-community.svg`;
const imgImages1 = `${assetPathPrefix}/18307.png`;
const imgImages2 = `${assetPathPrefix}/dae52.png`;
const imgImages3 = `${assetPathPrefix}/347dc.png`;
const imgContainer = `${assetPathPrefix}/8459f.png`;
const imgSocialIcons1 = `${assetPathPrefix}/af402.svg`;

const articleLinks = {
  chatgpt: 'https://medium.com/design-bootcamp/enhancing-design-thinking-workshops-with-chatgpt-a-new-era-of-collaborative-problem-solving-93ab8bc834cc',
  discovery: 'https://medium.com/design-bootcamp/using-teresa-torres-continuous-discovery-habits-in-my-ux-and-ui-design-process-9b19a5db0843',
  persuasive: 'https://medium.com/@isolis/persuasive-technology-the-good-the-bad-and-the-ugly-5402bb47c8f8',
  culture: 'https://medium.com/@isolis/bridging-global-divides-lessons-from-the-culture-map-by-erin-meyer-89eecab8ece7',
  crazy8: 'https://medium.com/design-bootcamp/how-to-conduct-a-virtual-crazy-8s-exercise-for-rapid-ideation-67d26c33efb0',
  neurodiversity: 'https://medium.com/@isolis/beyond-the-labels-challenging-stereotypes-of-neurodiversity-in-the-workplace-6ecef8acb695',
  storytelling: 'https://medium.com/design-bootcamp/storytelling-with-data-crafting-engaging-user-experiences-through-insightful-narratives-8268de964ee1',
} as const;

const socialLinks = {
  linkedin: 'https://www.linkedin.com/in/isabel-solis/',
  medium: 'https://medium.com/@isolis',
  figma: 'https://www.figma.com/@isabelsolis',
} as const;

type IconsProps = {
  className?: string;
  icon?: "Arrow" | "Medium" | "Linkden";
};

function Icons({ className, icon = "Linkden" }: IconsProps) {
  const isLinkden = icon === "Linkden";
  const isMedium = icon === "Medium";
  return (
    <div className={className || `relative ${isLinkden ? "size-[0.75rem]" : isMedium ? "h-[0.75rem] w-[0.9426875rem]" : "size-[1rem]"}`} id={isLinkden ? "node-1_98" : isMedium ? "node-1_96" : "node-1_88"}>
      {["Arrow", "Linkden"].includes(icon) && <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={isLinkden ? imgIconLinkden : imgIconArrow} />}
      {isMedium && (
        <div className="absolute inset-[0_-6.08%_0_0]">
          <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgIconMedium} />
        </div>
      )}
    </div>
  );
}

function IconsPortfolio({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[1rem]"}>
      <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPortfolio} />
    </div>
  );
}

function LinkIconsProperty23({ className }: { className?: string }) {
  return (
    <div className={className || "aspect-[6.75/6.75] relative w-[1rem]"}>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[calc(50%+0.03125rem)] size-[0.795375rem] top-[calc(50%-0.03125rem)]">
        <div className="flex-none rotate-46">
          <div className="relative size-[0.5625rem]">
            <div className="absolute inset-[-8.33%]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgArrow} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type FilterProps = {
  className?: string;
  type?: "Outline";
};

function Filter({ className, type = "Outline" }: FilterProps) {
  return (
    <div className={className || "border border-[#c4c4c4] border-solid content-stretch flex flex-col items-center justify-center px-[0.75rem] py-[0.375rem] relative rounded-detail"}>
      <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
        Filter Chip
      </p>
    </div>
  );
}

type CardsProps = {
  className?: string;
  type?: "Jornal-1" | "Social";
};

function Cards({ className, type = "Jornal-1" }: CardsProps) {
  const isJornal1 = type === "Jornal-1";
  const isSocial = type === "Social";
  return (
    <a
      href={isSocial ? socialLinks.linkedin : undefined}
      target={isSocial ? '_blank' : undefined}
      rel={isSocial ? 'noreferrer' : undefined}
      aria-label={isSocial ? 'Visit Isabel Solis on LinkedIn' : undefined}
      className={className || `bg-white border-[#e6e6e6] border-solid content-stretch flex relative rounded-detail ${isSocial ? "border flex-col gap-[1rem] items-start p-[1.5rem] w-[21.666rem]" : "border-b gap-6 md:gap-[2.5rem] items-center justify-center pr-[2.5rem] w-full max-w-[60.6875rem]"}`}
      id={isSocial ? "node-1_259" : "node-1_224"}
    >
      {isJornal1 && (
        <>
          <div className="h-[13.75rem] w-full md:h-auto md:self-stretch md:w-auto md:flex-[1_0_0] min-w-px relative rounded-t-[0.75rem] md:rounded-tr-none md:rounded-bl-[0.75rem] md:rounded-tl-[0.75rem] overflow-hidden">
            <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-bl-[0.75rem] rounded-tl-[0.75rem] size-full" src="./assets/journal/brain.jpg" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px relative">
            <div className="content-stretch flex gap-[0.625rem] items-center relative shrink-0 w-full">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.625rem] tracking-[0.125rem] uppercase whitespace-nowrap">
                Aug 2024
              </p>
              <div className="bg-[#444] relative rounded-detail shrink-0 size-[0.1875rem]" />
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.625rem] tracking-[0.125rem] uppercase whitespace-nowrap">
                7 min read
              </p>
            </div>
            <p className="[word-break:break-word] font-['Hanken_Grotesk:Medium'] font-medium leading-[2rem] relative shrink-0 text-[1.5rem] text-black w-full">
              The Hidden Cost of Skipping Discovery
            </p>
            <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] overflow-hidden relative shrink-0 text-[1rem] text-black text-ellipsis w-full">
              Design thinking workshops have long been a staple in the UX process, providing a structured approach to solving complex problems. However, as technology evolves, so do the tools we use to facilitate these sessions. Enter ChatGPT — a tool capable of enhancing collaboration, fostering creativity, and accelerating ideation in design thinking workshops.
            </p>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
              <div className="content-stretch flex gap-[1rem] items-start relative shrink-0 flex-wrap">
                <Filter className="border border-[#c4c4c4] border-solid content-stretch flex flex-col items-center justify-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0" />
                <Filter className="border border-[#c4c4c4] border-solid content-stretch flex flex-col items-center justify-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0" />
              </div>
              <div className="bg-[#e9dbec] content-stretch flex items-center justify-center p-[0.8125rem] relative rounded-detail shrink-0 size-[2rem]">
                <Icons className="relative shrink-0 size-[1rem]" icon="Arrow" />
              </div>
            </div>
          </div>
          <div className="absolute bg-black content-stretch flex gap-[0.75rem] items-center justify-center left-[1.25rem] px-[0.75rem] py-[0.375rem] rounded-detail top-[1.25rem]">
            <div className="h-[0.75rem] relative shrink-0 w-[0.9426875rem]">
              <div className="absolute inset-[0_-6.08%_0_0]">
                <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgIcons} />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-white whitespace-nowrap">
              Medium
            </p>
          </div>
        </>
      )}
      {isSocial && (
        <>
          <div className="relative shrink-0 size-[3.125rem]">
            <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgSocialIcons} />
          </div>
          <div className="content-stretch flex flex-col gap-[1rem] items-start relative shrink-0 w-full">
            <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
              LinkedIn
            </p>
          </div>
          <div className="content-stretch flex gap-[0.875rem] items-center justify-center relative shrink-0">
            <p className="[text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[1rem] text-black underline whitespace-nowrap">
              Link
            </p>
            <LinkIconsProperty23 className="relative shrink-0 size-[1rem]" />
          </div>
        </>
      )}
    </a>
  );
}

export default function Journal() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative size-full">
      <DotBackground className="flex w-full flex-col items-center section-gap section-shell">
        <SiteNav ollieMode="ask" />
        <div className="hero-frame relative flex flex-col items-start gap-[0.875rem]">
          <PageTag>📝 Journal</PageTag>
          <div className="hero-card journal-article-card group bg-white content-stretch flex w-full gap-6 md:gap-[2.5rem] items-center justify-center min-w-px pr-0 md:pr-[2.5rem] relative rounded-panel border border-[#e5e5e5] shadow-[0rem_0.0625rem_0.1875rem_0rem_rgba(0,0,0,0.1),0rem_0.0625rem_0.125rem_-0.0625rem_rgba(0,0,0,0.1)] max-md:flex-col max-md:items-stretch md:items-stretch">
            <div className="h-[13.75rem] w-full md:h-auto md:min-h-[18.75rem] md:w-auto md:flex-[1_0_0] min-w-px relative rounded-t-[0.75rem] md:rounded-tr-none md:rounded-bl-[0.75rem] md:rounded-tl-[0.75rem] overflow-hidden">
              <AutoplayVideo
                src="./assets/journal/chatgpt.mp4"
                poster="./assets/journal/brain.jpg"
                label="Enhancing Design Thinking Workshops with ChatGPT article preview"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start justify-center min-w-px relative p-6 pt-0 md:px-0 md:py-8">
              <div className="content-stretch flex gap-[0.625rem] items-center relative shrink-0 w-full">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.625rem] tracking-[0.125rem] uppercase whitespace-nowrap">
                  Sep 9, 2024
                </p>
                <div className="bg-[#444] relative rounded-detail shrink-0 size-[0.1875rem]" />
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.625rem] tracking-[0.125rem] uppercase whitespace-nowrap">
                  4 min read
                </p>
              </div>
              <h1 className="[word-break:break-word] font-['Hanken_Grotesk:Medium'] font-medium leading-[2rem] relative shrink-0 text-[1.5rem] text-black w-full">
                Enhancing Design Thinking Workshops with ChatGPT: A New Era of Collaborative Problem-Solving
              </h1>
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] overflow-hidden relative shrink-0 text-[1rem] text-black text-ellipsis w-full [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                Design thinking workshops have long been a staple in the UX process, providing a structured approach to solving complex problems. However, as technology evolves, so do the tools we use to facilitate these sessions. Enter ChatGPT — a tool capable of enhancing collaboration, fostering creativity, and accelerating ideation in design thinking workshops.
              </p>
              <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                <div className="content-stretch flex gap-[1rem] items-start relative shrink-0 flex-wrap">
                  <div className="border border-[#c4c4c4] border-solid content-stretch flex flex-col items-center justify-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
                      AI
                    </p>
                  </div>
                  <div className="border border-[#c4c4c4] border-solid content-stretch flex flex-col items-center justify-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
                      UX Research
                    </p>
                  </div>
                </div>
                <a
                  href={articleLinks.chatgpt}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Read Enhancing Design Thinking Workshops with ChatGPT on Medium"
                  className="journal-article-arrow bg-[#e9dbec] content-stretch flex items-center justify-center p-[0.8125rem] relative rounded-detail shrink-0 size-[2rem]"
                >
                  <Icons className="relative shrink-0 size-[1rem]" icon="Arrow" />
                </a>
              </div>
            </div>
            <div className="absolute bg-black content-stretch flex gap-[0.75rem] items-center justify-center left-[1.25rem] px-[0.75rem] py-[0.375rem] rounded-detail top-[1.25rem]">
              <div className="h-[0.75rem] relative shrink-0 w-[0.9426875rem]">
                <div className="absolute inset-[0_-6.08%_0_0]">
                  <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgIcons} />
                </div>
              </div>
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-white whitespace-nowrap">
                Medium
              </p>
            </div>
          </div>
        </div>
      </DotBackground>
      <div className="bg-white content-stretch flex flex-col items-start section-shell relative shrink-0 w-full">
        <div className="content-stretch flex flex-col section-gap items-center justify-center relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[0.75rem] items-start relative shrink-0 w-full">
            <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] text-black w-full">{`Ideas, Experiments & Things Worth Sharing`}</p>
          </div>
          <div className="journal-card-row grid w-full grid-cols-1 items-stretch gap-6 md:gap-[2rem] md:grid-cols-3">
            <div className="journal-article-card group bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-w-px relative rounded-detail">
              <div className="h-[18.75rem] relative rounded-tl-[0.75rem] rounded-tr-[0.75rem] shrink-0 w-full">
                <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-tl-[0.75rem] rounded-tr-[0.75rem] size-full" src={imgImages1} />
              </div>
              <div className="content-stretch flex flex-col gap-[1rem] items-start p-[1.125rem] relative shrink-0 w-full">
                <div className="content-stretch flex gap-[1rem] items-start relative shrink-0 flex-wrap">
                  <div className="border border-[#c4c4c4] border-solid content-stretch flex flex-col items-center justify-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
                      UX
                    </p>
                  </div>
                  <div className="border border-[#c4c4c4] border-solid content-stretch flex flex-col items-center justify-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
                      Research
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Medium'] font-medium leading-[2rem] min-w-full relative shrink-0 text-[1.5rem] text-black w-[min-content]">
                  Teresa Torres’ Continuous Discovery Habits
                </p>
                <div className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[0] min-w-full overflow-hidden relative shrink-0 text-[1rem] text-black text-ellipsis w-[min-content] whitespace-pre-wrap">
                  <p className="leading-[normal] mb-0">In the fast-paced world of product design, it’s not enough to rely solely on intuition or occasional user feedback. Teresa Torres’ Continuous Discovery Habits has been transformative in helping designers like me keep a pulse on what truly matters: understanding users’ evolving needs and integrating this knowledge into every phase of product development. Here’s how I integrate her habits into my UX and UI process to create impactful, user-centered designs.</p>
                  <p className="leading-[normal]">​</p>
                </div>
                <div className="border-[#e6e6e6] border-solid border-t content-stretch flex gap-[1.125rem] items-center pt-[0.75rem] relative shrink-0 w-full flex-wrap">
                  <div className="content-stretch flex flex-[1_0_0] gap-[0.625rem] items-center min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.625rem] tracking-[0.125rem] uppercase whitespace-nowrap">
                      Jan 2025
                    </p>
                    <div className="bg-[#444] relative rounded-detail shrink-0 size-[0.1875rem]" />
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.625rem] tracking-[0.125rem] uppercase whitespace-nowrap">
                      3 min read
                    </p>
                  </div>
                  <a
                    href={articleLinks.discovery}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Read Teresa Torres’ Continuous Discovery Habits on Medium"
                    className="journal-article-arrow bg-[#e9dbec] content-stretch flex items-center justify-center p-[0.8125rem] relative rounded-detail shrink-0 size-[2rem]"
                  >
                    <Icons className="relative shrink-0 size-[1rem]" icon="Arrow" />
                  </a>
                </div>
              </div>
              <div className="absolute bg-black content-stretch flex gap-[0.75rem] items-center justify-center left-[1.21875rem] px-[0.75rem] py-[0.375rem] rounded-detail top-[1.21875rem]">
                <div className="h-[0.75rem] relative shrink-0 w-[0.9426875rem]">
                  <div className="absolute inset-[0_-6.08%_0_0]">
                    <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgIcons} />
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-white whitespace-nowrap">
                  Medium
                </p>
              </div>
            </div>
            <div className="journal-article-card group bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-w-px relative rounded-detail">
              <div className="h-[18.75rem] relative overflow-hidden rounded-tl-[0.75rem] rounded-tr-[0.75rem] shrink-0 w-full">
                <AutoplayVideo
                  src="./assets/journal/persuasive-technology.mp4"
                  poster={imgImages2}
                  label="Persuasive Technology article preview"
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <div className="content-stretch flex flex-col gap-[1rem] items-start p-[1.125rem] relative shrink-0 w-full">
                <div className="content-stretch flex gap-[1rem] items-start relative shrink-0 flex-wrap">
                  <div className="border border-[#c4c4c4] border-solid content-stretch flex flex-col items-center justify-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
                      Psychology
                    </p>
                  </div>
                  <div className="border border-[#c4c4c4] border-solid content-stretch flex flex-col items-center justify-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
                      UX
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Medium'] font-medium leading-[2rem] min-w-full relative shrink-0 text-[1.5rem] text-black w-[min-content]">
                  Persuasive Technology: The Good, The Bad, and The Ugly
                </p>
                <div className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[0] min-w-full overflow-hidden relative shrink-0 text-[1rem] text-black text-ellipsis w-[min-content] whitespace-pre-wrap">
                  <p className="leading-[normal] mb-0">Many adults in the workforce are neurodiverse and often mask it. They fear social pressures, judgment, and the possibility of being fired due to their neurodiversity. Before we delve further into this issue, let’s discuss what neurodiversity is.</p>
                  <p className="leading-[normal]">​</p>
                </div>
                <div className="border-[#e6e6e6] border-solid border-t content-stretch flex gap-[1.125rem] items-center pt-[0.75rem] relative shrink-0 w-full flex-wrap">
                  <div className="content-stretch flex flex-[1_0_0] gap-[0.625rem] items-center min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.625rem] tracking-[0.125rem] uppercase whitespace-nowrap">
                      JaN 2025
                    </p>
                    <div className="bg-[#444] relative rounded-detail shrink-0 size-[0.1875rem]" />
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.625rem] tracking-[0.125rem] uppercase whitespace-nowrap">
                      4 min read
                    </p>
                  </div>
                  <a
                    href={articleLinks.persuasive}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Read Persuasive Technology: The Good, The Bad, and The Ugly on Medium"
                    className="journal-article-arrow bg-[#e9dbec] content-stretch flex items-center justify-center p-[0.8125rem] relative rounded-detail shrink-0 size-[2rem]"
                  >
                    <Icons className="relative shrink-0 size-[1rem]" icon="Arrow" />
                  </a>
                </div>
              </div>
              <div className="absolute bg-black content-stretch flex gap-[0.75rem] items-center justify-center left-[1.21875rem] px-[0.75rem] py-[0.375rem] rounded-detail top-[1.21875rem]">
                <div className="h-[0.75rem] relative shrink-0 w-[0.9426875rem]">
                  <div className="absolute inset-[0_-6.08%_0_0]">
                    <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgIcons} />
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-white whitespace-nowrap">
                  Medium
                </p>
              </div>
            </div>
            <div className="journal-article-card group bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-w-px relative rounded-detail">
              <div className="h-[18.75rem] relative rounded-tl-[0.75rem] rounded-tr-[0.75rem] shrink-0 w-full">
                <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-tl-[0.75rem] rounded-tr-[0.75rem] size-full" src={imgImages3} />
              </div>
              <div className="content-stretch flex flex-col gap-[1rem] items-start p-[1.125rem] relative shrink-0 w-full">
                <div className="content-stretch flex gap-[1rem] items-start relative shrink-0 flex-wrap">
                  <div className="border border-[#c4c4c4] border-solid content-stretch flex flex-col items-center justify-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
                      UX
                    </p>
                  </div>
                  <div className="border border-[#c4c4c4] border-solid content-stretch flex flex-col items-center justify-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
                      Research
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Medium'] font-medium leading-[2rem] min-w-full relative shrink-0 text-[1.5rem] text-black w-[min-content]">
                  Lessons from The Culture Map by Erin Meyer
                </p>
                <div className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[0] min-w-full overflow-hidden relative shrink-0 text-[1rem] text-black text-ellipsis w-[min-content] whitespace-pre-wrap">
                  <p className="leading-[normal] mb-0">In a world where businesses transcend borders and remote teams span continents, understanding cultural differences is more crucial than ever. Erin Meyer’s The Culture Map offers a powerful lens through which to decode the subtle (and sometimes not-so-subtle) nuances of cross-cultural communication. As someone who deeply values how design and communication shape experiences, I found Meyer’s insights particularly impactful for navigating international collaborations and fostering stronger connections.</p>
                  <p className="leading-[normal]">​</p>
                </div>
                <div className="border-[#e6e6e6] border-solid border-t content-stretch flex gap-[1.125rem] items-center pt-[0.75rem] relative shrink-0 w-full flex-wrap">
                  <div className="content-stretch flex flex-[1_0_0] gap-[0.625rem] items-center min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.625rem] tracking-[0.125rem] uppercase whitespace-nowrap">
                      Jan 2025
                    </p>
                    <div className="bg-[#444] relative rounded-detail shrink-0 size-[0.1875rem]" />
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.625rem] tracking-[0.125rem] uppercase whitespace-nowrap">
                      3 min read
                    </p>
                  </div>
                  <a
                    href={articleLinks.culture}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Read Lessons from The Culture Map by Erin Meyer on Medium"
                    className="journal-article-arrow bg-[#e9dbec] content-stretch flex items-center justify-center p-[0.8125rem] relative rounded-detail shrink-0 size-[2rem]"
                  >
                    <Icons className="relative shrink-0 size-[1rem]" icon="Arrow" />
                  </a>
                </div>
              </div>
              <div className="absolute bg-black content-stretch flex gap-[0.75rem] items-center justify-center left-[1.21875rem] px-[0.75rem] py-[0.375rem] rounded-detail top-[1.21875rem]">
                <div className="h-[0.75rem] relative shrink-0 w-[0.9426875rem]">
                  <div className="absolute inset-[0_-6.08%_0_0]">
                    <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgIcons} />
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-white whitespace-nowrap">
                  Medium
                </p>
              </div>
            </div>
          </div>
          <div className="journal-card-row grid w-full grid-cols-1 items-stretch gap-6 md:gap-[2rem] md:grid-cols-3">
            <div className="journal-article-card group bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-w-px relative rounded-detail">
              <div className="h-[18.75rem] relative rounded-tl-[0.75rem] rounded-tr-[0.75rem] shrink-0 w-full overflow-hidden">
                <AutoplayVideo
                  src="./assets/video/crazy8.mp4"
                  poster="./assets/journal/workshop.jpg"
                  label="Virtual Crazy 8s workshop article preview"
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <div className="content-stretch flex flex-col gap-[1rem] items-start p-[1.125rem] relative shrink-0 w-full">
                <div className="content-stretch flex gap-[1rem] items-start relative shrink-0 flex-wrap">
                  <div className="border border-[#c4c4c4] border-solid content-stretch flex flex-col items-center justify-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
                      UX
                    </p>
                  </div>
                  <div className="border border-[#c4c4c4] border-solid content-stretch flex flex-col items-center justify-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
                      Research
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Medium'] font-medium leading-[2rem] min-w-full relative shrink-0 text-[1.5rem] text-black w-[min-content]">{`How to Conduct a Virtual Workshop Crazy 8's Exercise`}</p>
                <div className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[0] min-w-full overflow-hidden relative shrink-0 text-[1rem] text-black text-ellipsis w-[min-content] whitespace-pre-wrap">
                  <p className="leading-[normal] mb-0">The Crazy 8s exercise is a powerful tool for generating a wide range of ideas in a short time. When conducted virtually, it can be just as effective with the right tools and setup. Here is a step-by-step guide on how to run a successful virtual Crazy 8s session.</p>
                  <p className="leading-[normal]">​</p>
                </div>
                <div className="border-[#e6e6e6] border-solid border-t content-stretch flex gap-[1.125rem] items-center pt-[0.75rem] relative shrink-0 w-full flex-wrap">
                  <div className="content-stretch flex flex-[1_0_0] gap-[0.625rem] items-center min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.625rem] tracking-[0.125rem] uppercase whitespace-nowrap">
                      Sep 22, 2024
                    </p>
                    <div className="bg-[#444] relative rounded-detail shrink-0 size-[0.1875rem]" />
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.625rem] tracking-[0.125rem] uppercase whitespace-nowrap">
                      3 min read
                    </p>
                  </div>
                  <a
                    href={articleLinks.crazy8}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Read How to Conduct a Virtual Workshop Crazy 8's Exercise on Medium"
                    className="journal-article-arrow bg-[#e9dbec] content-stretch flex items-center justify-center p-[0.8125rem] relative rounded-detail shrink-0 size-[2rem]"
                  >
                    <Icons className="relative shrink-0 size-[1rem]" icon="Arrow" />
                  </a>
                </div>
              </div>
              <div className="absolute bg-black content-stretch flex gap-[0.75rem] items-center justify-center left-[1.21875rem] px-[0.75rem] py-[0.375rem] rounded-detail top-[1.21875rem]">
                <div className="h-[0.75rem] relative shrink-0 w-[0.9426875rem]">
                  <div className="absolute inset-[0_-6.08%_0_0]">
                    <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgIcons} />
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-white whitespace-nowrap">
                  Medium
                </p>
              </div>
            </div>
            <div className="journal-article-card group bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-w-px relative rounded-detail">
              <div className="h-[18.75rem] relative rounded-tl-[0.75rem] rounded-tr-[0.75rem] shrink-0 w-full overflow-hidden">
                <AutoplayVideo
                  src="./assets/journal/neurodiversity.mp4"
                  poster="./assets/journal/neuro.jpg"
                  label="Neurodiversity in the workplace article preview"
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <div className="content-stretch flex flex-col gap-[1rem] items-start p-[1.125rem] relative shrink-0 w-full">
                <div className="content-stretch flex gap-[1rem] items-start relative shrink-0 flex-wrap">
                  <div className="border border-[#c4c4c4] border-solid content-stretch flex flex-col items-center justify-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
                      Psychology
                    </p>
                  </div>
                  <div className="border border-[#c4c4c4] border-solid content-stretch flex flex-col items-center justify-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
                      Corporate Culture
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Medium'] font-medium leading-[2rem] min-w-full relative shrink-0 text-[1.5rem] text-black w-[min-content]">
                  Challenging Stereotypes of Neurodiversity in the Workplace
                </p>
                <div className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[0] min-w-full overflow-hidden relative shrink-0 text-[1rem] text-black text-ellipsis w-[min-content] whitespace-pre-wrap">
                  <p className="leading-[normal] mb-0">Many adults in the workforce are neurodiverse and often mask it. They fear social pressures, judgment, and the possibility of being fired due to their neurodiversity. Before we delve further into this issue, let’s discuss what neurodiversity is.</p>
                  <p className="leading-[normal]">​</p>
                </div>
                <div className="border-[#e6e6e6] border-solid border-t content-stretch flex gap-[1.125rem] items-center pt-[0.75rem] relative shrink-0 w-full flex-wrap">
                  <div className="content-stretch flex flex-[1_0_0] gap-[0.625rem] items-center min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.625rem] tracking-[0.125rem] uppercase whitespace-nowrap">
                      Sep 9, 2024
                    </p>
                    <div className="bg-[#444] relative rounded-detail shrink-0 size-[0.1875rem]" />
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.625rem] tracking-[0.125rem] uppercase whitespace-nowrap">
                      3 min read
                    </p>
                  </div>
                  <a
                    href={articleLinks.neurodiversity}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Read Challenging Stereotypes of Neurodiversity in the Workplace on Medium"
                    className="journal-article-arrow bg-[#e9dbec] content-stretch flex items-center justify-center p-[0.8125rem] relative rounded-detail shrink-0 size-[2rem]"
                  >
                    <Icons className="relative shrink-0 size-[1rem]" icon="Arrow" />
                  </a>
                </div>
              </div>
              <div className="absolute bg-black content-stretch flex gap-[0.75rem] items-center justify-center left-[1.21875rem] px-[0.75rem] py-[0.375rem] rounded-detail top-[1.21875rem]">
                <div className="h-[0.75rem] relative shrink-0 w-[0.9426875rem]">
                  <div className="absolute inset-[0_-6.08%_0_0]">
                    <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgIcons} />
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-white whitespace-nowrap">
                  Medium
                </p>
              </div>
            </div>
            <div className="journal-article-card group bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-w-px relative rounded-detail">
              <div className="h-[18.75rem] relative rounded-tl-[0.75rem] rounded-tr-[0.75rem] shrink-0 w-full overflow-hidden">
                <AutoplayVideo
                  src="./assets/journal/storytelling.mp4"
                  poster="./assets/journal/narrative.jpg"
                  label="Storytelling with data article preview"
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <div className="content-stretch flex flex-col gap-[1rem] items-start p-[1.125rem] relative shrink-0 w-full">
                <div className="content-stretch flex gap-[1rem] items-start relative shrink-0 flex-wrap">
                  <div className="border border-[#c4c4c4] border-solid content-stretch flex flex-col items-center justify-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
                      UX
                    </p>
                  </div>
                  <div className="border border-[#c4c4c4] border-solid content-stretch flex flex-col items-center justify-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black w-full">
                      Storytelling
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Medium'] font-medium leading-[2rem] min-w-full relative shrink-0 text-[1.5rem] text-black w-[min-content]">
                  Engaging User Experiences through Insightful Narratives
                </p>
                <div className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[0] min-w-full overflow-hidden relative shrink-0 text-[1rem] text-black text-ellipsis w-[min-content] whitespace-pre-wrap">
                  <p className="leading-[normal] mb-0">Data is everywhere. It drives decisions, fuels innovations, and shapes user experiences across industries. However, the true value of data isn’t in its collection but in how it’s presented. By weaving data into stories, we can make complex information engaging, memorable, and actionable. We’ll explore how storytelling with data enhances UX design, turning raw numbers into powerful narratives that connect with users.</p>
                  <p className="leading-[normal]">​</p>
                </div>
                <div className="border-[#e6e6e6] border-solid border-t content-stretch flex gap-[1.125rem] items-center pt-[0.75rem] relative shrink-0 w-full flex-wrap">
                  <div className="content-stretch flex flex-[1_0_0] gap-[0.625rem] items-center min-w-px relative">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.625rem] tracking-[0.125rem] uppercase whitespace-nowrap">
                      Sep 9, 2024
                    </p>
                    <div className="bg-[#444] relative rounded-detail shrink-0 size-[0.1875rem]" />
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#444] text-[0.625rem] tracking-[0.125rem] uppercase whitespace-nowrap">
                      4 min read
                    </p>
                  </div>
                  <a
                    href={articleLinks.storytelling}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Read Engaging User Experiences through Insightful Narratives on Medium"
                    className="journal-article-arrow bg-[#e9dbec] content-stretch flex items-center justify-center p-[0.8125rem] relative rounded-detail shrink-0 size-[2rem]"
                  >
                    <Icons className="relative shrink-0 size-[1rem]" icon="Arrow" />
                  </a>
                </div>
              </div>
              <div className="absolute bg-black content-stretch flex gap-[0.75rem] items-center justify-center left-[1.21875rem] px-[0.75rem] py-[0.375rem] rounded-detail top-[1.21875rem]">
                <div className="h-[0.75rem] relative shrink-0 w-[0.9426875rem]">
                  <div className="absolute inset-[0_-6.08%_0_0]">
                    <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgIcons} />
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-white whitespace-nowrap">
                  Medium
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#f3f5fd] content-stretch flex flex-col items-start section-shell relative shrink-0 w-full">
        <div className="content-stretch flex flex-col section-gap items-center justify-center relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[0.75rem] items-start relative shrink-0 text-black w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[0.75rem] tracking-[0.1rem] uppercase w-full">
              Topics
            </p>
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Things I Tend to Think and Write About
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
            <div className="content-stretch flex gap-[1rem] items-center relative shrink-0 w-full flex-wrap">
              <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[1rem] py-[0.5rem] relative rounded-detail shrink-0">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[0.875rem] whitespace-nowrap">
                  📱Product Design
                </p>
              </div>
              <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[1rem] py-[0.5rem] relative rounded-detail shrink-0">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[0.875rem] whitespace-nowrap">
                  👩🏻‍💻 UX Design
                </p>
              </div>
              <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[1rem] py-[0.5rem] relative rounded-detail shrink-0">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[0.875rem] whitespace-nowrap">
                  🤖 AI + Design
                </p>
              </div>
              <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[1rem] py-[0.5rem] relative rounded-detail shrink-0">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[0.875rem] whitespace-nowrap">
                  ⚙️ Design Systems
                </p>
              </div>
              <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[1rem] py-[0.5rem] relative rounded-detail shrink-0">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[0.875rem] whitespace-nowrap">
                  🧠 Psychology
                </p>
              </div>
              <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[1rem] py-[0.5rem] relative rounded-detail shrink-0">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[0.875rem] whitespace-nowrap">
                  ♿️ Accessibility
                </p>
              </div>
              <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[1rem] py-[0.5rem] relative rounded-detail shrink-0">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[0.875rem] whitespace-nowrap">
                  🤝 Collaboration
                </p>
              </div>
              <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[1rem] py-[0.5rem] relative rounded-detail shrink-0">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[0.875rem] whitespace-nowrap">
                  🎨 UI Design
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col items-start section-shell relative shrink-0 w-full">
        <div className="content-stretch flex flex-col section-gap items-center justify-center relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[0.75rem] items-start relative shrink-0 w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#6b6a62] text-[0.75rem] tracking-[0.1rem] uppercase w-full">
              MORE FROM ME
            </p>
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] text-black w-full">
              Writing, Projects, and Design Experiments
            </p>
          </div>
          <div className="content-stretch flex gap-[1.5rem] items-start relative shrink-0 w-full max-md:flex-col max-md:items-stretch flex-wrap">
            <Cards className="bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px p-[1.5rem] relative rounded-detail" type="Social" />
            <a href={socialLinks.medium} target="_blank" rel="noreferrer" aria-label="Visit Isabel Solis on Medium" className="bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px p-[1.5rem] relative rounded-detail">
              <div className="relative shrink-0 size-[3.125rem]">
                <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgSocialIcons1} />
              </div>
              <div className="content-stretch flex flex-col gap-[1rem] items-start relative shrink-0 w-full">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                  Medium
                </p>
              </div>
              <div className="content-stretch flex gap-[0.875rem] items-center justify-center relative shrink-0">
                <p className="[text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[1rem] text-black underline whitespace-nowrap">
                  Link
                </p>
                <LinkIconsProperty23 className="relative shrink-0 size-[1rem]" />
              </div>
            </a>
            <a href={socialLinks.figma} target="_blank" rel="noreferrer" aria-label="Visit Isabel Solis on Figma Community" className="bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[1rem] items-start min-w-px p-[1.5rem] relative rounded-detail">
              <div className="bg-[#a259ff] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[3.125rem]">
                <img loading="lazy" decoding="async" alt="" className="block h-[1.5rem] w-[0.961625rem] max-w-none" src={imgFigmaCommunity} />
              </div>
              <div className="content-stretch flex flex-col gap-[1rem] items-start relative shrink-0 w-full">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                  Figma Community
                </p>
              </div>
              <div className="content-stretch flex gap-[0.875rem] items-center justify-center relative shrink-0">
                <p className="[text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[1rem] text-black underline whitespace-nowrap">
                  Link
                </p>
                <LinkIconsProperty23 className="relative shrink-0 size-[1rem]" />
              </div>
            </a>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col items-start section-shell relative shrink-0 w-full">
        <div className="content-stretch flex flex-col items-end justify-center p-6 md:p-10 lg:p-[3.75rem] relative rounded-panel shrink-0 w-full">
          <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover opacity-80 pointer-events-none rounded-panel size-full" src={imgContainer} />
          <div className="content-stretch flex flex-col gap-[1rem] items-start relative shrink-0 w-full">
            <div className="bg-white border border-[#c4c4c4] border-solid content-stretch flex gap-[0.5rem] items-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0">
              <IconsPortfolio className="relative shrink-0 size-[1rem]" />
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[1rem] text-black whitespace-nowrap">
                Portfolio
              </p>
            </div>
            <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col gap-[1.5rem] items-center justify-center overflow-clip p-6 md:p-10 lg:p-[3.75rem] relative rounded-panel shadow-[0rem_0.0625rem_0.1875rem_0rem_rgba(0,0,0,0.1),0rem_0.0625rem_0.125rem_-0.0625rem_rgba(0,0,0,0.1)] shrink-0 w-full">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[#16150f] text-[2rem] md:text-[2.5rem] lg:text-[3rem] text-center w-full">
                Design in practice
              </p>
              <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[2rem] relative shrink-0 text-[#2a2a28] text-[1.5rem] text-center w-full">
                Projects that show how I turn complex problems into thoughtful experiences.
              </p>
              <PrimaryButton to="/portfolio" className="design-in-practice-cta">View Work</PrimaryButton>
            </div>
          </div>
        </div>
      </div>
      <SiteFooter withCopyright={false} />
      <SiteCopyright />
    </div>
  );
}
