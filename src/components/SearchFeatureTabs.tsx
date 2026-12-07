import { useState } from 'react'
import { CaseStudyLoopVideo } from './AutoplayVideo'

const tabs = [
  {
    id: 'spotlight',
    emoji: '🌟',
    label: 'WebMD Spotlight',
    heading: 'WebMD Spotlight',
    body: 'A prominent module displays useful condition and medication information, including definitions and quick links.',
    image: './assets/slots/10096.png',
    video: './assets/video/webmd-search-spotlight.mp4',
  },
  {
    id: 'filters',
    emoji: '🔎',
    label: 'Search Filters',
    heading: 'Search Filters',
    body: "Introduced content-type filters to help users filter search results by article, news, slideshow, and other content. This meant users didn't have to wade through content they weren't interested in and gave them more control over their search.",
    image: './assets/slots/14433.png',
    video: './assets/video/webmd-search-filters.mp4',
  },
  {
    id: 'slideshows',
    emoji: '🌠',
    label: 'Slideshows',
    heading: 'Slideshows',
    body: 'Redesigned how slideshow content appeared in the search results (more of an article layout, really). Clearer content hierarchy and a much improved presentation meant users could more easily preview relevant content and explore the visuals.',
    image: './assets/slots/14444.png',
    video: './assets/video/webmd-search-slideshows.mp4',
  },
]

/** Tabbed feature walkthrough: filter chips and pagination dots both drive the active slide. */
export default function SearchFeatureTabs() {
  const [active, setActive] = useState(0)
  const tab = tabs[active]
  return (
    <>
      <div role="tablist" className="hide-scrollbar flex w-full items-start gap-6 overflow-x-auto font-['Hanken_Grotesk:SemiBold'] text-[1rem] leading-[normal] font-semibold whitespace-nowrap">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            id={`search-feature-tab-${t.id}`}
            role="tab"
            aria-selected={i === active}
            aria-controls={`search-feature-panel-${t.id}`}
            type="button"
            onClick={() => setActive(i)}
            className={`flex shrink-0 items-center justify-center gap-3 rounded-detail px-3 py-[0.375rem] transition-all duration-300 hover:-translate-y-0.5 ${
              i === active ? 'bg-[#4a3aff] text-white shadow-[0_0.5rem_1.125rem_rgba(74,58,255,0.3)]' : 'bg-[#f5f5f5] text-black hover:bg-[#ebebeb]'
            }`}
          >
            <span>{t.emoji}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </div>
      {tabs.map((item, index) => <section key={item.id} id={`search-feature-panel-${item.id}`} role="tabpanel" className="w-full" aria-labelledby={`search-feature-tab-${item.id}`} data-readable-panel="" hidden={index !== active}>
        <div className="flex w-full flex-col items-start gap-4 [word-break:break-word]" style={index === active ? { animation: 'fade-up 0.5s cubic-bezier(0.22,1,0.36,1) both' } : undefined}>
          <h3 className="w-full font-['Hanken_Grotesk:Medium'] text-[1.5rem] leading-[2rem] font-medium text-[#0a0a0a]">{item.heading}</h3>
          <p className="w-full font-['Hanken_Grotesk:Regular'] text-[1rem] leading-[normal] font-normal text-black">{item.body}</p>
        </div>
      </section>)}
      <CaseStudyLoopVideo
        key={tab.video}
        src={tab.video}
        poster={tab.image}
        label={`${tab.label} product walkthrough`}
        className="case-study-loop-video--tab"
      />
      <div className="flex items-start gap-2">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            type="button"
            aria-label={`Show ${t.label}`}
            onClick={() => setActive(i)}
            className={`h-[0.5rem] rounded-detail transition-all duration-300 ${i === active ? 'w-[2rem] bg-[#4a3aff]' : 'w-[0.5rem] bg-[rgba(0,0,0,0.2)] hover:bg-[rgba(0,0,0,0.4)]'}`}
          />
        ))}
      </div>
    </>
  )
}
