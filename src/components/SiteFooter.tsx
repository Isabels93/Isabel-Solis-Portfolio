import { Link } from '../lib/router'
import reviewerNote from '../data/ai-reviewer-note.json'

export const SOCIAL = {
  linkedin: 'https://www.linkedin.com/in/isabel-solis/',
  medium: 'https://medium.com/@isolis',
  figma: 'https://www.figma.com/@isabelsolis',
  github: 'https://github.com/Isabels93',
}

export function SocialButtons({ className = '' }: { className?: string }) {
  const base =
    'site-icon-control'
  return (
    <div className={`flex items-center gap-[0.875rem] ${className}`}>
      <a href={SOCIAL.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={base}>
        <img alt="" src="./assets/7f7c5.svg" className="block size-[0.75rem]" />
      </a>
      <a href={SOCIAL.medium} target="_blank" rel="noreferrer" aria-label="Medium" className={base}>
        <img alt="" src="./assets/08e51.svg" className="block h-[0.75rem] w-[0.9426875rem]" />
      </a>
      <a href={SOCIAL.figma} target="_blank" rel="noreferrer" aria-label="Figma Community" className={base}>
        <img alt="" src="./assets/57606.svg" className="block h-[0.75rem] w-[0.4808125rem]" />
      </a>
      <a href={SOCIAL.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={base}>
        <img alt="" src="./assets/github.svg" className="block size-[0.75rem]" />
      </a>
    </div>
  )
}

export function SiteCopyright() {
  return (
    <div className="flex w-full items-center justify-center bg-black px-6 py-3 md:px-[6.25rem]">
      <p className="text-center font-['Hanken_Grotesk:Regular'] text-[0.875rem] text-white">© 2026 Isabel Solis. All rights reserved.</p>
    </div>
  )
}

const links = [
  { to: '/about', label: 'About me', font: "font-['Manrope:Regular']" },
  { to: '/ai', label: 'Ollie', font: "font-['Manrope:Regular']" },
  { to: '/portfolio', label: 'Projects', font: "font-['Manrope:Regular']" },
  { to: '/areas', label: 'Service Areas', font: "font-['Manrope:Regular']" },
  { to: '/guide', label: 'Portfolio Guide', font: "font-['Manrope:Regular']" },
  { to: '/recruiters', label: 'For Recruiters', font: "font-['Manrope:Regular']" },
  { to: '/contact', label: 'Contact', font: "font-['Manrope:Medium'] font-medium" },
]

/** Footer card. Pass `withCopyright` to append the black copyright strip. */
export default function SiteFooter({ withCopyright = true }: { withCopyright?: boolean }) {
  return (
    <>
      <footer className="flex w-full flex-col items-center justify-center section-shell">
        <div className="flex w-full flex-wrap items-center justify-between gap-6 rounded-detail bg-black p-6 md:p-8 lg:p-[2.5rem]">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[0.875rem] leading-[1.6] whitespace-nowrap text-white">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className={`${l.font} relative after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full`}>
                {l.label}
              </Link>
            ))}
          </div>
          <SocialButtons />
        </div>
        <details data-ai-reviewer-note className="mt-6 w-full text-[0.875rem] leading-[1.7] text-[#444]">
          <summary className="cursor-pointer rounded-detail focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a3aff]">{reviewerNote.title}</summary>
          <div className="mt-3 flex max-w-[70ch] flex-col gap-3">
            <blockquote className="border-l-2 border-[#4a3aff] pl-4">{reviewerNote.greeting}</blockquote>
            <p>{reviewerNote.request}</p>
          </div>
        </details>
      </footer>
      {withCopyright && <SiteCopyright />}
    </>
  )
}
