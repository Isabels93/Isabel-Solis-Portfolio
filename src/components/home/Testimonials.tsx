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
    <section className="flex w-full flex-col items-start bg-[#f3f5fd] px-6 py-8 md:p-10 lg:px-[40px] lg:py-[80px]">
      <div
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        className="flex w-full flex-col items-end justify-center gap-[18px] overflow-hidden rounded-[24px] border border-solid border-[#e6e6e6] bg-white p-6 md:p-10 lg:p-[60px]"
      >
        <div
          key={index}
          className="flex w-full flex-col gap-[18px]"
          style={{ animation: `${dir === 1 ? 'slide-in-right' : 'slide-in-left'} 0.55s cubic-bezier(0.22,1,0.36,1) both` }}
        >
          <div className="flex w-full flex-col items-start gap-[18px]">
            <img alt="" src="./assets/6626a.svg" className="block h-[18.048px] w-[24px]" />
            <p className="w-full font-['Hanken_Grotesk:Bold'] text-[18px] leading-[26px] font-bold text-[#16130f] [word-break:break-word]">{t.quote}</p>
          </div>
          <div className="flex w-full items-center gap-[18px]">
            <div className="relative size-[60px] shrink-0">
              <img alt={t.name} src={t.avatar} className="absolute -top-3 -left-3 block size-[84px] max-w-none" />
            </div>
            <div className="flex min-w-px flex-1 flex-col items-start gap-[6px] [word-break:break-word]">
              <p className="w-full font-['Hanken_Grotesk:Medium'] text-[24px] leading-[32px] font-medium text-[#16130f]">{t.name}</p>
              <p className="w-full font-['Hanken_Grotesk:Regular'] text-[14px] leading-[normal] font-normal text-[rgba(0,0,0,0.5)]">{t.role}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => go(index - 1, -1)}
            className="flex size-[42px] items-center justify-center rounded-[100px] border border-solid border-[#ebebeb] bg-white p-3 transition-all duration-300 hover:-translate-x-0.5 hover:border-[#4a3aff] hover:shadow-[0_6px_14px_rgba(74,58,255,0.2)] active:scale-90"
          >
            <img alt="" src="./assets/fae32.svg" className="block h-[12px] w-[15.083px]" />
          </button>
          <div className="flex items-start gap-2">
            {testimonials.map((p, i) => (
              <button
                key={p.name}
                type="button"
                aria-label={`Show testimonial from ${p.name}`}
                onClick={() => go(i)}
                className={`h-[8px] rounded-[16777200px] transition-all duration-500 ${i === index ? 'w-[32px] bg-[#4a3aff]' : 'w-[8px] bg-[rgba(0,0,0,0.2)] hover:bg-[rgba(0,0,0,0.4)]'}`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => go(index + 1, 1)}
            className="flex size-[42px] items-center justify-center rounded-[100px] border border-solid border-[#ebebeb] bg-white p-3 transition-all duration-300 hover:translate-x-0.5 hover:border-[#4a3aff] hover:shadow-[0_6px_14px_rgba(74,58,255,0.2)] active:scale-90"
          >
            <img alt="" src="./assets/0515d.svg" className="block h-[12px] w-[15.083px]" />
          </button>
        </div>
      </div>
    </section>
  )
}
