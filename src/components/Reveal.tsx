import { useEffect, useRef, type ElementType, type ReactNode } from 'react'

/** Fades and lifts its children into place the first time they scroll into view. */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: ElementType
}) {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    let io: IntersectionObserver | undefined
    try {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('is-visible')
              io?.unobserve(e.target)
            }
          })
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      )
      io.observe(el)
    } catch {
      io?.disconnect()
      // Visibility is the default; a failed enhancement must not hide content.
    }
    return () => io?.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ ['--reveal-delay' as string]: `${delay}ms` }}>
      {children}
    </Tag>
  )
}
