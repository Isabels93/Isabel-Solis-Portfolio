import { useId, useState, type KeyboardEvent } from 'react'
import { CaseStudyLoopVideo } from './AutoplayVideo'
import type { PortfolioVideo } from '../data/portfolioVideos'

type Clip = { label: string; caption: string; media: PortfolioVideo }

/** Alternate project recordings share one player so inactive views do not download. */
export default function CaseVideoGallery({ label, clips }: { label: string; clips: Clip[] }) {
  const id = useId()
  const [active, setActive] = useState(0)
  const clip = clips[active]
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next = event.key === 'ArrowRight' ? (active + 1) % clips.length
      : event.key === 'ArrowLeft' ? (active + clips.length - 1) % clips.length
      : event.key === 'Home' ? 0 : event.key === 'End' ? clips.length - 1 : null
    if (next === null) return
    event.preventDefault()
    setActive(next)
    event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus()
  }
  return <div className="flex w-full min-w-0 flex-col gap-4" data-case-video-gallery={label}>
    <div role="tablist" aria-label={`${label} views`} className="flex w-full gap-3 overflow-x-auto" onKeyDown={onKeyDown}>
      {clips.map((item, index) => <button key={item.label} type="button" role="tab" id={`${id}-tab-${index}`} aria-controls={`${id}-panel`} aria-selected={active === index} tabIndex={active === index ? 0 : -1} className="site-choice shrink-0 whitespace-nowrap" onClick={() => setActive(index)}>{item.label}</button>)}
    </div>
    <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} className="flex w-full min-w-0 flex-col gap-3">
      <CaseStudyLoopVideo key={clip.media.src} {...clip.media} label={clip.caption} aspectRatio="16 / 9" staticWhenReducedMotion />
      <p className="text-[0.875rem] leading-relaxed text-[#555]">{clip.caption}</p>
    </div>
  </div>
}
