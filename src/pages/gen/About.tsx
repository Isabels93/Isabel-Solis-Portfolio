import SiteNav from '../../components/SiteNav'
import SiteFooter from '../../components/SiteFooter'
import { SiteCopyright } from '../../components/SiteFooter'
import AutoplayVideo from '../../components/AutoplayVideo'

const assetPathPrefix = "./assets";
const imgIconMedium = `${assetPathPrefix}/08e51.svg`;
const imgIconLinkden = `${assetPathPrefix}/7f7c5.svg`;
const imgHeroSection = `${assetPathPrefix}/8459f.png`;
const imgImages = `${assetPathPrefix}/fbf7e.png`;
const imgRectangle548 = `${assetPathPrefix}/29abb.png`;
const imgIcons = `${assetPathPrefix}/f1051.svg`;
const imgIcons1 = `${assetPathPrefix}/57606.svg`;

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
  type?: "Filled" | "Circle Button";
};

function Button({ className, type = "Filled" }: ButtonProps) {
  const isCircleButton = type === "Circle Button";
  return (
    <div className={className || `content-stretch flex items-center justify-center relative rounded-[100px] ${isCircleButton ? "bg-white border border-[#ebebeb] border-solid p-[12px] size-[42px]" : "bg-[#4a3aff] p-[14px] w-[150px]"}`} id={isCircleButton ? "node-1_115" : "node-1_109"}>
      {type === "Filled" && (
        <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap">
          Button
        </p>
      )}
      {isCircleButton && <Icons className="h-[12px] relative shrink-0 w-[15.083px]" icon="Medium" />}
    </div>
  );
}

export default function AboutMe() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative size-full">
      <div className="content-stretch flex flex-col gap-[60px] lg:gap-[80px] items-center justify-center overflow-clip p-5 md:p-10 lg:px-[40px] lg:py-[80px] relative shrink-0 w-full">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-white inset-0" />
          <img loading="lazy" decoding="async" alt="" className="absolute max-w-none object-cover opacity-80 size-full" src={imgHeroSection} />
        </div>
        <SiteNav variant="hero" ollieMode="ask" />
        <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[14px] items-start max-w-[1000px] relative shrink-0 w-full">
            <div className="bg-white border border-[#c4c4c4] border-solid content-stretch flex items-center px-[12px] py-[6px] relative rounded-[8px] shrink-0">
              <p className="[word-break:break-word] capitalize font-['Hanken_Grotesk:Regular'] font-normal leading-[16px] relative shrink-0 text-[16px] text-black whitespace-nowrap">
                👩🏻 About Me
              </p>
            </div>
            <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex gap-[60px] items-center justify-center overflow-clip p-6 md:p-10 lg:p-[60px] relative rounded-[18px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
              <div className="relative shrink-0 size-[120px] md:size-[150px]">
                <div className="absolute inset-[-4%_-6%_-8%_-6%]">
                  <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" height="224" src={imgImages} width="224" />
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative">
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 text-[#2a2a28] w-full">
                  <p className="font-['Hanken_Grotesk:Medium'] font-medium leading-[normal] relative shrink-0 text-[34px] md:text-[44px] lg:text-[55px] w-full">
                    Isabel Solis
                  </p>
                  <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[32px] relative shrink-0 text-[24px] w-full">{`Senior Product Designer `}</p>
                </div>
                <div className="content-stretch flex gap-[14px] items-center relative shrink-0 w-full">
                  <div className="bg-white border border-[#ebebeb] border-solid content-stretch flex items-center justify-center p-[12px] relative rounded-[100px] shrink-0 size-[42px]">
                    <div className="relative shrink-0 size-[12px]">
                      <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcons} />
                    </div>
                  </div>
                  <Button className="bg-white border border-[#ebebeb] border-solid content-stretch flex items-center justify-center p-[12px] relative rounded-[100px] shrink-0 size-[42px]" type="Circle Button" />
                  <div className="bg-white border border-[#ebebeb] border-solid content-stretch flex items-center justify-center p-[12px] relative rounded-[100px] shrink-0 size-[42px]">
                    <div className="h-[12px] relative shrink-0 w-[7.693px]">
                      <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcons1} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex gap-[100px] items-center p-5 md:p-10 lg:px-[40px] lg:py-[80px] relative shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start min-w-px relative">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
            <p className="[word-break:break-word] font-['Hanken_Grotesk:Medium'] font-medium leading-[normal] relative shrink-0 text-[32px] text-black w-full whitespace-pre-wrap">
              {`Designing with intention, `}
              <br aria-hidden />
              not just intuition.
            </p>
          </div>
          <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] min-w-full relative shrink-0 text-[#444] text-[16px] w-[min-content]">{`I'm a Senior Product Designer who has more than 10 years' experience in converting complex systems into products that people can understand and use. I perform best in the area where user needs, business objectives, and technical limitations meet—since the solution is generally not clear at first.`}</p>
          <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] min-w-full relative shrink-0 text-[#444] text-[16px] w-[min-content]">
            My experience includes work in the fields of health, real estate, membership, financial services, and various other complex digital products. I enjoy getting right to the heart of the problem, asking better questions, and combining research, product thinking, and design together before moving on to the interface.
          </p>
          <div className="bg-[#4a3aff] content-stretch flex items-center justify-center p-[14px] relative rounded-[100px] shrink-0 w-[150px]">
            <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap">
              View Work
            </p>
          </div>
        </div>
        <div className="[word-break:break-word] bg-[#f3f5fd] border border-[#e5e5e5] border-solid content-stretch flex flex-[213.664_0_0] flex-col gap-[32px] items-start max-w-[500px] min-w-px p-5 md:p-8 lg:p-[40px] relative rounded-[20px]">
          <p className="font-['Hanken_Grotesk:Medium'] font-medium leading-[32px] relative shrink-0 text-[24px] text-black w-full">
            Quick facts
          </p>
          <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
            <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black whitespace-nowrap">
              📍
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] min-w-full relative shrink-0 text-[#444] text-[14px] w-[min-content]">
                Based in
              </p>
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black whitespace-nowrap">
                Dallas-Fort Worth, TX
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
            <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black whitespace-nowrap">
              🎓
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[14px] w-full">
                Education
              </p>
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                BFA Graphic Design
                <br aria-hidden />
                Masters UX Experience Design
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full">
            <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black whitespace-nowrap">
              ⏱️
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[14px] w-full">
                Experience
              </p>
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                10+ years
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col items-start p-5 md:p-10 lg:px-[40px] lg:py-[80px] relative shrink-0 w-full">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[60px] items-start relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0 text-black w-full">
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[26px] md:text-[32px] lg:text-[36px] w-full">
              What I Bring to the Table
            </p>
            <p className="font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">
              Success comes from blending product thinking, research, design, and the curiosity to keep asking why.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full">
            <div className="content-stretch flex gap-[40px] items-center justify-center relative shrink-0 w-full max-md:flex-col max-md:items-stretch">
              <div className="bg-[#f3f5fd] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px p-[28px] relative rounded-[16px]">
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                  Product strategy
                </p>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[14px] w-full">{`Linking in the user's needs, business objectives, and technical limitations.`}</p>
              </div>
              <div className="bg-[#f3f5fd] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px p-[28px] relative rounded-[16px]">
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                  UX research
                </p>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[14px] w-full">
                  Using research and testing to turn assumptions into solid evidence.
                </p>
              </div>
              <div className="bg-[#f3f5fd] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px p-[28px] relative rounded-[16px]">
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                  Interaction design
                </p>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[14px] w-full">
                  Analyze user interactions to identify problems and roadblocks.
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[40px] items-center justify-center relative shrink-0 w-full max-md:flex-col max-md:items-stretch">
              <div className="bg-[#f3f5fd] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px p-[28px] relative rounded-[16px]">
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                  Systems thinking
                </p>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[14px] w-full">
                  Creating design patterns that function well beyond a single screen or feature.
                </p>
              </div>
              <div className="bg-[#f3f5fd] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px p-[28px] relative rounded-[16px]">
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                  Collaboration
                </p>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[14px] w-full">
                  I work closely with the product, engineering, and content teams, as well as other key stakeholders.
                </p>
              </div>
              <div className="bg-[#f3f5fd] border border-[#e6e6e6] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px p-[28px] relative rounded-[16px]">
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-black w-full">
                  Prototyping + AI
                </p>
                <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[14px] w-full">
                  Making ideas concrete from the beginning so that teams can learn before actually building them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-black content-stretch flex flex-col items-start p-5 md:p-10 lg:px-[40px] lg:py-[80px] relative shrink-0 w-full">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[60px] items-start relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 text-white w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] tracking-[1.6px] uppercase w-full">
              Design Philosophy
            </p>
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[26px] md:text-[32px] lg:text-[36px] w-full">
              How I think about design
            </p>
          </div>
          <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full flex-wrap">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] min-h-[150px] items-start min-w-px relative rounded-[16px]">
              <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full">
                <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#c4c4c4] text-[12px] tracking-[1.6px] uppercase w-full">
                  01
                </p>
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-white w-full">
                  Start with the problem, not the screen.
                </p>
              </div>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-white w-full">
                Before I start designing an interface, I try to understand what a user wants to achieve, what obstacles they face, and why finding a solution matters.
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] min-h-[150px] items-start min-w-px relative rounded-[16px]">
              <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full">
                <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#c4c4c4] text-[12px] tracking-[1.6px] uppercase w-full">
                  02
                </p>
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-white w-full">
                  Make the complex feel obvious.
                </p>
              </div>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-white w-full">
                I look for patterns in the chaos and work to simplify, organize, and clarify things until they feel natural.
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] min-h-[150px] items-start min-w-px relative rounded-[16px]">
              <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full">
                <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[#c4c4c4] text-[12px] tracking-[1.6px] uppercase w-full">
                  03
                </p>
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[26px] relative shrink-0 text-[18px] text-white w-full">
                  Design is a team sport.
                </p>
              </div>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-white w-full">
                The best results are achieved when shared context is taken into account; I involve people at an early stage so that they understand the decisions, not merely hand them the work over.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col items-start p-5 md:p-10 lg:px-[40px] lg:py-[80px] relative shrink-0 w-full">
        <div className="content-stretch flex flex-col gap-[60px] items-center justify-center relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start relative shrink-0 text-black w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[16px] relative shrink-0 text-[12px] tracking-[1.6px] uppercase w-full">
              Toolkit
            </p>
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[26px] md:text-[32px] lg:text-[36px] w-full">
              Tools change. The way I solve problems doesn’t.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
            <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full flex-wrap">
              <div className="bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-col items-start px-[16px] py-[8px] relative rounded-[16777200px] shrink-0">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-black whitespace-nowrap">
                  ✴️ Claude
                </p>
              </div>
              <div className="bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-col items-start px-[16px] py-[8px] relative rounded-[16777200px] shrink-0">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-black whitespace-nowrap">
                  ✏️ Figma
                </p>
              </div>
              <div className="bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-col items-start px-[16px] py-[8px] relative rounded-[16777200px] shrink-0">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-black whitespace-nowrap">
                  📋 Miro
                </p>
              </div>
              <div className="bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-col items-start px-[16px] py-[8px] relative rounded-[16777200px] shrink-0">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-black whitespace-nowrap">
                  👾 Github
                </p>
              </div>
              <div className="bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-col items-start px-[16px] py-[8px] relative rounded-[16777200px] shrink-0">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-black whitespace-nowrap">
                  📝 User Testing
                </p>
              </div>
              <div className="bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-col items-start px-[16px] py-[8px] relative rounded-[16777200px] shrink-0">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-black whitespace-nowrap">{`</> HTML/CSS`}</p>
              </div>
              <div className="bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-col items-start px-[16px] py-[8px] relative rounded-[16777200px] shrink-0">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-black whitespace-nowrap">
                  💻 Prototyping
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full flex-wrap">
              <div className="bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-col items-start px-[16px] py-[8px] relative rounded-[16777200px] shrink-0">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-black whitespace-nowrap">
                  🎨 Design Systems
                </p>
              </div>
              <div className="bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-col items-start px-[16px] py-[8px] relative rounded-[16777200px] shrink-0">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-black whitespace-nowrap">
                  🖥️ Webflow
                </p>
              </div>
              <div className="bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-col items-start px-[16px] py-[8px] relative rounded-[16777200px] shrink-0">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-black whitespace-nowrap">{`</> Java Script`}</p>
              </div>
              <div className="bg-white border border-[#e6e6e6] border-solid content-stretch flex flex-col items-start px-[16px] py-[8px] relative rounded-[16777200px] shrink-0">
                <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-black whitespace-nowrap">
                  🤖 ChatGPT
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#f3f5fd] content-stretch flex flex-col items-start p-5 md:p-10 lg:px-[40px] lg:py-[80px] relative shrink-0 w-full">
        <div className="content-stretch flex flex-col min-h-[399px] lg:h-[399px] items-center justify-center p-6 md:p-10 lg:p-[60px] relative rounded-[24px] shrink-0 w-full">
          <div className="content-stretch flex gap-[60px] items-center justify-center relative shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
            <div className="content-stretch flex items-center justify-center relative shrink-0 max-md:origin-top max-md:scale-[0.78] max-md:-mb-12 max-md:self-center">
              <div className="flex h-[272.428px] items-center justify-center mr-[-64px] relative shrink-0 w-[250.051px]">
                <div className="flex-none rotate-[-14.05deg]">
                  <div className="border-12 border-solid border-white h-[230.769px] relative rounded-[24px] w-[200px]">
                    <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[24px] size-full" src={imgRectangle548} />
                  </div>
                </div>
              </div>
              <div className="flex h-[269.413px] items-center justify-center relative shrink-0 w-[246.243px]">
                <div className="flex-none rotate-[12.83deg]">
                  <div className="border-12 border-solid border-white h-[230.769px] overflow-hidden relative rounded-[24px] w-[200px]">
                    <AutoplayVideo
                      src="./assets/video/about-ollie.mp4"
                      poster="./assets/about-ollie-photo.png"
                      label="Ollie outside of work"
                      className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] min-w-full relative shrink-0 text-[#16150f] text-[26px] md:text-[32px] lg:text-[36px] w-[min-content]">
                Outside of work
              </p>
              <p className="[word-break:break-word] font-['Inter'] font-normal leading-[30.6px] min-w-full not-italic relative shrink-0 text-[#444] text-[18px] w-[min-content]">{`When I'm not designing, you'll find me at a coffee shop with a good book, or taking long walks with my dog. I believe the best creative work comes from a full life — one with curiosity, rest, and the occasional terrible reality TV show.`}</p>
              <div className="content-stretch flex flex-col gap-[18px] items-start relative shrink-0">
                <div className="content-stretch flex gap-[18px] items-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[16px] py-[8px] relative rounded-[16777200px] shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[14px] whitespace-nowrap">
                      🐕 Dogs
                    </p>
                  </div>
                  <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[16px] py-[8px] relative rounded-[16777200px] shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[14px] whitespace-nowrap">
                      ☕️ Coffee
                    </p>
                  </div>
                  <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[16px] py-[8px] relative rounded-[16777200px] shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[14px] whitespace-nowrap">
                      🎨 Painting
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex gap-[18px] items-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[16px] py-[8px] relative rounded-[16777200px] shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[14px] whitespace-nowrap">
                      🥾 Hiking
                    </p>
                  </div>
                  <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[16px] py-[8px] relative rounded-[16777200px] shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[14px] whitespace-nowrap">
                      🌮 Foodie
                    </p>
                  </div>
                  <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[16px] py-[8px] relative rounded-[16777200px] shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[14px] whitespace-nowrap">
                      ✍🏽 Illustrations
                    </p>
                  </div>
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
