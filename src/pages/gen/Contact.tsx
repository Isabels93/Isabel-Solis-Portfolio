import { SOCIAL } from '../../components/SiteFooter'
import InteractiveDotPattern from '../../components/InteractiveDotPattern'
import SiteNav from '../../components/SiteNav'
import { Link } from '../../lib/router'
import SiteFooter from '../../components/SiteFooter'
import { SiteCopyright } from '../../components/SiteFooter'

const assetPathPrefix = "./assets";
const imgIconMedium = `${assetPathPrefix}/08e51.svg`;
const imgIconLinkden = `${assetPathPrefix}/7f7c5.svg`;
const img = `${assetPathPrefix}/7e284.png`;
const imgSocialIcons = `${assetPathPrefix}/71f35.svg`;
const imgSocialIcons1 = `${assetPathPrefix}/af402.svg`;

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

export default function Contact() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative size-full">
      <div className="dot-pattern-hero content-stretch flex flex-col items-center justify-center overflow-clip section-shell relative shrink-0 w-full">
        <InteractiveDotPattern />
        <div className="content-stretch flex flex-col section-gap items-center justify-center relative shrink-0 w-full">
          <SiteNav variant="hero" />
          <div className="content-stretch flex flex-col gap-[0.875rem] items-start hero-frame relative shrink-0 w-full">
            <div className="bg-white border border-[#c4c4c4] border-solid content-stretch flex items-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0">
              <p className="[word-break:break-word] capitalize font-['Hanken_Grotesk:Regular'] font-normal leading-[1rem] relative shrink-0 text-[1rem] text-black whitespace-nowrap">
                👋 Contact
              </p>
            </div>
            <div className="hero-card hero-card--padded [word-break:break-word] bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col gap-[1.5rem] items-start justify-center overflow-clip relative rounded-panel shadow-[0rem_0.0625rem_0.1875rem_0rem_rgba(0,0,0,0.1),0rem_0.0625rem_0.125rem_-0.0625rem_rgba(0,0,0,0.1)] shrink-0 w-full">
              <h1 className="site-display-title font-['Hanken_Grotesk:Medium'] font-medium leading-[normal] relative shrink-0 text-[#16150f]">{`Let's work together.`}</h1>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[2rem] min-w-full relative shrink-0 text-[#444] text-[1.125rem] md:text-[1.5rem] w-[min-content]">
                Have a project in mind? Tell me what you’re working on and where you could use another perspective. I’d be glad to hear from you.
              </p>
              <Link to="/recruiters" className="text-[1rem] font-medium text-[#4a3aff] underline underline-offset-4">Recruiting a designer? Get to know my work.</Link>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col items-center justify-center section-shell relative shrink-0 w-full">
        <div className="content-stretch flex w-full max-w-[50rem] flex-col gap-6 md:gap-[2rem] items-start relative shrink-0">
          <a href="mailto:isabelcsolisdesign@gmail.com" className="group transition-all duration-300 hover:-translate-y-1 hover:border-[#4a3aff]/40 hover:shadow-[0_0.875rem_1.875rem_rgba(74,58,255,0.12)] bg-white border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-end justify-center p-[2rem] relative rounded-panel shrink-0 w-full max-sm:flex-wrap">
            <div className="bg-[#f3f5fd] content-stretch flex items-center justify-center relative rounded-detail shrink-0 size-[3.125rem]">
              <div className="relative shrink-0 size-[1.375rem]">
                <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" height="22" src={img} width="22" />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[0.125rem] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                Email
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[1rem] w-full">
                isabelcsolisdesign@gmail.com
              </p>
            </div>
          </a>
          <a href="https://www.linkedin.com/in/isabel-solis/" target="_blank" rel="noreferrer" className="group transition-all duration-300 hover:-translate-y-1 hover:border-[#4a3aff]/40 hover:shadow-[0_0.875rem_1.875rem_rgba(74,58,255,0.12)] bg-white border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-end justify-center p-[2rem] relative rounded-panel shrink-0 w-full max-sm:flex-wrap">
            <div className="relative shrink-0 size-[3.125rem]">
              <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgSocialIcons} />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[0.125rem] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                LinkedIn
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[1rem] w-full">
                linkedin.com/in/isabel-solis
              </p>
            </div>
          </a>
          <a href="https://medium.com/@isolis" target="_blank" rel="noreferrer" className="group transition-all duration-300 hover:-translate-y-1 hover:border-[#4a3aff]/40 hover:shadow-[0_0.875rem_1.875rem_rgba(74,58,255,0.12)] bg-white border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-end justify-center p-[2rem] relative rounded-panel shrink-0 w-full max-sm:flex-wrap">
            <div className="relative shrink-0 size-[3.125rem]">
              <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgSocialIcons1} />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[0.375rem] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                Medium
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[1rem] w-full">
                medium.com/@isolis
              </p>
            </div>
          </a>
          <a href={SOCIAL.github} target="_blank" rel="noreferrer" className="group transition-all duration-300 hover:-translate-y-1 hover:border-[#4a3aff]/40 hover:shadow-[0_0.875rem_1.875rem_rgba(74,58,255,0.12)] bg-white border border-[#e6e6e6] border-solid content-stretch flex gap-[1.125rem] items-end justify-center p-[2rem] relative rounded-panel shrink-0 w-full max-sm:flex-wrap">
            <div className="bg-[#f3f5fd] flex items-center justify-center rounded-detail shrink-0 size-[3.125rem]">
              <img loading="lazy" decoding="async" alt="" src="./assets/github.svg" className="block size-[1.375rem]" width="22" height="22" />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[0.375rem] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">GitHub</p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[1rem] w-full">github.com/Isabels93</p>
            </div>
          </a>
        </div>
      </div>
      <SiteFooter withCopyright={false} />
      <SiteCopyright />
    </div>
  );
}
