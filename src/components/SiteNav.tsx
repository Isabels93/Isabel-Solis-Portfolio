import { useEffect, useRef, useState } from 'react'
import { Link, usePath } from '../lib/router'

// Set to false to restore the original palette. See docs/navigation-colors.md.
const useUnifiedMenuBackgrounds = true
// Preview all text links on one white surface, without changing the Home logo.
const useSharedMenuPanel = true

const pills = [
  { to: '/about', label: 'About Me', cls: 'bg-[#ffecbd] text-black', match: '/about' },
  { to: '/portfolio', label: 'Portfolio', cls: 'bg-[#f3f5fd] text-black', match: '/portfolio' },
  { to: '/journal', label: 'Journal', cls: 'bg-[#e9dbec] text-black', match: '/journal' },
  { to: '/contact', label: 'Contact', cls: 'bg-[#4a3aff] text-white', match: '/contact' },
]

/**
 * Top navigation shared by every page.
 * Wide desktop groups the four text links in one panel; narrower screens collapse them into a hamburger menu.
 */
type SiteNavProps = {
  variant?: 'hero'
  ollieMode?: 'compact' | 'ask'
}

export default function SiteNav(_props: SiteNavProps) {
  const path = usePath()
  const [open, setOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const closeMenu = () => setOpen(false)
    window.addEventListener('ollie:opened', closeMenu)
    return () => window.removeEventListener('ollie:opened', closeMenu)
  }, [])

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
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width >= 44 * parseFloat(getComputedStyle(document.documentElement).fontSize)) setOpen(false)
    })
    if (navRef.current) observer.observe(navRef.current)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)

    panelRef.current?.querySelector<HTMLElement>('a')?.focus()
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      observer.disconnect()
    }
  }, [open])

  const pillBase = "site-nav-control flex items-center justify-center rounded-detail border-4 border-solid border-white p-3 text-center font-['Hanken_Grotesk:Regular'] text-[1rem] leading-[1rem] whitespace-nowrap capitalize"

  return (
    <nav
      ref={navRef}
      aria-label="Primary"
      className={`site-nav ${useUnifiedMenuBackgrounds ? 'site-nav--unified' : ''} ${useSharedMenuPanel ? 'site-nav--shared-panel' : ''} relative z-40 flex w-full items-center justify-between gap-4 `}
    >
      <Link
        to="/"
        aria-label="Home"
        onClick={event => {
          if (path !== '/' || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
          event.preventDefault()
          // A repeated Home click is an intentional fresh visit, including from a section link.
          window.history.replaceState(null, '', event.currentTarget.href)
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
          window.location.reload()
        }}
        className="site-home-logo site-nav-control group flex h-[3.1875rem] w-[3.3125rem] shrink-0 items-center justify-center rounded-detail border-4 border-solid border-white bg-[#f5f5f5] p-3"
      >
        <img alt="" src="./assets/c4a6c.svg" className="block h-[1.534125rem] w-[1.5rem]" />
      </Link>

      {/* Desktop text links share one surface in the panel preview. */}
      <div className={`site-nav-links hidden w-[39.5rem] shrink-0 items-center page-nav:flex ${useSharedMenuPanel ? 'gap-1 rounded-panel border-4 border-white bg-[#f3f5fd]' : 'gap-6'}`}>
        {pills.map((p) => {
          const active = path === p.match || path.startsWith(`${p.match}/`)
          return (
            <Link
              key={p.to}
              to={p.to}
              aria-current={active ? 'page' : undefined}
              className={`${pillBase} ${useSharedMenuPanel ? 'min-w-0 flex-1' : 'w-[8.75rem] max-w-[8.75rem]'} ${p.cls}`}
            >
              {p.label}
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
        className="site-nav-toggle site-nav-control relative flex size-12 shrink-0 items-center justify-center rounded-detail border-4 border-solid border-white bg-[#f5f5f5] page-nav:hidden"
      >
        <span className="sr-only">Menu</span>
        <span aria-hidden className="relative block h-[0.875rem] w-[1.25rem]">
          <span className={`absolute left-0 h-[0.125rem] w-full rounded bg-black transition-all duration-300 ${open ? 'top-[0.375rem] rotate-45' : 'top-0'}`} />
          <span className={`absolute top-[0.375rem] left-0 h-[0.125rem] w-full rounded bg-black transition-all duration-200 ${open ? 'scale-x-0 opacity-0' : ''}`} />
          <span className={`absolute left-0 h-[0.125rem] w-full rounded bg-black transition-all duration-300 ${open ? 'top-[0.375rem] -rotate-45' : 'top-[0.75rem]'}`} />
        </span>
      </button>

      {/* Mobile / tablet panel */}
      <div
        className={`fixed inset-0 top-0 z-[-1] bg-black/30 backdrop-blur-[0.125rem] transition-opacity duration-300 page-nav:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <div
        id="mobile-menu"
        ref={panelRef}
        className={`absolute inset-x-3 top-[calc(100%-0.25rem)] origin-top rounded-panel border border-solid border-[#e5e5e5] bg-white p-3 shadow-[0_1.5rem_3rem_rgba(0,0,0,0.18)] transition-all duration-300 md:inset-x-6 page-nav:hidden ${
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
                <Link to={p.to} aria-current={active ? 'page' : undefined} className={`${pillBase} w-full ${p.cls} ${active ? 'shadow-[0_0_0_0.125rem_rgba(74,58,255,0.45)]' : ''}`}>
                  {p.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
