import { useCallback, useEffect, useRef, useState } from 'react'
import { testimonials } from '../../data/testimonials'

/** Rotating testimonial card with arrows, pagination pills, and auto-advance that pauses on hover. */
export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState<1 | -1>(1)
  const paused = useRef(false)

  const go = useCallback((next: number, d?: 1 | -1) => {
    setIndex((cur) => {
      const target = (next + testimonials.length) % testimonials.length
      setDir(d ?? (target >= cur ? 1 : -1))
      return target
    })
  }, [])

  useEffect(() => {
    const id = window.setInterval(() => {
      if (!paused.current) go(index + 1, 1)
    }, 7000)
    return () => window.clearInterval(id)
  }, [index, go])

  const t = testimonials[index]

  return (
    <section className="flex w-full flex-col items-start bg-[#f3f5fd] section-shell">
      <div
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        className="flex w-full flex-col items-end justify-center gap-[1.125rem] overflow-hidden rounded-panel border border-solid border-[#e6e6e6] bg-white p-6 md:p-10 lg:p-[3.75rem]"
      >
        <div
          key={index}
          className="flex w-full flex-col gap-[1.125rem]"
          style={{ animation: `${dir === 1 ? 'slide-in-right' : 'slide-in-left'} 0.55s cubic-bezier(0.22,1,0.36,1) both` }}
        >
          <div className="flex w-full flex-col items-start gap-[1.125rem]">
            <img alt="" src="./assets/6626a.svg" className="block h-[1.128rem] w-[1.5rem]" />
            <p className="w-full font-['Hanken_Grotesk:Bold'] text-[1.125rem] leading-[1.625rem] font-bold text-[#16130f] [word-break:break-word]">{t.quote}</p>
          </div>
          <div className="flex w-full items-center gap-[1.125rem]">
            <div className="relative size-[3.75rem] shrink-0">
              <img loading="lazy" decoding="async" alt={t.name} src={t.avatar} className="absolute -top-3 -left-3 block size-[5.25rem] max-w-none" />
            </div>
            <div className="flex min-w-px flex-1 flex-col items-start gap-[0.375rem] [word-break:break-word]">
              <p className="w-full font-['Hanken_Grotesk:Medium'] text-[1.5rem] leading-[2rem] font-medium text-[#16130f]">{t.name}</p>
              <p className="w-full font-['Hanken_Grotesk:Regular'] text-[0.875rem] leading-[normal] font-normal text-[rgba(0,0,0,0.5)]">{t.role}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => go(index - 1, -1)}
            className="site-button site-button--icon size-[2.625rem]"
          >
            <img alt="" src="./assets/fae32.svg" className="block h-[0.75rem] w-[0.9426875rem]" />
          </button>
          <div className="flex items-start gap-2">
            {testimonials.map((p, i) => (
              <button
                key={p.name}
                type="button"
                aria-label={`Show testimonial from ${p.name}`}
                onClick={() => go(i)}
                className={`h-[0.5rem] rounded-detail transition-all duration-500 ${i === index ? 'w-[2rem] bg-[#4a3aff]' : 'w-[0.5rem] bg-[rgba(0,0,0,0.2)] hover:bg-[rgba(0,0,0,0.4)]'}`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => go(index + 1, 1)}
            className="site-button site-button--icon size-[2.625rem]"
          >
            <img alt="" src="./assets/0515d.svg" className="block h-[0.75rem] w-[0.9426875rem]" />
          </button>
        </div>
      </div>
    </section>
  )
}
