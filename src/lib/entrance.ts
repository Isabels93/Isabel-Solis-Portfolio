type EntranceTarget = { element: HTMLElement; delay?: number }

/** Optional, one-time motion. Nothing is hidden while waiting for the observer. */
export function observeEntrances(targets: EntranceTarget[]) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') return

  let observer: IntersectionObserver | undefined
  try {
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-visible')
        observer?.unobserve(entry.target)
      }
    }, { threshold: 0, rootMargin: '0px 0px -32px 0px' })

    for (const { element, delay = 0 } of targets) {
      element.classList.add('content-entrance')
      element.style.setProperty('--entrance-delay', `${Math.min(Math.max(delay, 0), 180)}ms`)
      observer.observe(element)
    }
  } catch {
    observer?.disconnect()
    // Visible CSS defaults also cover unsupported, throwing, or silent observers.
  }

  return () => {
    observer?.disconnect()
    for (const { element } of targets) {
      element.classList.remove('content-entrance', 'is-visible')
      element.style.removeProperty('--entrance-delay')
    }
  }
}
