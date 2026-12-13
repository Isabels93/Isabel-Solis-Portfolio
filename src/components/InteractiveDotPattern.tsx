import { useEffect, useRef } from 'react'

// Match the original 1366 × 706 pattern, including its 80% opacity over white.
const PATTERN = { width: 1366, height: 706, spacing: 18.375, x: 8.3, y: 4.875 }
const MAX_SHIFT = 3.5 // CSS pixels, independent of display pixel density.
const REACH = 160
type Dot = { x: number; y: number; dx: number; dy: number; vx: number; vy: number; glass: number }

/** Shared decorative viewport-anchored dots; hero controls keep pointer events. */
export default function InteractiveDotPattern() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const board = canvas?.parentElement?.parentElement
    const ctx = canvas?.getContext('2d')
    if (!canvas || !board || !ctx || typeof ResizeObserver === 'undefined' || typeof IntersectionObserver === 'undefined') return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    let dots = new Map<string, Dot>()
    let rect = board.getBoundingClientRect()
    let pointer: { x: number; y: number } | null = null
    let frame = 0
    let previousTime = 0
    let visible = true
    let scale = 1
    let dotSize = 4
    let sprite = document.createElement('canvas')

    function wake() {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(paint)
    }

    function paint(time: number) {
      frame = 0
      const dt = previousTime ? Math.min((time - previousTime) / 1000, 1 / 30) : 1 / 60
      previousTime = time
      const active = pointer && fine.matches && !reduced.matches ? pointer : null
      let moving = false
      ctx!.clearRect(0, 0, rect.width, rect.height)
      ctx!.fillStyle = '#f7f7f7'
      ctx!.fillRect(0, 0, rect.width, rect.height)

      for (const dot of dots.values()) {
        const mx = active ? active.x - rect.left - dot.x : 0
        const my = active ? active.y - rect.top - dot.y : 0
        const distance = Math.hypot(mx, my)
        const t = active ? Math.min(1, distance / REACH) : 1
        const influence = 1 - t * t * (3 - 2 * t)
        const amount = MAX_SHIFT * influence / Math.max(distance, 24)
        const tx = mx * amount
        const ty = my * amount

        // Nearly critical damping gives a fluid approach without a wobbling grid.
        dot.vx += ((tx - dot.dx) * 180 - dot.vx * 26) * dt
        dot.vy += ((ty - dot.dy) * 180 - dot.vy * 26) * dt
        dot.dx += dot.vx * dt
        dot.dy += dot.vy * dt
        const displacement = Math.hypot(dot.dx, dot.dy)
        if (displacement > MAX_SHIFT) {
          dot.dx *= MAX_SHIFT / displacement
          dot.dy *= MAX_SHIFT / displacement
        }
        dot.glass += (influence - dot.glass) * (1 - Math.exp(-12 * dt))
        const unsettled = Math.abs(tx - dot.dx) + Math.abs(ty - dot.dy) + Math.abs(dot.vx) + Math.abs(dot.vy) + Math.abs(influence - dot.glass) > .015
        if (!unsettled) {
          dot.dx = tx; dot.dy = ty; dot.vx = 0; dot.vy = 0; dot.glass = influence
        }
        moving ||= unsettled
        const x = dot.x + dot.dx
        const y = dot.y + dot.dy
        ctx!.drawImage(sprite, x - dotSize / 2, y - dotSize / 2, dotSize, dotSize)
        if (dot.glass > .01) {
          // A small neutral glint reads as glass without recoloring the pattern.
          ctx!.fillStyle = `rgba(255,255,255,${dot.glass * .65})`
          ctx!.beginPath()
          ctx!.arc(x - .35 * scale, y - .35 * scale, .38 * scale, 0, Math.PI * 2)
          ctx!.fill()
        }
      }
      if (moving) wake()
      else previousTime = 0
    }

    function layout() {
      rect = board!.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      scale = Math.max(innerWidth / PATTERN.width, innerHeight / PATTERN.height)
      const dpr = Math.min(devicePixelRatio || 1, 2)
      const width = Math.ceil(rect.width * dpr)
      const height = Math.ceil(rect.height * dpr)
      if (canvas!.width !== width || canvas!.height !== height) {
        canvas!.width = width; canvas!.height = height
      }
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      dotSize = 3.4 * scale
      sprite = document.createElement('canvas')
      sprite.width = sprite.height = Math.ceil(dotSize * dpr)
      const stamp = sprite.getContext('2d')!
      stamp.scale(dpr, dpr)
      const radius = dotSize / 2
      const ink = stamp.createRadialGradient(radius, radius, 0, radius, radius, radius)
      ink.addColorStop(0, '#bcbcbc')
      ink.addColorStop(.28, '#c5c5c5')
      ink.addColorStop(.7, 'rgba(229,229,229,.7)')
      ink.addColorStop(1, 'rgba(247,247,247,0)')
      stamp.fillStyle = ink
      stamp.fillRect(0, 0, dotSize, dotSize)

      const gap = PATTERN.spacing * scale
      const originX = (innerWidth - PATTERN.width * scale) / 2 + PATTERN.x * scale
      const originY = PATTERN.y * scale
      const left = reduced.matches ? 0 : rect.left
      const top = reduced.matches ? 0 : rect.top
      const next = new Map<string, Dot>()
      const firstColumn = Math.floor((left - originX) / gap)
      const firstRow = Math.floor((top - originY) / gap)
      for (let row = firstRow; originY + row * gap <= top + rect.height + gap; row++) {
        for (let column = firstColumn; originX + column * gap <= left + rect.width + gap; column++) {
          const id = `${column}:${row}`
          const dot = dots.get(id) ?? { x: 0, y: 0, dx: 0, dy: 0, vx: 0, vy: 0, glass: 0 }
          dot.x = originX + column * gap - left
          dot.y = originY + row * gap - top
          next.set(id, dot)
        }
      }
      dots = next
      wake()
    }

    function move(event: PointerEvent) {
      if (event.pointerType === 'touch' || !fine.matches || reduced.matches) return
      pointer = { x: event.clientX, y: event.clientY }
      wake()
    }
    function leave() { pointer = null; wake() }
    function reset() {
      pointer = null
      for (const dot of dots.values()) { dot.dx = 0; dot.dy = 0; dot.vx = 0; dot.vy = 0; dot.glass = 0 }
      layout()
    }
    function visibility() {
      if (document.hidden) { cancelAnimationFrame(frame); frame = 0; previousTime = 0 }
      else reset()
    }
    function scroll() { if (!reduced.matches && visible && !document.hidden) layout() }
    const resize = new ResizeObserver(layout)
    resize.observe(board)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) reset()
      else { cancelAnimationFrame(frame); frame = 0; previousTime = 0; pointer = null }
    })
    observer.observe(board)
    board.addEventListener('pointermove', move, { passive: true })
    board.addEventListener('pointerleave', leave)
    window.addEventListener('blur', leave)
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('resize', layout)
    document.addEventListener('visibilitychange', visibility)
    reduced.addEventListener('change', reset)
    fine.addEventListener('change', reset)
    layout()
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      board.removeEventListener('pointermove', move)
      board.removeEventListener('pointerleave', leave)
      window.removeEventListener('blur', leave)
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('resize', layout)
      document.removeEventListener('visibilitychange', visibility)
      reduced.removeEventListener('change', reset)
      fine.removeEventListener('change', reset)
    }
  }, [])

  return <div aria-hidden="true" className="interactive-dot-pattern pointer-events-none absolute inset-0 overflow-hidden" style={{ borderRadius: 'inherit' }}>
    <canvas ref={ref} className="interactive-dot-canvas absolute inset-0 size-full" />
  </div>
}
