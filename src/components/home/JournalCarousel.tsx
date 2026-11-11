import { useCallback, useEffect, useRef, useState } from 'react'
import { journalPosts } from '../../data/journal'
import AutoplayVideo from '../AutoplayVideo'
import { CircleArrow, PrimaryButton, Tag } from '../ui'

/** Horizontally scrolling journal strip with a live progress bar and arrow controls. */
export default function JournalCarousel() {
  const scroller = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState({ left: 0, width: 14.7 })
  const [edge, setEdge] = useState({ start: true, end: false })

  const measure = useCallback(() => {
    const el = scroller.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const width = Math.min(100, (el.clientWidth / el.scrollWidth) * 100)
    const left = max > 0 ? (el.scrollLeft / max) * (100 - width) : 0
    setProgress({ left, width })
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft >= max - 4 })
  }, [])

  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  const step = (dir: 1 | -1) => {
    const el = scroller.current
    if (!el) return
    el.scrollBy({ left: dir * (428 + 24), behavior: 'smooth' })
  }

  const arrowBtn =
    'flex size-[42px] items-center justify-center rounded-[100px] border border-solid border-[#ebebeb] bg-white p-3 transition-all duration-300 hover:border-[#4a3aff] hover:shadow-[0_6px_14px_rgba(74,58,255,0.2)] active:scale-90 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#ebebeb] disabled:hover:shadow-none'

  return (
    <section className="flex w-full flex-col items-start bg-white py-12 pl-5 md:py-16 lg:py-[80px] md:pl-10 lg:pl-[40px]">
      <div className="flex w-full flex-col items-start gap-6 md:gap-[60px]">
        <div className="flex w-full items-center justify-between gap-6 pr-5 md:pr-10 lg:pr-[40px] max-sm:flex-col max-sm:items-start">
          <div className="flex min-w-px flex-1 flex-col items-start gap-3 text-left [word-break:break-word]">
            <p className="w-full font-['Montserrat:Regular'] text-[12px] leading-[16px] tracking-[1.6px] text-[#444] uppercase">FROM My JOURNAL</p>
            <p className="w-full font-['Hanken_Grotesk:SemiBold'] text-[26px] leading-[normal] font-semibold text-black md:text-[32px] lg:text-[36px]">Things I’m thinking about lately.</p>
          </div>
          <PrimaryButton to="/journal">View Journal</PrimaryButton>
        </div>

        <div ref={scroller} onScroll={measure} className="hide-scrollbar flex w-full snap-x snap-mandatory items-start gap-6 overflow-x-auto pr-5 md:pr-10 lg:pr-[40px]">
          {journalPosts.map((post, i) => (
            <a key={post.title} href={post.url} target="_blank" rel="noreferrer" aria-label={`Read ${post.title} on Medium`} className="group flex w-[min(428px,80vw)] shrink-0 snap-start flex-col items-start bg-white md:w-[428.258px]">
              <div className="relative aspect-[428.2578125/321.1875] w-full shrink-0 overflow-hidden rounded-[16px]">
                {post.video ? (
                  <AutoplayVideo src={post.video} poster={post.image} label={`${post.title} article preview`} className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                ) : (
                  <img alt="" src={post.image} className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                )}
                <span className="absolute top-3 left-3 flex items-center gap-2 rounded-[16777200px] bg-black px-3 py-[6px] font-['Hanken_Grotesk:SemiBold'] text-[14px] leading-[normal] font-semibold text-white">
                  <img alt="" src="./assets/08e51.svg" className="block h-[12px] w-[15.083px] brightness-0 invert" />
                  Medium
                </span>
              </div>
              <div className="flex w-full items-center justify-between gap-3 p-4">
                <div className="flex min-w-px flex-1 flex-col items-start gap-3">
                  <p
                    className={`w-full truncate leading-[normal] text-[#15140f] ${
                      i === 0 ? "font-['Hanken_Grotesk:SemiBold'] text-[16px] font-semibold" : "font-['Bricolage_Grotesque:SemiBold'] text-[16px] font-semibold tracking-[-0.32px]"
                    }`}
                    style={i === 0 ? undefined : { fontVariationSettings: '"opsz" 14, "wdth" 100' }}
                  >
                    {post.title}
                  </p>
                  <div className="flex h-[26.32px] items-start gap-[6px]">
                    {post.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </div>
                <CircleArrow />
              </div>
            </a>
          ))}
        </div>

        <div className="flex w-full items-start justify-between gap-6 pr-5 md:pr-10 lg:pr-[40px]">
          <div className="flex h-[49px] min-w-px max-w-[1152px] flex-1 items-center">
            <div className="relative h-[3px] w-full overflow-hidden rounded-[100px] bg-[#f5f5f5]">
              <div className="absolute top-0 h-[3px] rounded-[16777200px] bg-[#4a3aff] transition-[left,width] duration-200" style={{ left: `${progress.left}%`, width: `${progress.width}%` }} />
            </div>
          </div>
          <div className="flex items-start gap-2">
            <button type="button" aria-label="Previous posts" disabled={edge.start} onClick={() => step(-1)} className={arrowBtn}>
              <img alt="" src="./assets/fae32.svg" className="block h-[12px] w-[15.083px]" />
            </button>
            <button type="button" aria-label="Next posts" disabled={edge.end} onClick={() => step(1)} className={arrowBtn}>
              <img alt="" src="./assets/0515d.svg" className="block h-[12px] w-[15.083px]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
