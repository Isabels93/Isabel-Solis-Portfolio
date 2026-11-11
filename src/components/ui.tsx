import type { ReactNode } from 'react'
import { Link } from '../lib/router'

/** Dot-grid hero background used behind every page header. */
export function DotBackground({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-clip bg-white ${className}`}>
      <img alt="" src="./assets/8459f.png" className="pointer-events-none absolute inset-0 size-full object-cover opacity-80" />
      {children}
    </div>
  )
}

/** Small outlined caption tag above hero cards. */
export function PageTag({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-2 self-start rounded-[8px] border border-solid border-[#c4c4c4] bg-white px-3 py-[6px]">
      <p className="font-['Hanken_Grotesk:Regular'] text-[16px] leading-[16px] whitespace-nowrap text-black capitalize">{children}</p>
    </div>
  )
}

export function PrimaryButton({ children, to, href, download, onClick, className = '' }: { children: ReactNode; to?: string; href?: string; download?: string; onClick?: () => void; className?: string }) {
  const cls = `inline-flex items-center justify-center rounded-[100px] bg-[#4a3aff] p-[14px] font-['Hanken_Grotesk:SemiBold'] text-[16px] font-semibold whitespace-nowrap text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3a2bd9] hover:shadow-[0_10px_24px_rgba(74,58,255,0.35)] active:scale-95 ${className}`
  if (to) return <Link to={to} className={cls}>{children}</Link>
  if (href) return <a href={href} download={download} className={cls}>{children}</a>
  return <button type="button" onClick={onClick} className={cls}>{children}</button>
}

/** Underlined "Link ↗" row with the rotated arrow icon from the design. */
export function ArrowLink({ children, to, className = '' }: { children: ReactNode; to: string; className?: string }) {
  return (
    <Link to={to} className={`group inline-flex items-center justify-center gap-[14px] ${className}`}>
      <span className="font-['Hanken_Grotesk:SemiBold'] text-[16px] font-semibold whitespace-nowrap text-black underline decoration-solid [text-underline-position:from-font]">{children}</span>
      <LinkArrow />
    </Link>
  )
}

export function LinkArrow() {
  return (
    <span className="relative block aspect-[6.75/6.75] w-[16px] shrink-0 transition-transform duration-300 group-hover:translate-x-1">
      <span className="absolute top-[calc(50%-0.5px)] left-[calc(50%+0.5px)] flex size-[12.726px] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
        <span className="flex-none rotate-[46deg]">
          <span className="relative block size-[9px]">
            <span className="absolute inset-[-8.33%]">
              <img alt="" src="./assets/7056f.svg" className="block size-full" />
            </span>
          </span>
        </span>
      </span>
    </span>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="flex flex-col items-start rounded-[16777200px] border border-solid border-[#757575] px-[10px] py-1">
      <span className="font-['Montserrat:Regular'] text-[12px] leading-[16px] tracking-[1.6px] whitespace-nowrap text-black uppercase">{children}</span>
    </span>
  )
}

export function CircleArrow({ className = '' }: { className?: string }) {
  return (
    <span className={`flex size-[42px] shrink-0 items-center justify-center rounded-[21px] bg-[#e9dbec] p-[13px] transition-all duration-300 group-hover:rotate-[45deg] group-hover:bg-[#4a3aff] ${className}`}>
      <img alt="" src="./assets/42be1.svg" className="block size-[16px] transition-[filter] duration-300 group-hover:invert" />
    </span>
  )
}
