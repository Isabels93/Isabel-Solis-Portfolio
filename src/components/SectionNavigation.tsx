import { useEffect } from 'react'

/** Resolve section links after a lazy route is ready, including back/forward. */
export default function SectionNavigation() {
  useEffect(() => {
    let frame = 0
    const scrollToSection = (event?: Event) => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const fragment = window.location.hash.slice(1)
        if (!fragment || fragment.startsWith('/')) return
        let id: string
        try { id = decodeURIComponent(fragment) } catch { return }
        const target = document.getElementById(id)
        if (!target) return
        const animate = Boolean(event) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
        target.scrollIntoView({ block: 'start', behavior: animate ? 'smooth' : 'instant' })
        target.focus({ preventScroll: true })
      })
    }
    scrollToSection()
    // Faster preloaded hydration can finish before native load-time scroll
    // restoration. Reapply a deep link once that restoration has completed.
    const restoreSection = () => scrollToSection()
    window.addEventListener('load', restoreSection, { once: true })
    window.addEventListener('pageshow', restoreSection)
    window.addEventListener('hashchange', scrollToSection)
    window.addEventListener('popstate', scrollToSection)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('load', restoreSection)
      window.removeEventListener('pageshow', restoreSection)
      window.removeEventListener('hashchange', scrollToSection)
      window.removeEventListener('popstate', scrollToSection)
    }
  }, [])
  return null
}
