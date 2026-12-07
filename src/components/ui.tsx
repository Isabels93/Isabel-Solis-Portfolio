import type { ReactNode } from 'react'
import { Link } from '../lib/router'

/** Dot-grid hero background used behind every page header. */
export function DotBackground({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-clip bg-white ${className}`}>
      <img alt="" src="./assets/optimized/8459f.webp" className="pointer-events-none absolute inset-0 size-full object-cover opacity-80" />
      {children}
    </div>
  )
}

/** Small outlined caption tag above hero cards. */
export function PageTag({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-2 self-start rounded-detail border border-solid border-[#c4c4c4] bg-white px-3 py-[0.375rem]">
      <p className="font-['Hanken_Grotesk:Regular'] text-[1rem] leading-[1rem] whitespace-nowrap text-black capitalize">{children}</p>
    </div>
  )
}

export function PrimaryButton({ children, to, href, download, onClick, type = 'button', className = '' }: { children: ReactNode; to?: string; href?: string; download?: string; onClick?: () => void; type?: 'button' | 'submit'; className?: string }) {
  const cls = `site-button min-w-[9.375rem] max-w-full ${className}`
  if (to) return <Link to={to} className={cls}>{children}</Link>
  if (href) return <a href={href} download={download} className={cls}>{children}</a>
  return <button type={type} onClick={onClick} className={cls}>{children}</button>
}

/** Underlined "Link ↗" row with the rotated arrow icon from the design. */
export function ArrowLink({ children, to, className = '' }: { children: ReactNode; to: string; className?: string }) {
  return (
    <Link to={to} className={`group inline-flex items-center justify-center gap-[0.875rem] ${className}`}>
      <span className="font-['Hanken_Grotesk:SemiBold'] text-[1rem] font-semibold whitespace-nowrap text-black underline decoration-solid [text-underline-position:from-font]">{children}</span>
      <LinkArrow />
    </Link>
  )
}

export function LinkArrow() {
  return (
    <span className="relative block aspect-[6.75/6.75] w-[1rem] shrink-0 transition-transform duration-300 group-hover:translate-x-1">
      <span className="absolute top-[calc(50%-0.03125rem)] left-[calc(50%+0.03125rem)] flex size-[0.795375rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
        <span className="flex-none rotate-[46deg]">
          <span className="relative block size-[0.5625rem]">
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
    <span className="flex flex-col items-start rounded-detail border border-solid border-[#757575] px-[0.625rem] py-1">
      <span className="font-['Montserrat:Regular'] text-[0.75rem] leading-[1rem] tracking-[0.1rem] whitespace-nowrap text-black uppercase">{children}</span>
    </span>
  )
}

export function CircleArrow({ className = '' }: { className?: string }) {
  return (
    <span className={`flex size-[2.625rem] shrink-0 items-center justify-center rounded-detail bg-[#e9dbec] p-[0.8125rem] transition-all duration-300 group-hover:rotate-[45deg] group-hover:bg-[#4a3aff] ${className}`}>
      <img alt="" src="./assets/42be1.svg" className="block size-[1rem] transition-[filter] duration-300 group-hover:invert" />
    </span>
  )
}
