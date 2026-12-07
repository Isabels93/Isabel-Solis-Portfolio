import { useEffect, useRef, type ElementType, type ReactNode } from 'react'
import { observeEntrances } from '../lib/entrance'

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
    if (el) return observeEntrances([{ element: el, delay }])
  }, [delay])
  return (
    <Tag ref={ref} className={`reveal ${className}`}>
      {children}
    </Tag>
  )
}
