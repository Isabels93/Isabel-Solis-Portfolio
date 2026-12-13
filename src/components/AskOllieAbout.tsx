import { useOllieChat, type OllieSource } from './OllieChatProvider'
import { caseContext, questionForContext } from '../lib/ollie-context'
import { basePath } from '../lib/routes'
import './ollie-inline.css'
import ActionArrow from './ActionArrow'

export default function AskOllieAbout({ projectId, sectionId, source: supplied, question, label = 'Ask Ollie', className = '' }: { projectId?: string; sectionId?: string; source?: OllieSource; question?: string; label?: string; className?: string }) {
  const chat = useOllieChat()
  const source = supplied ?? (projectId ? caseContext(projectId, sectionId) : undefined)
  if (!source) return null
  return <button type="button" className={`ollie-inline ollie-context-action ${className}`} aria-label={`${label} about ${source.title}`} aria-controls="ollie-chat-panel" title={chat.busy ? 'Ollie is finishing a reply' : `Discuss ${source.title} with Ollie`} disabled={chat.busy} onClick={event => { event.stopPropagation(); chat.askAbout(question ?? questionForContext(source), source) }}>
    <img src={`${basePath}assets/ollie-nav.webp`} alt="" width="24" height="24" />
    <span>{label}</span><span aria-hidden="true"><ActionArrow /></span>
  </button>
}
