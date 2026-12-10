import { useEffect, useRef } from 'react'

/** Native arrow/hand artwork plus one decorative label, with no per-move React updates. */
export default function VisitorCursor() {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const label = ref.current
    if (!label) return
    const root = document.documentElement
    const mouse = window.matchMedia('(any-hover: hover) and (any-pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const contrast = window.matchMedia('(forced-colors: active)')
    let frame = 0
    let present = false
    let x = 0
    let y = 0
    let width = label.offsetWidth
    let height = label.offsetHeight

    const hide = () => {
      present = false
      window.cancelAnimationFrame(frame)
      frame = 0
      label.style.visibility = 'hidden'
    }

    const paint = () => {
      frame = 0
      const enabled = mouse.matches && !contrast.matches
      root.classList.toggle('visitor-cursor-enabled', enabled)
      if (!enabled || reduced.matches || !present || document.visibilityState !== 'visible' ||
        x < 0 || y < 0 || x >= window.innerWidth || y >= window.innerHeight) {
        label.style.visibility = 'hidden'
        return
      }
      const left = x + 12 + width <= window.innerWidth - 4 ? x + 12 : x - width - 12
      const top = y + 28 + height <= window.innerHeight - 4 ? y + 28 : y - height - 12
      label.style.transform = `translate3d(${Math.max(4, left)}px, ${Math.max(4, top)}px, 0)`
      label.style.visibility = 'visible'
    }

    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(paint) }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !mouse.matches || reduced.matches || contrast.matches) {
        hide()
        return
      }
      if (event.target instanceof HTMLIFrameElement) { hide(); return }
      x = event.clientX
      y = event.clientY
      present = true
      schedule()
    }
    const leave = (event: PointerEvent) => { if (!event.relatedTarget) hide() }
    const measure = () => {
      width = label.offsetWidth
      height = label.offsetHeight
      schedule()
    }
    const preferences = () => { hide(); paint() }
    const visibility = () => { if (document.visibilityState !== 'visible') hide() }
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(measure)
    observer?.observe(label)
    paint()
    document.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', move, { passive: true })
    document.addEventListener('pointerdown', move, { passive: true })
    document.addEventListener('pointerout', leave, { passive: true })
    document.addEventListener('keydown', hide)
    document.addEventListener('contextmenu', hide)
    document.addEventListener('visibilitychange', visibility)
    window.addEventListener('blur', hide)
    window.addEventListener('resize', measure)
    for (const preference of [mouse, reduced, contrast]) preference.addEventListener('change', preferences)

    return () => {
      hide()
      observer?.disconnect()
      root.classList.remove('visitor-cursor-enabled')
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', move)
      document.removeEventListener('pointerdown', move)
      document.removeEventListener('pointerout', leave)
      document.removeEventListener('keydown', hide)
      document.removeEventListener('contextmenu', hide)
      document.removeEventListener('visibilitychange', visibility)
      window.removeEventListener('blur', hide)
      window.removeEventListener('resize', measure)
      for (const preference of [mouse, reduced, contrast]) preference.removeEventListener('change', preferences)
    }
  }, [])

  return <span ref={ref} data-visitor-cursor="" aria-hidden="true" className="visitor-cursor-label">Visitor</span>
}
