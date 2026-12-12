import { useEffect, useRef } from 'react'

const idleRate = .25
const activeRate = 1

/** Soft composited color fields. Change the pace without restarting their motion. */
export default function OllieAmbience({ active }: { active: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const motions = useRef<Animation[]>([])
  const rate = useRef(active ? activeRate : idleRate)
  const target = useRef(rate.current)
  const frame = useRef(0)
  const mounted = useRef(false)

  useEffect(() => {
    mounted.current = true
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const contrast = window.matchMedia('(forced-colors: active)')
    const stop = () => {
      window.cancelAnimationFrame(frame.current)
      motions.current.forEach(animation => animation.cancel())
      motions.current = []
    }
    const setup = () => {
      stop()
      if (preference.matches || contrast.matches || !root.current || typeof root.current.animate !== 'function') return
      const fields = root.current.children
      motions.current = [
        fields[0].animate([
          { transform: 'translate3d(-3%, -2%, 0) rotate(-6deg) scale(1.02)', easing: 'cubic-bezier(.45,0,.55,1)' },
          { transform: 'translate3d(5%, 4%, 0) rotate(7deg) scale(1.08)', easing: 'cubic-bezier(.45,0,.55,1)' },
          { transform: 'translate3d(-3%, -2%, 0) rotate(-6deg) scale(1.02)' },
        ], { duration: 24000, iterations: Infinity }),
        fields[1].animate([
          { transform: 'translate3d(4%, 5%, 0) rotate(5deg) scale(1.06)', easing: 'cubic-bezier(.45,0,.55,1)' },
          { transform: 'translate3d(-5%, -3%, 0) rotate(-8deg) scale(1.01)', easing: 'cubic-bezier(.45,0,.55,1)' },
          { transform: 'translate3d(4%, 5%, 0) rotate(5deg) scale(1.06)' },
        ], { duration: 32000, iterations: Infinity }),
      ]
      motions.current[1].currentTime = 12800
      rate.current = target.current
      motions.current.forEach(animation => { animation.updatePlaybackRate(rate.current); if (document.hidden) animation.pause() })
    }
    const visibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(frame.current)
        rate.current = target.current
        motions.current.forEach(animation => { animation.updatePlaybackRate(rate.current); animation.pause() })
      } else motions.current.forEach(animation => { animation.updatePlaybackRate(rate.current); animation.play() })
    }
    setup()
    preference.addEventListener('change', setup)
    contrast.addEventListener('change', setup)
    document.addEventListener('visibilitychange', visibility)
    return () => { mounted.current = false; stop(); preference.removeEventListener('change', setup); contrast.removeEventListener('change', setup); document.removeEventListener('visibilitychange', visibility) }
  }, [])

  useEffect(() => {
    target.current = active ? activeRate : idleRate
    window.cancelAnimationFrame(frame.current)
    if (!motions.current.length || document.hidden) { rate.current = target.current; motions.current.forEach(animation => animation.updatePlaybackRate(rate.current)); return }
    const start = rate.current
    const began = performance.now()
    const settle = (now: number) => {
      if (!mounted.current) return
      const progress = Math.min(1, (now - began) / 2200)
      const eased = progress * progress * (3 - 2 * progress)
      rate.current = start + (target.current - start) * eased
      motions.current.forEach(animation => animation.updatePlaybackRate(rate.current))
      if (progress < 1) frame.current = window.requestAnimationFrame(settle)
    }
    if (start !== target.current) frame.current = window.requestAnimationFrame(settle)
    return () => window.cancelAnimationFrame(frame.current)
  }, [active])

  return <div ref={root} aria-hidden="true" className="ollie-ambience" data-ollie-ambience={active ? 'active' : 'idle'}><div className="ollie-color-field ollie-color-field--lavender" /><div className="ollie-color-field ollie-color-field--blue" /></div>
}
