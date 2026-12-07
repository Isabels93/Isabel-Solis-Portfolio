import SiteNav from '../../components/SiteNav'
import SiteFooter, { SocialButtons } from '../../components/SiteFooter'
import { SiteCopyright } from '../../components/SiteFooter'
import AutoplayVideo from '../../components/AutoplayVideo'
import { PrimaryButton } from '../../components/ui'
import { Link } from '../../lib/router'
import approaches from '../../data/approach-index.json'
import toolkit from '../../data/toolkit-index.json'

const assetPathPrefix = "./assets";
const imgHeroSection = `${assetPathPrefix}/8459f.png`;
const imgImages = `${assetPathPrefix}/fbf7e.png`;
const imgRectangle548 = `${assetPathPrefix}/29abb.png`;

export default function AboutMe() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative size-full">
      <div className="flex w-full flex-col items-center gap-6 overflow-clip section-shell relative md:gap-10 lg:gap-[3.75rem]">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-white inset-0" />
          <img loading="lazy" decoding="async" alt="" className="absolute max-w-none object-cover opacity-80 size-full" src={imgHeroSection} />
        </div>
        <SiteNav variant="hero" ollieMode="ask" />
        <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full">
          <div className="hero-frame flex w-full flex-col items-start gap-[0.875rem]">
            <div className="bg-white border border-[#c4c4c4] border-solid content-stretch flex items-center px-[0.75rem] py-[0.375rem] relative rounded-detail shrink-0">
              <p className="[word-break:break-word] capitalize font-['Hanken_Grotesk:Regular'] font-normal leading-[1rem] relative shrink-0 text-[1rem] text-black whitespace-nowrap">
                👩🏻 About Me
              </p>
            </div>
            <div className="hero-card hero-card--padded flex w-full flex-col items-start gap-[1.125rem] rounded-panel border border-[#e5e5e5] bg-white shadow-[0rem_0.0625rem_0.1875rem_0rem_rgba(0,0,0,0.1),0rem_0.0625rem_0.125rem_-0.0625rem_rgba(0,0,0,0.1)] md:flex-row md:items-center md:gap-10 lg:gap-[3.75rem]">
              <div className="relative shrink-0 size-[7.5rem] md:size-[9.375rem] lg:size-[12.5rem]">
                <div className="absolute inset-[-6.67%_-10%_-13.33%_-10%] md:inset-[-4%_-6%_-8%_-6%]">
                  <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" height="224" src={imgImages} width="224" />
                </div>
              </div>
              <div className="flex w-full min-w-0 flex-col items-start gap-[1.125rem] md:flex-1 md:gap-6">
                <h1 className="font-['Hanken_Grotesk:SemiBold'] text-[1.875rem] leading-[2.625rem] font-semibold lg:text-[3rem] lg:leading-normal">
                  Isabel Solis
                </h1>
                <p className="font-['Hanken_Grotesk:Regular'] text-[0.875rem] leading-[normal] md:text-[1rem]">
                  Hi! I’m a Product Design Leader who combines human-centered design, business strategy, and technology to turn complex challenges into meaningful, scalable digital experiences.
                </p>
                <SocialButtons />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex section-gap items-center section-shell relative shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-6 md:gap-[2rem] items-start min-w-px relative">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
            <p className="[word-break:break-word] font-['Hanken_Grotesk:Medium'] font-medium leading-[normal] relative shrink-0 text-[2rem] text-black w-full whitespace-pre-wrap">
              {`Designing with intention, `}
              <br aria-hidden />
              not just intuition.
            </p>
          </div>
          <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] min-w-full relative shrink-0 text-[#444] text-[1rem] w-[min-content]">{`I'm a Product Design Leader who has more than 10 years' experience in converting complex systems into products that people can understand and use. I perform best in the area where user needs, business objectives, and technical limitations meet—since the solution is generally not clear at first.`}</p>
          <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] min-w-full relative shrink-0 text-[#444] text-[1rem] w-[min-content]">
            My experience includes work in the fields of health, real estate, membership, financial services, and various other complex digital products. I enjoy getting right to the heart of the problem, asking better questions, and combining research, product thinking, and design together before moving on to the interface.
          </p>
          <PrimaryButton to="/portfolio">View Work</PrimaryButton>
        </div>
        <div className="[word-break:break-word] bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-[213.664_0_0] flex-col gap-6 md:gap-[2rem] items-start max-w-[31.25rem] min-w-px px-6 py-8 md:p-8 lg:p-[2.5rem] relative rounded-panel">
          <p className="font-['Hanken_Grotesk:Medium'] font-medium leading-[2rem] relative shrink-0 text-[1.5rem] text-black w-full">
            Quick facts
          </p>
          <div className="content-stretch flex gap-[0.75rem] items-start relative shrink-0 w-full">
            <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black whitespace-nowrap">
              📍
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] min-w-full relative shrink-0 text-[#444] text-[0.875rem] w-[min-content]">
                Based in
              </p>
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black">
                Dallas-Fort Worth, TX
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[0.75rem] items-start relative shrink-0 w-full">
            <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black whitespace-nowrap">
              🎓
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[0.875rem] w-full">
                Education
              </p>
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                BFA Graphic Design
                <br aria-hidden />
                Masters UX Experience Design
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[0.75rem] items-start relative shrink-0 w-full">
            <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black whitespace-nowrap">
              ⏱️
            </p>
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#444] text-[0.875rem] w-full">
                Experience
              </p>
              <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-black w-full">
                10+ years
              </p>
            </div>
          </div>
        </div>
      </div>
      <div id="design-approach" className="bg-white content-stretch flex flex-col items-start section-shell relative shrink-0 w-full">
        <div className="[word-break:break-word] content-stretch flex flex-col section-gap items-start relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[0.875rem] items-start relative shrink-0 text-black w-full">
            <h2 className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              What I Bring to the Table
            </h2>
            <p className="font-['Manrope:Regular'] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] w-full">
              Success comes from blending product thinking, research, design, and the curiosity to keep asking why.
            </p>
          </div>
          <div className="grid w-full grid-cols-1 items-stretch gap-6 md:grid-cols-3 md:gap-10">
            {approaches.map(approach => <Link
              key={approach.slug}
              to={`/about/${approach.slug}`}
              className="group flex min-w-0 flex-col items-start gap-[0.75rem] rounded-panel border border-[#e6e6e6] bg-white p-[1.75rem] transition-[border-color,box-shadow] duration-200 hover:border-[#4a3aff] hover:shadow-[var(--site-hover-shadow)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a3aff]"
            >
              <h3 className="w-full font-['Hanken_Grotesk:Bold'] text-[1.125rem] leading-[1.625rem] font-bold group-hover:underline underline-offset-4">{approach.label}</h3>
              <p className="w-full font-['Hanken_Grotesk:Regular'] text-[0.875rem] leading-[normal]">{approach.cardText}</p>
            </Link>)}
          </div>
        </div>
      </div>
      <div className="bg-black content-stretch flex flex-col items-start section-shell relative shrink-0 w-full">
        <div className="[word-break:break-word] content-stretch flex flex-col section-gap items-start relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[0.75rem] items-start relative shrink-0 text-white w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[0.75rem] tracking-[0.1rem] uppercase w-full">
              Design Philosophy
            </p>
            <p className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[1.625rem] text-white md:text-[2rem] lg:text-[2.25rem] w-full">
              How I think about design
            </p>
          </div>
          <div className="content-stretch flex gap-6 md:gap-[2rem] items-start relative shrink-0 w-full flex-wrap max-md:flex-col max-md:items-stretch">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] min-h-[9.375rem] items-start min-w-px relative rounded-panel">
              <div className="content-stretch flex flex-col gap-[0.375rem] items-start relative shrink-0 w-full">
                <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#c4c4c4] text-[0.75rem] tracking-[0.1rem] uppercase w-full">
                  01
                </p>
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-white w-full">
                  Start with the problem, not the screen.
                </p>
              </div>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[0.875rem] text-white w-full">
                Before I start designing an interface, I try to understand what a user wants to achieve, what obstacles they face, and why finding a solution matters.
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] min-h-[9.375rem] items-start min-w-px relative rounded-panel">
              <div className="content-stretch flex flex-col gap-[0.375rem] items-start relative shrink-0 w-full">
                <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#c4c4c4] text-[0.75rem] tracking-[0.1rem] uppercase w-full">
                  02
                </p>
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-white w-full">
                  Make the complex feel obvious.
                </p>
              </div>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[0.875rem] text-white w-full">
                I look for patterns in the chaos and work to simplify, organize, and clarify things until they feel natural.
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[0.75rem] min-h-[9.375rem] items-start min-w-px relative rounded-panel">
              <div className="content-stretch flex flex-col gap-[0.375rem] items-start relative shrink-0 w-full">
                <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[#c4c4c4] text-[0.75rem] tracking-[0.1rem] uppercase w-full">
                  03
                </p>
                <p className="font-['Hanken_Grotesk:Bold'] font-bold leading-[1.625rem] relative shrink-0 text-[1.125rem] text-white w-full">
                  Design is a team sport.
                </p>
              </div>
              <p className="font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[0.875rem] text-white w-full">
                The best results are achieved when shared context is taken into account; I involve people at an early stage so that they understand the decisions, not merely hand them the work over.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div id="toolkit" className="bg-white content-stretch flex flex-col items-start section-shell relative shrink-0 w-full">
        <div className="content-stretch flex flex-col section-gap items-center justify-center relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[0.75rem] items-start relative shrink-0 text-black w-full">
            <p className="font-['Montserrat:Regular'] font-normal leading-[1rem] relative shrink-0 text-[0.75rem] tracking-[0.1rem] uppercase w-full">
              Toolkit
            </p>
            <h2 className="font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-full">
              Tools change. The way I solve problems doesn’t.
            </h2>
          </div>
          <div className="flex w-full flex-col items-start gap-6 md:gap-8">
            {[0, 1].map(row => <div key={row} className="flex w-full flex-wrap items-center gap-6">
              {toolkit.filter(tool => tool.row === row).map(tool => <Link
                key={tool.slug}
                to={`/about/${tool.slug}`}
                className="group flex shrink-0 flex-col items-start rounded-detail border border-[#e6e6e6] bg-white px-4 py-2 transition-colors hover:border-[#4a3aff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a3aff]"
              >
                <p className="whitespace-nowrap font-['Hanken_Grotesk:Regular'] text-[0.875rem] leading-[normal] group-hover:underline underline-offset-4"><span aria-hidden="true">{tool.icon} </span>{tool.label}</p>
              </Link>)}
            </div>)}
          </div>
        </div>
      </div>
      <div className="bg-[#f3f5fd] content-stretch flex flex-col items-start section-shell relative shrink-0 w-full">
        <div className="content-stretch flex flex-col min-h-[24.9375rem] lg:h-[24.9375rem] items-center justify-center p-6 md:p-10 lg:p-[3.75rem] relative rounded-panel shrink-0 w-full">
          <div className="content-stretch flex section-gap items-center justify-center relative shrink-0 w-full max-lg:flex-col max-lg:items-stretch">
            <div className="about-polaroids content-stretch flex items-center justify-center relative shrink-0 max-md:origin-top max-md:-mb-12 max-md:self-center">
              <div className="flex h-[17.02675em] items-center justify-center mr-[-4em] relative shrink-0 w-[15.6281875em]">
                <div className="flex-none rotate-[-14.05deg]">
                  <div className="border-[0.75em] border-solid border-white h-[14.4230625em] relative rounded-panel w-[12.5em]">
                    <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-panel size-full" src={imgRectangle548} />
                  </div>
                </div>
              </div>
              <div className="flex h-[16.8383125em] items-center justify-center relative shrink-0 w-[15.3901875em]">
                <div className="flex-none rotate-[12.83deg]">
                  <div className="border-[0.75em] border-solid border-white h-[14.4230625em] overflow-hidden relative rounded-panel w-[12.5em]">
                    <AutoplayVideo
                      src="./assets/video/about-ollie.mp4"
                      poster="./assets/about-ollie-photo.png"
                      label="Ollie outside of work"
                      className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-detail size-full"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[1.5rem] items-start min-w-px relative">
              <p className="[word-break:break-word] font-['Hanken_Grotesk:SemiBold'] font-semibold leading-[normal] min-w-full relative shrink-0 text-[#16150f] text-[1.625rem] md:text-[2rem] lg:text-[2.25rem] w-[min-content]">
                Outside of work
              </p>
              <p className="[word-break:break-word] font-['Inter'] font-normal leading-[1.9125rem] min-w-full not-italic relative shrink-0 text-[#444] text-[1.125rem] w-[min-content]">{`When I'm not designing, you'll find me at a coffee shop with a good book, or taking long walks with my dog. I believe the best creative work comes from a full life — one with curiosity, rest, and the occasional terrible reality TV show.`}</p>
              <div className="content-stretch flex flex-col gap-[1.125rem] items-start relative shrink-0">
                <div className="content-stretch flex gap-[1.125rem] items-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[1rem] py-[0.5rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[0.875rem] whitespace-nowrap">
                      🐕 Dogs
                    </p>
                  </div>
                  <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[1rem] py-[0.5rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[0.875rem] whitespace-nowrap">
                      ☕️ Coffee
                    </p>
                  </div>
                  <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[1rem] py-[0.5rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[0.875rem] whitespace-nowrap">
                      🎨 Painting
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex gap-[1.125rem] items-center relative shrink-0 w-full flex-wrap">
                  <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[1rem] py-[0.5rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[0.875rem] whitespace-nowrap">
                      🥾 Hiking
                    </p>
                  </div>
                  <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[1rem] py-[0.5rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[0.875rem] whitespace-nowrap">
                      🌮 Foodie
                    </p>
                  </div>
                  <div className="bg-white border border-[#e5e5e5] border-solid content-stretch flex flex-col items-start px-[1rem] py-[0.5rem] relative rounded-detail shrink-0">
                    <p className="[word-break:break-word] font-['Hanken_Grotesk:Regular'] font-normal leading-[normal] relative shrink-0 text-[#16150f] text-[0.875rem] whitespace-nowrap">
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
