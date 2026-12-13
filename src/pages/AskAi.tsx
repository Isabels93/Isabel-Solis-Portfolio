import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import { DotBackground, PageTag } from '../components/ui'
import { useOllieChat } from '../components/OllieChatProvider'

export default function AskAi() {
  const chat = useOllieChat()
  return <div className="w-full bg-white">
    <DotBackground className="section-shell"><SiteNav /><div className="hero-frame mt-8 flex flex-col items-start gap-6"><PageTag>Ask Ollie</PageTag><div className="hero-card hero-card--padded flex flex-col items-start gap-6 rounded-panel border border-[#e5e5e5] bg-white"><h1 className="site-display-title text-balance leading-tight font-semibold">A little company while you explore.</h1><p className="max-w-[48ch] text-pretty text-[1.125rem] leading-relaxed">Ask Ollie about Isabel’s work, find a case study worth opening, or get some context about a project. Your conversation stays with you as you browse.</p><button type="button" className="site-button" onClick={() => chat.setOpen(true)}>Open Ask Ollie</button></div></div></DotBackground>
    <SiteFooter />
  </div>
}
