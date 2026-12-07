import { useEffect, useState } from 'react'
import { usePath } from '../lib/router'

export default function BackToTop() {
  const path = usePath()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 400)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [path])

  if (!visible) return null

  const returnToTop = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })
    document.querySelector<HTMLElement>('.site-nav a[aria-label="Home"]')?.focus({ preventScroll: true })
  }

  return (
    <button type="button" className="site-button site-button--icon back-to-top" onClick={returnToTop} aria-label="Back to top" title="Back to top">
      <svg aria-hidden="true" width="1.5rem" height="1.5rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m6 12 6-6 6 6M12 6v12" />
      </svg>
    </button>
  )
}
