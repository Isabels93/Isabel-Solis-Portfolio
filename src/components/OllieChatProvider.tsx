import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ComponentType, type CSSProperties, type ReactNode } from 'react'
import { usePath } from '../lib/router'
import { basePath } from '../lib/routes'
import { hasOllieAPI } from '../lib/ollie-api'
import { olliePageStarter } from '../lib/ollie-page-starters'
import homeConversation from '../data/ollie-home.json'
import './ollie-chat.css'

export type OllieSource = { path: string; section?: string; title: string }
export type OllieMessage = { id?: number; revealed?: number; contextPath?: string; role: 'user' | 'assistant'; text: string; source?: OllieSource; recommendations?: { to: string; label: string }[]; links?: { to: string; label: string }[] }
export type OllieChatState = {
  open: boolean; closing: boolean; focusOnOpen: boolean; setOpen: (open: boolean) => void; width: number; setWidth: (width: number) => void
  messages: OllieMessage[]; draft: string; setDraft: (draft: string) => void
  pending: boolean; busy: boolean; activity: string; ask: (question: string) => void; askAbout: (question: string, source: OllieSource) => void; activeSource?: OllieSource; clearSource: () => void; reset: () => void; error: string
}
const welcome: OllieMessage = { id: 0, revealed: 0, role: 'assistant', text: homeConversation.greeting }
const greetingFor = (path: string): OllieMessage => ({
  ...welcome,
  contextPath: path,
  text: path === '/' ? welcome.text : `Hi, I’m Ollie. ${olliePageStarter(path) ?? 'I can help you find your way back into Isabel’s work. What would you like to explore?'}`,
})
const activities = ['Sniffing for clues…', 'Fetching the details…', 'Pawing through notes…', 'Following the scent…', 'Digging a little deeper…', 'Wagging thoughtfully…', 'Chasing a good lead…', 'Perking up my ears…']
const OllieContext = createContext<OllieChatState | null>(null)
export function useOllieChat() {
  const value = useContext(OllieContext)
  if (!value) throw new Error('Ask Ollie requires its site-wide provider')
  return value
}

/** Conversation lives outside the route tree, so visiting a case study never clears it. */
export default function OllieChatProvider({ children }: { children: ReactNode }) {
  const path = usePath()
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const [focusOnOpen, setFocusOnOpen] = useState(false)
  const [width, setWidth] = useState(440)
  const [messages, setMessages] = useState<OllieMessage[]>(() => [greetingFor(path)])
  const [draft, setDraft] = useState('')
  const [activeSource, setActiveSource] = useState<OllieSource>()
  const [pending, setPending] = useState(false)
  const [activityIndex, setActivityIndex] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)
  const nextMessageId = useRef(1)
  const [error, setError] = useState('')
  const [Panel, setPanel] = useState<ComponentType | null>(null)
  const [loadError, setLoadError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const conversationStarted = useRef(false)
  const generation = useRef(0)
  const answerRequest = useRef<AbortController | null>(null)
  useEffect(() => () => answerRequest.current?.abort(), [])
  const pendingRef = useRef(false)
  const conversationProject = useRef<string | undefined>(undefined)
  const launcher = useRef<HTMLButtonElement>(null)
  const openRef = useRef(false)
  const closingRef = useRef(false)
  const closeRun = useRef(0)
  const closeTimer = useRef<number | undefined>(undefined)
  const closeAnimations = useRef<Animation[]>([])
  const restoreLauncherFocus = useRef(false)
  const stopCloseAnimations = () => {
    window.clearTimeout(closeTimer.current)
    closeAnimations.current.forEach(animation => animation.cancel())
    closeAnimations.current = []
  }

  const changeOpen = (next: boolean) => {
    const panel = document.getElementById('ollie-chat-panel')
    const page = document.getElementById('ollie-page-content')
    if (next) {
      restoreLauncherFocus.current = false
      closeRun.current++
      if (closingRef.current && panel && page) {
        const from = { transform: getComputedStyle(panel).transform, opacity: getComputedStyle(panel).opacity, width: page.getBoundingClientRect().width }
        stopCloseAnimations()
        const options: KeyframeAnimationOptions = { duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 100 : 240, easing: 'cubic-bezier(.22,1,.36,1)' }
        closeAnimations.current = [panel.animate([{ transform: from.transform, opacity: from.opacity }, { transform: 'none', opacity: 1 }], options), page.animate([{ width: `${from.width}px` }, { width: getComputedStyle(page).width }], options)]
      } else stopCloseAnimations()
      closingRef.current = false
      setClosing(false)
      openRef.current = true
      setFocusOnOpen(true)
      setOpen(true)
      return
    }
    if (!openRef.current || closingRef.current) return
    const run = ++closeRun.current
    const finish = () => {
      if (run !== closeRun.current) return
      closeRun.current++
      window.clearTimeout(closeTimer.current)
      closingRef.current = false
      openRef.current = false
      restoreLauncherFocus.current = true
      setOpen(false)
      setClosing(false)
      // Keep the final invisible frame until React removes the panel. Canceling
      // in requestAnimationFrame can expose its base styles before that commit.
    }
    if (!panel || !page || !launcher.current || typeof panel.animate !== 'function') { finish(); return }
    const current = { transform: getComputedStyle(panel).transform, opacity: getComputedStyle(panel).opacity, pageWidth: page.getBoundingClientRect().width }
    stopCloseAnimations()
    panel.style.animation = 'none'
    const box = panel.getBoundingClientRect()
    const target = launcher.current.getBoundingClientRect()
    const x = target.x + target.width / 2 - (box.x + box.width / 2)
    const y = target.y + target.height / 2 - (box.y + box.height / 2)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = reduced ? 100 : 360
    const options: KeyframeAnimationOptions = { duration, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }
    closingRef.current = true
    setClosing(true)
    closeAnimations.current = [panel.animate([{ transform: current.transform, opacity: current.opacity }, { transform: reduced ? 'none' : `translate(${x}px, ${y}px) scale(${target.width / box.width}, ${target.height / box.height})`, opacity: 0 }], options)]
    if (!reduced) {
      closeAnimations.current.push(page.animate([{ width: `${current.pageWidth}px` }, { width: '100%' }], options))
    }
    void closeAnimations.current[0].finished.then(finish).catch(() => {})
    closeTimer.current = window.setTimeout(finish, duration + 100)
  }

  useLayoutEffect(() => {
    if (open || !restoreLauncherFocus.current) return
    // The closed layout is now committed and the panel has been detached.
    stopCloseAnimations()
    restoreLauncherFocus.current = false
    launcher.current?.focus({ preventScroll: true })
  }, [open])

  // Decide once after hydration: desktop starts ready; mobile keeps the page visible.
  // A manual minimize remains in effect across client-side navigation.
  useEffect(() => {
    if (path !== '/ai' && !window.matchMedia('(max-width: 767px), (max-width: 1023px) and (pointer: coarse)').matches) {
      openRef.current = true
      setOpen(true)
    }
  }, [])
  useEffect(() => { if (path === '/ai') changeOpen(true) }, [path])
  useEffect(() => {
    const intercept = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = event.target instanceof Element ? event.target.closest('a') : null
      if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return
      const url = new URL(anchor.href, location.href)
      if (url.origin !== location.origin || url.pathname.replace(/\/+$/, '') !== `${basePath}ai`.replace(/\/+$/, '')) return
      event.preventDefault()
      changeOpen(true)
      window.dispatchEvent(new Event('ollie:opened'))
    }
    document.addEventListener('click', intercept, true)
    return () => document.removeEventListener('click', intercept, true)
  }, [])
  useEffect(() => {
    if (!open || Panel) return
    let active = true
    setLoadError(false)
    import('./OllieChatPanel').then(module => { if (active) setPanel(() => module.default) }).catch(() => { if (active) setLoadError(true) })
    return () => { active = false }
  }, [open, Panel, attempt])
  useEffect(() => () => { generation.current++; closeRun.current++; stopCloseAnimations() }, [])

  const typingIndex = messages.findIndex(message => message.role === 'assistant' && (message.revealed ?? message.text.length) < message.text.length)
  const typingMessage = messages[typingIndex]
  const busy = pending || (typingIndex > 0 && !typingMessage?.contextPath)

  const hasConversation = messages.some(message => message.role === 'user')
  const openerPath = messages[0]?.contextPath
  useEffect(() => {
    if (!open || closing || pending || draft.trim() || conversationStarted.current || hasConversation || openerPath === path) return
    const text = olliePageStarter(path)
    if (!text) return
    // Before a conversation starts, one welcome follows the visitor's page.
    // Once they send a message, navigation never inserts unsolicited turns.
    const timer = window.setTimeout(() => {
      if (conversationStarted.current) return
      const id = nextMessageId.current++
      setMessages(previous => previous.some(message => message.role === 'user') ? previous : [{ id, role: 'assistant', text, revealed: 0, contextPath: path }])
    }, 650)
    return () => window.clearTimeout(timer)
  }, [path, open, closing, pending, draft, hasConversation, openerPath])

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(preference.matches)
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    if (!pending) return
    const interval = window.setInterval(() => setActivityIndex(index => (index + 1) % activities.length), 1600)
    return () => window.clearInterval(interval)
  }, [pending])
  useEffect(() => {
    if (!Panel || !typingMessage || typingMessage.id === undefined) return
    const { id, text } = typingMessage
    const start = typingMessage.revealed ?? 0
    const began = performance.now()
    const duration = Math.min(6000, Math.max(900, (text.length - start) * 12))
    const reveal = () => {
      const count = reducedMotion ? text.length : Math.min(text.length, start + Math.floor((performance.now() - began) / duration * (text.length - start)))
      setMessages(previous => previous.map(message => message.id === id && message.revealed !== count ? { ...message, revealed: Math.max(message.revealed ?? 0, count) } : message))
      if (count === text.length) {
        if (typingIndex > 0) pendingRef.current = false
        return true
      }
      return false
    }
    if (reveal()) return
    const interval = window.setInterval(() => { if (reveal()) window.clearInterval(interval) }, 32)
    return () => window.clearInterval(interval)
  }, [Panel, typingMessage?.id, typingMessage?.text, reducedMotion])

  const ask = async (question: string, source = activeSource, preserveDraft = false) => {
    const text = question.trim().slice(0, 1500)
    if (!text || pendingRef.current) return
    conversationStarted.current = true
    pendingRef.current = true
    setPending(true)
    setActivityIndex(index => (index + 1 + Math.floor(Math.random() * (activities.length - 1))) % activities.length)
    setError('')
    if (!preserveDraft) setDraft('')
    const userId = nextMessageId.current++
    setMessages(previous => [...previous.map(message => ({ ...message, revealed: message.text.length })), { id: userId, role: 'user', text, source }])
    answerRequest.current?.abort()
    const controller = new AbortController()
    answerRequest.current = controller
    const request = ++generation.current
    const context = path
    let posted = false
    try {
      const minimumBeat = new Promise(resolve => window.setTimeout(resolve, hasOllieAPI ? 0 : reducedMotion ? 250 : 1350))
      const { replyToOllie } = await import('../lib/ollie-reply')
      const [response] = await Promise.all([replyToOllie(text, context, conversationProject.current, messages, controller.signal, source), minimumBeat])
      if (request !== generation.current) return
      conversationProject.current = response.project
      posted = true
      const id = nextMessageId.current++
      setMessages(previous => [...previous, { ...response.message, id, revealed: 0 }])
    } catch {
      if (request === generation.current) {
        setError('I couldn’t finish that reply just now. Your question is still here. Please try again.')
        if (!preserveDraft) setDraft(text)
      }
    } finally {
      if (request === generation.current) { if (!posted) pendingRef.current = false; setPending(false) }
    }
  }
  const askAbout = (question: string, source: OllieSource) => {
    if (pendingRef.current) return
    setActiveSource(source)
    changeOpen(true)
    void ask(question, source, true)
  }
  const reset = () => {
    setActiveSource(undefined)
    answerRequest.current?.abort()
    generation.current++
    pendingRef.current = false
    conversationProject.current = undefined
    conversationStarted.current = false
    setMessages([{ ...greetingFor(path), id: nextMessageId.current++ }]); setDraft(''); setPending(false); setError('')
  }
  const value: OllieChatState = { open, closing, focusOnOpen, setOpen: changeOpen, width, setWidth, messages, draft, setDraft, pending, busy, activity: activities[activityIndex], ask, askAbout, activeSource, clearSource: () => setActiveSource(undefined), reset, error }
  return <OllieContext.Provider value={value}>
    <div className={`ollie-layout ${open ? 'ollie-layout--open' : ''} ${closing ? 'ollie-layout--closing' : ''}`} style={{ '--ollie-requested-width': `${width}px` } as CSSProperties}>
    {children}
    {<button ref={launcher} type="button" className="ollie-launcher" onClick={() => changeOpen(true)} aria-label="Open Ask Ollie chat" aria-expanded={open && !closing} aria-hidden={open && !closing ? true : undefined} inert={open && !closing} tabIndex={open && !closing ? -1 : 0} aria-controls="ollie-chat-panel"><span className="ollie-launcher-chrome" aria-hidden="true"><span /></span><img src={`${basePath}assets/ollie-nav.webp`} alt="" width="32" height="32" /><span>Ask Ollie</span><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M20 11.5a8 8 0 0 1-8 8H5l-3 2v-10a9 9 0 0 1 18 0Z" /></svg></button>}
    {open && (Panel ? <Panel /> : <aside id="ollie-chat-panel" className="ollie-panel ollie-panel--loading" aria-label="Ask Ollie" aria-hidden={closing || undefined} inert={closing}><button type="button" className="site-button site-button--secondary" onClick={() => changeOpen(false)}>Close chat</button><p role="status">{loadError ? 'Chat couldn’t load. You can keep browsing and try again.' : 'Opening Ask Ollie…'}</p>{loadError && <button type="button" className="site-button" onClick={() => setAttempt(n => n + 1)}>Try loading chat again</button>}</aside>)}
    </div>
  </OllieContext.Provider>
}
