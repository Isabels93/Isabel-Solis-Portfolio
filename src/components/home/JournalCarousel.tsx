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
    'site-button site-button--icon size-[2.625rem]'

  return (
    <section className="section-shell flex w-full flex-col items-start bg-white">
      <div className="flex w-full flex-col items-start section-gap">
        <div className="flex w-full items-center justify-between gap-6 max-sm:flex-col max-sm:items-start">
          <div className="flex min-w-px flex-1 flex-col items-start gap-3 text-left [word-break:break-word]">
            <p className="w-full font-['Montserrat:Regular'] text-[0.75rem] leading-[1rem] tracking-[0.1rem] text-[#444] uppercase">FROM My JOURNAL</p>
            <p className="w-full font-['Hanken_Grotesk:SemiBold'] text-[1.625rem] leading-[normal] font-semibold text-black md:text-[2rem] lg:text-[2.25rem]">Things I’m thinking about lately.</p>
          </div>
          <PrimaryButton to="/journal">View Journal</PrimaryButton>
        </div>

        <div ref={scroller} onScroll={measure} className="hide-scrollbar flex w-full snap-x snap-mandatory items-start gap-6 overflow-x-auto">
          {journalPosts.map((post, i) => (
            <a key={post.title} href={post.url} target="_blank" rel="noreferrer" aria-label={`Read ${post.title} on Medium`} className="group flex w-full max-w-[26.75rem] shrink-0 snap-start flex-col items-start bg-white">
              <div className="relative aspect-[428.2578125/321.1875] w-full shrink-0 overflow-hidden rounded-panel">
                {post.video ? (
                  <>
                    <img loading="lazy" decoding="async" src={post.image} alt="" className="absolute inset-0 size-full object-cover" />
                    <AutoplayVideo deferPoster src={post.video} poster={post.image} label={`${post.title} article preview`} className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </>
                ) : (
                  <img loading="lazy" decoding="async" alt="" src={post.image} className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                )}
                <span className="absolute top-3 left-3 flex items-center gap-2 rounded-detail bg-black px-3 py-[0.375rem] font-['Hanken_Grotesk:SemiBold'] text-[0.875rem] leading-[normal] font-semibold text-white">
                  <img alt="" src="./assets/08e51.svg" className="block h-[0.75rem] w-[0.9426875rem] brightness-0 invert" />
                  Medium
                </span>
              </div>
              <div className="flex w-full items-center justify-between gap-3 p-4">
                <div className="flex min-w-px flex-1 flex-col items-start gap-3">
                  <p
                    className={`w-full truncate leading-[normal] text-[#15140f] ${
                      i === 0 ? "font-['Hanken_Grotesk:SemiBold'] text-[1rem] font-semibold" : "font-['Bricolage_Grotesque:SemiBold'] text-[1rem] font-semibold tracking-[-0.02rem]"
                    }`}
                    style={i === 0 ? undefined : { fontVariationSettings: '"opsz" 14, "wdth" 100' }}
                  >
                    {post.title}
                  </p>
                  <div className="flex h-[1.645rem] items-start gap-[0.375rem]">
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

        <div className="flex w-full items-start justify-between gap-6">
          <div className="flex h-[3.0625rem] min-w-px max-w-[72rem] flex-1 items-center">
            <div className="relative h-[0.1875rem] w-full overflow-hidden rounded-detail bg-[#f5f5f5]">
              <div className="absolute top-0 h-[0.1875rem] rounded-detail bg-[#4a3aff] transition-[left,width] duration-200" style={{ left: `${progress.left}%`, width: `${progress.width}%` }} />
            </div>
          </div>
          <div className="flex items-start gap-2">
            <button type="button" aria-label="Previous posts" disabled={edge.start} onClick={() => step(-1)} className={arrowBtn}>
              <img alt="" src="./assets/fae32.svg" className="block h-[0.75rem] w-[0.9426875rem]" />
            </button>
            <button type="button" aria-label="Next posts" disabled={edge.end} onClick={() => step(1)} className={arrowBtn}>
              <img alt="" src="./assets/0515d.svg" className="block h-[0.75rem] w-[0.9426875rem]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
