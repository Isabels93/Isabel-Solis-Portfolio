import { useEffect, useRef, type ReactNode } from 'react'
import { observeEntrances } from '../lib/entrance'

/** Share entrance motion across authored pages without changing their layout. */
export default function PageEntrance({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const targets: { element: HTMLElement; delay: number }[] = []
    for (const section of ref.current?.querySelectorAll<HTMLElement>('.section-shell') ?? []) {
      if (section.querySelector('.site-nav') || section.closest('.reveal')) continue
      const children = Array.from(section.children).filter((child): child is HTMLElement => child instanceof HTMLElement)
      children.forEach((element, index) => {
        // Existing Reveal groups own their motion; never animate a parent too.
        if (element.matches('.reveal, .absolute') || element.querySelector('.reveal')) return
        targets.push({ element, delay: index * 60 })
      })
    }
    return observeEntrances(targets)
  }, [])

  return <div ref={ref} className="page-enter">{children}</div>
}
