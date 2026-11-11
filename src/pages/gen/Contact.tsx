import SiteNav from '../../components/SiteNav'
import SiteFooter from '../../components/SiteFooter'
import { SiteCopyright } from '../../components/SiteFooter'

const assetPathPrefix = "./assets";
const imgIconMedium = `${assetPathPrefix}/08e51.svg`;
const imgIconLinkden = `${assetPathPrefix}/7f7c5.svg`;
const imgHeroSection = `${assetPathPrefix}/8459f.png`;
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

export default function Contact() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative size-full">
      <div className="content-stretch flex flex-col items-center justify-center overflow-clip px-6 py-8 md:p-10 lg:px-[40px] lg:py-[80px] relative shrink-0 w-full">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-white inset-0" />
          <img loading="lazy" decoding="async" alt="" className="absolute max-w-none object-cover opacity-80 size-full" src={imgHeroSection} />
        </div>
        <div className="content-stretch flex flex-col gap-6 md:gap-[60px] items-center justify-center relative shrink-0 w-full">
          <SiteNav variant="hero" />
          <div className="content-stretch flex flex-col gap-[14px] items-start max-w-[1000px] relative shrink-0 w-full">
            <div className="bg-white border border-[#c4c4c4] border-solid content-stretch flex items-center px-[12px] py-[6px] relative rounded-[8px] shrink-0">
              <p className="[word-break:break-word] capitalize font-['Hanken_Grotesk:Regular'] font-normal leading-[16px] relative shrink-0 text-[16px] text-black whitespace-nowrap">
                👋 Contact
              </p>
            </div>
            <div className="[word-break:break-word] bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col gap-[24px] items-start justify-center overflow-clip p-6 md:p-10 lg:p-[60px] relative rounded-[18px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] shrink-0 w-full">
              <p className="font-['Hanken_Grotesk:Medium'] font-medium leading-[normal] relative shrink-0 text-[#16150f] text-[34px] md:text-[44px] lg:text-[55px] ">{`Let's work together.`}</p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[32px] min-w-full relative shrink-0 text-[#444] text-[18px] md:text-[24px] w-[min-content]">
                I am always interested in hearing about new projects and opportunities. If you have a question, an idea you would like to share, or simply want to say hello, feel free to get in touch with me.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col items-center justify-center px-6 py-8 md:p-10 lg:px-[40px] lg:py-[80px] relative shrink-0 w-full">
        <div className="content-stretch flex w-full max-w-[800px] flex-col gap-6 md:gap-[32px] items-start relative shrink-0">
          <a href="mailto:isabelcsolisdesign@gmail.com" className="group transition-all duration-300 hover:-translate-y-1 hover:border-[#4a3aff]/40 hover:shadow-[0_14px_30px_rgba(74,58,255,0.12)] bg-white border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-end justify-center p-[32px] relative rounded-[16px] shrink-0 w-full max-sm:flex-wrap">
            <div className="bg-[#f3f5fd] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[50px]">
              <div className="relative shrink-0 size-[22px]">
                <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" height="22" src={img} width="22" />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                Email
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[16px] w-full">
                isabelcsolisdesign@gmail.com
              </p>
            </div>
          </a>
          <a href="https://www.linkedin.com/in/isabel-solis/" target="_blank" rel="noreferrer" className="group transition-all duration-300 hover:-translate-y-1 hover:border-[#4a3aff]/40 hover:shadow-[0_14px_30px_rgba(74,58,255,0.12)] bg-white border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-end justify-center p-[32px] relative rounded-[16px] shrink-0 w-full max-sm:flex-wrap">
            <div className="relative shrink-0 size-[50px]">
              <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgSocialIcons} />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                LinkedIn
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[16px] w-full">
                linkedin.com/in/isabel-solis
              </p>
            </div>
          </a>
          <a href="https://medium.com/@isolis" target="_blank" rel="noreferrer" className="group transition-all duration-300 hover:-translate-y-1 hover:border-[#4a3aff]/40 hover:shadow-[0_14px_30px_rgba(74,58,255,0.12)] bg-white border border-[#e6e6e6] border-solid content-stretch flex gap-[18px] items-end justify-center p-[32px] relative rounded-[16px] shrink-0 w-full max-sm:flex-wrap">
            <div className="relative shrink-0 size-[50px]">
              <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgSocialIcons1} />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                Medium
              </p>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[16px] w-full">
                medium.com/@isolis
              </p>
            </div>
          </a>
        </div>
      </div>
      <SiteFooter withCopyright={false} />
      <SiteCopyright />
    </div>
  );
}
