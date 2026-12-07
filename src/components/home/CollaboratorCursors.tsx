import { useEffect, useRef } from 'react'

const collaborators = [
  { name: 'Isabel', color: '#f24e1e', path: [{ x: 0.14, y: 0.34 }, { x: 0.3, y: 0.22 }, { x: 0.46, y: 0.46 }, { x: 0.2, y: 0.62 }] },
  { name: 'Ollie', color: '#0fa958', path: [{ x: 0.82, y: 0.3 }, { x: 0.66, y: 0.5 }, { x: 0.78, y: 0.72 }, { x: 0.9, y: 0.5 }] },
]

/** Animate just the decorative cursors, without rendering the hero every frame. */
export default function CollaboratorCursors() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = ref.current
    if (!root || typeof root.animate !== 'function' || typeof IntersectionObserver === 'undefined' || typeof ResizeObserver === 'undefined') return
    const wide = window.matchMedia('(min-width: 768px)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let animations: Animation[] = []
    const update = () => {
      animations.forEach(animation => animation.cancel())
      animations = []
      const active = wide.matches && !reduce.matches && visible && document.visibilityState === 'visible'
      root.style.visibility = active ? 'visible' : 'hidden'
      if (!active) return
      const { width, height } = root.getBoundingClientRect()
      collaborators.forEach((person, index) => {
        const element = root.children[index] as HTMLElement
        animations.push(element.animate([...person.path, person.path[0]].map(point => ({
          transform: `translate(${point.x * width - 2}px, ${point.y * height - 2}px)`,
        })), { duration: (5200 + index * 1300) * person.path.length, iterations: Infinity, easing: 'ease-in-out' }))
      })
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update() })
    observer.observe(root)
    const resize = new ResizeObserver(update)
    resize.observe(root)
    wide.addEventListener('change', update)
    reduce.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      animations.forEach(animation => animation.cancel())
      observer.disconnect()
      resize.disconnect()
      wide.removeEventListener('change', update)
      reduce.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
  return <div ref={ref} data-collaborator-cursors aria-hidden="true" className="pointer-events-none absolute inset-0 z-[40] hidden md:block" style={{ visibility: 'hidden' }}>
    {collaborators.map(person => <div key={person.name} className="absolute left-0 top-0">
      <svg width="1.125rem" height="1.375rem" viewBox="0 0 18 22" fill="none" className="drop-shadow-[0_0.125rem_0.1875rem_rgba(0,0,0,0.25)]">
        <path d="M1.5 1.5l13 8.2-5.6 1.6-2.4 5.6L1.5 1.5z" fill={person.color} stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <span className="ml-3 -mt-1 inline-block rounded-detail rounded-tl-none px-2 py-[0.125rem] font-['Hanken_Grotesk:SemiBold'] text-[0.75rem] font-semibold text-white shadow-md" style={{ background: person.color }}>{person.name}</span>
    </div>)}
  </div>
}
