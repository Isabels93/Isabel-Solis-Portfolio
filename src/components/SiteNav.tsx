import { useEffect, useRef, useState } from 'react'
import { Link, usePath } from '../lib/router'

const pills = [
  { to: '/about', label: '👩🏻 About Me', cls: 'bg-[#ffecbd] text-black', match: '/about' },
  { to: '/portfolio', label: '🎨 Portfolio', cls: 'bg-[#f3f5fd] text-black', match: '/portfolio' },
  { to: '/ai', label: '🐾 Ollie', cls: 'bg-black text-white', match: '/ai' },
  { to: '/journal', label: '📝 Journal', cls: 'bg-[#e9dbec] text-black', match: '/journal' },
  { to: '/contact', label: '👋 Say hello', cls: 'bg-[#4a3aff] text-white', match: '/contact' },
]

/**
 * Top navigation shared by every page.
 * Wide desktop shows the five pills inline; narrower screens collapse them into a hamburger menu.
 * `bar` renders the flat white variant used on the Journal page.
 */
type SiteNavProps = {
  variant?: 'hero' | 'bar'
  ollieMode?: 'compact' | 'ask'
}

export default function SiteNav({ variant = 'hero', ollieMode = 'compact' }: SiteNavProps) {
  const path = usePath()
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  // Close whenever the route changes.
  useEffect(() => setOpen(false), [path])

  // Escape closes, desktop breakpoint closes, and background scroll is locked while open.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const mq = window.matchMedia('(min-width: 1080px)')
    const onMq = () => mq.matches && setOpen(false)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    panelRef.current?.querySelector<HTMLElement>('a')?.focus()
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [open])

  const pillBase = "flex items-center justify-center rounded-[18px] border-4 border-solid border-white p-3 text-center font-['Hanken_Grotesk:Regular'] text-[16px] leading-[16px] whitespace-nowrap capitalize transition-all duration-300"

  const pillLabel = (to: string, label: string, desktop = false) => {
    if (to !== '/ai' || (!desktop && ollieMode !== 'ask')) return label

    return (
      <span className="flex items-center justify-center gap-3">
        <span className="relative block size-5 shrink-0 overflow-hidden rounded-full" aria-hidden>
          <img
            alt=""
            src="./assets/about-ollie-avatar.png"
            className="absolute top-[-44.91%] left-[-7.32%] h-[154.06%] w-[115.73%] max-w-none"
          />
        </span>
        <span>Ask Ollie</span>
      </span>
    )
  }

  return (
    <nav
      aria-label="Primary"
      className={`relative z-40 flex w-full items-center justify-between gap-4 p-4 md:p-6 ${variant === 'bar' ? 'border-b border-solid border-[rgba(196,196,196,0.4)] bg-white' : ''}`}
    >
      <Link
        to="/"
        aria-label="Home"
        className="group flex h-[51px] w-[53px] shrink-0 items-center justify-center rounded-[6px] border-4 border-solid border-white bg-[#f5f5f5] p-3 transition-transform duration-300 hover:rotate-[-6deg] hover:scale-105"
      >
        <img alt="" src="./assets/c4a6c.svg" className="block h-[24.546px] w-[24px] transition-transform duration-500 group-hover:rotate-[360deg]" />
      </Link>

      {/* Desktop pills */}
      <div className="hidden w-[796px] shrink-0 items-center gap-6 min-[1080px]:flex">
        {pills.map((p) => {
          const active = path === p.match || path.startsWith(`${p.match}/`)
          return (
            <Link
              key={p.to}
              to={p.to}
              aria-current={active ? 'page' : undefined}
              className={`${pillBase} w-[140px] max-w-[140px] hover:-translate-y-[3px] hover:scale-[1.04] hover:shadow-[0_8px_18px_rgba(0,0,0,0.12)] active:scale-95 ${p.cls}`}
            >
              {pillLabel(p.to, p.label, true)}
            </Link>
          )
        })}
      </div>

      {/* Hamburger */}
      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="relative flex size-12 shrink-0 items-center justify-center rounded-[14px] border-4 border-solid border-white bg-[#f5f5f5] transition-transform duration-300 active:scale-90 min-[1080px]:hidden"
      >
        <span className="sr-only">Menu</span>
        <span aria-hidden className="relative block h-[14px] w-[20px]">
          <span className={`absolute left-0 h-[2px] w-full rounded bg-black transition-all duration-300 ${open ? 'top-[6px] rotate-45' : 'top-0'}`} />
          <span className={`absolute top-[6px] left-0 h-[2px] w-full rounded bg-black transition-all duration-200 ${open ? 'scale-x-0 opacity-0' : ''}`} />
          <span className={`absolute left-0 h-[2px] w-full rounded bg-black transition-all duration-300 ${open ? 'top-[6px] -rotate-45' : 'top-[12px]'}`} />
        </span>
      </button>

      {/* Mobile / tablet panel */}
      <div
        className={`fixed inset-0 top-0 z-[-1] bg-black/30 backdrop-blur-[2px] transition-opacity duration-300 min-[1080px]:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <div
        id="mobile-menu"
        ref={panelRef}
        className={`absolute inset-x-3 top-[calc(100%-4px)] origin-top rounded-[20px] border border-solid border-[#e5e5e5] bg-white p-3 shadow-[0_24px_48px_rgba(0,0,0,0.18)] transition-all duration-300 md:inset-x-6 min-[1080px]:hidden ${
          open ? 'visible translate-y-0 scale-100 opacity-100' : 'invisible -translate-y-2 scale-[0.98] opacity-0'
        }`}
      >
        <ul className="flex flex-col gap-2">
          <li>
            <Link to="/" className={`${pillBase} w-full border-[#f5f5f5] bg-[#f5f5f5] text-black`}>
              🏠 Home
            </Link>
          </li>
          {pills.map((p, i) => {
            const active = path === p.match || path.startsWith(`${p.match}/`)
            return (
              <li key={p.to} style={{ transitionDelay: open ? `${60 + i * 40}ms` : '0ms' }} className={`transition-all duration-300 ${open ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'}`}>
                <Link to={p.to} aria-current={active ? 'page' : undefined} className={`${pillBase} w-full ${p.cls} ${active ? 'shadow-[0_0_0_2px_rgba(74,58,255,0.45)]' : ''}`}>
                  {pillLabel(p.to, p.label)}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
