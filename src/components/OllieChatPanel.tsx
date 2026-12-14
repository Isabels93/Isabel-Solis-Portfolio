import { hasOllieAPI } from '../lib/ollie-api'
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Link, usePath } from '../lib/router'
import { basePath, publicPages } from '../lib/routes'
import { useOllieChat } from './OllieChatProvider'
import OllieAmbience from './OllieAmbience'
import homeConversation from '../data/ollie-home.json'

const desktopBounds = () => ({ min: 340, max: Math.min(760, Math.floor(window.innerWidth * .52), window.innerWidth - 420) })
const clamp = (value: number) => { const { min, max } = desktopBounds(); return Math.round(Math.max(min, Math.min(max, value))) }
const isMobile = () => window.matchMedia('(max-width: 767px), (max-width: 1023px) and (pointer: coarse)').matches

export default function OllieChatPanel() {
  const chat = useOllieChat()
  const path = usePath()
  const page = publicPages.find(item => item.path === path)
  const [mobile, setMobile] = useState(isMobile)
  const [resizing, setResizing] = useState(false)
  const [composing, setComposing] = useState(false)
  const [viewport, setViewport] = useState(() => ({ height: window.visualViewport?.height ?? window.innerHeight, top: window.visualViewport?.offsetTop ?? 0 }))
  const initialMessageCount = useRef(chat.messages.length)
  const panelRef = useRef<HTMLElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const followLog = useRef(true)
  const logRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const drag = useRef<{ start: number; width: number } | null>(null)
  const [bounds, setBounds] = useState(desktopBounds)
  const width = clamp(chat.width)
  const keyboardOpen = mobile && composing && (window.innerHeight - viewport.height > 120 || viewport.height < 620)

  useEffect(() => {
    const updateViewport = () => setViewport({ height: window.visualViewport?.height ?? window.innerHeight, top: window.visualViewport?.offsetTop ?? 0 })
    window.addEventListener('resize', updateViewport)
    window.visualViewport?.addEventListener('resize', updateViewport)
    window.visualViewport?.addEventListener('scroll', updateViewport)
    return () => { window.removeEventListener('resize', updateViewport); window.visualViewport?.removeEventListener('resize', updateViewport); window.visualViewport?.removeEventListener('scroll', updateViewport) }
  }, [])
  useEffect(() => {
    const update = () => { setMobile(isMobile()); setBounds(desktopBounds()); chat.setWidth(clamp(chat.width)) }
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [chat.width])
  useEffect(() => {
    if (!chat.focusOnOpen || chat.closing) return
    // Focusing a textarea on touch would hide half the introduction behind the keyboard.
    if (isMobile()) closeRef.current?.focus({ preventScroll: true })
    else inputRef.current?.focus({ preventScroll: true })
  }, [chat.focusOnOpen, chat.closing])
  useEffect(() => {
    const log = logRef.current
    if (log && followLog.current) log.scrollTo({ top: log.scrollHeight, behavior: 'instant' })
  }, [chat.messages, chat.pending, chat.error, viewport.height])
  useLayoutEffect(() => {
    if (!mobile) return
    const body = document.body, html = document.documentElement
    const scroll = { left: window.scrollX, top: window.scrollY }
    const location = window.location.href
    const oldBody = { position: body.style.position, top: body.style.top, left: body.style.left, width: body.style.width, overflow: body.style.overflow, overscrollBehavior: body.style.overscrollBehavior }
    const oldHtml = { overflow: html.style.overflow, overscrollBehavior: html.style.overscrollBehavior }
    const content = document.getElementById('ollie-page-content')
    const wasInert = content?.inert ?? false
    // iOS can pan the page behind a keyboard even with overflow hidden alone.
    Object.assign(body.style, { position: 'fixed', top: `${-scroll.top}px`, left: `${-scroll.left}px`, width: '100%', overflow: 'hidden', overscrollBehavior: 'none' })
    Object.assign(html.style, { overflow: 'hidden', overscrollBehavior: 'none' })
    if (content) content.inert = true
    return () => {
      Object.assign(body.style, oldBody)
      Object.assign(html.style, oldHtml)
      if (content) content.inert = wasInert
      // A source link should land on its destination, not the previous page's scroll.
      if (window.location.href === location) window.scrollTo({ ...scroll, behavior: 'instant' })
      else if (window.location.hash) {
        // SectionNavigation may have tried to scroll while the body was fixed.
        try { document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView({ block: 'start', behavior: 'instant' }) }
        catch { /* Ignore a malformed fragment, like the route's section helper. */ }
      }
    }
  }, [mobile])
  useLayoutEffect(() => {
    if (!mobile || !inputRef.current) return
    const input = inputRef.current
    input.style.height = '0px'
    input.style.height = `${Math.max(44, Math.min(input.scrollHeight, 96, viewport.height * .25))}px`
    return () => { input.style.height = '' }
  }, [mobile, chat.draft, viewport.height])
  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (chat.closing) return
      if (event.key === 'Escape' && !document.querySelector('[aria-label^="Image viewer:"]')) { event.preventDefault(); chat.setOpen(false) }
      if (event.key !== 'Tab' || !mobile) return
      const controls = Array.from(panelRef.current?.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], textarea, [tabindex="0"]') ?? [])
      const first = controls[0], last = controls[controls.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [mobile, chat.setOpen, chat.closing])

  const startResize = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { start: event.clientX, width }
    setResizing(true)
  }
  const resize = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return
    chat.setWidth(clamp(drag.current.width + drag.current.start - event.clientX))
  }
  const finishResize = () => { drag.current = null; setResizing(false) }
  const resizeWithKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 64 : 24
    const next = event.key === 'ArrowLeft' ? width + step : event.key === 'ArrowRight' ? width - step : event.key === 'Home' ? bounds.min : event.key === 'End' ? bounds.max : null
    if (next !== null) { event.preventDefault(); chat.setWidth(clamp(next)) }
  }
  const ask = (question: string) => { followLog.current = true; chat.ask(question) }
  const suggestions = path === '/' ? homeConversation.suggestions.map(item => item.question) : path.startsWith('/portfolio/') && page && !['/portfolio/brand', '/portfolio/engineering', '/portfolio/design-systems', '/portfolio/artificial-intelligence'].includes(path)
    ? ['Tell me about this project', 'What was the challenge?', 'How does this apply to other industries?']
    : ['Where should I start?', 'How does Isabel work with engineers?', 'Is Isabel available for remote work?']
  const newChat = <button type="button" onClick={() => { followLog.current = true; chat.reset() }} className="ollie-new-chat" aria-label="New chat" title="New chat"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-6" /><path d="M16 3a2.121 2.121 0 0 1 3 3l-9 9-4 1 1-4Z" /></svg></button>
  const activeSource = chat.activeSource && <div className="ollie-active-source"><span>Discussing</span><Link to={`${chat.activeSource.path}${chat.activeSource.section ? '#' + chat.activeSource.section : ''}`} onClick={() => { if (mobile) chat.setOpen(false) }}>{chat.activeSource.title}</Link><button type="button" aria-label="Clear selected topic" title="Clear selected topic" onClick={chat.clearSource}>×</button></div>

  return <>{mobile && <div className="ollie-mobile-backdrop" aria-hidden="true" />}
  <aside ref={panelRef} id="ollie-chat-panel" className={`ollie-panel ollie-panel--ready ${resizing ? 'ollie-panel--resizing' : ''} ${mobile && composing ? 'ollie-panel--composing' : ''} ${keyboardOpen ? 'ollie-panel--keyboard' : ''} ${viewport.height < 620 ? 'ollie-panel--compact' : ''} ${viewport.height < 480 ? 'ollie-panel--short' : ''}`} style={{ width: mobile ? '100%' : width, height: mobile ? viewport.height : undefined, top: mobile ? viewport.top : undefined }} role={mobile ? 'dialog' : 'complementary'} aria-modal={mobile ? true : undefined} aria-hidden={chat.closing || undefined} inert={chat.closing} aria-labelledby="ollie-chat-title">
    <OllieAmbience active={chat.busy || chat.messages.some(message => message.role === 'assistant' && (message.revealed ?? message.text.length) < message.text.length)} />
    {!mobile && <div role="separator" tabIndex={0} aria-label="Resize Ask Ollie panel" aria-controls="ollie-chat-panel" aria-orientation="vertical" aria-valuemin={bounds.min} aria-valuemax={bounds.max} aria-valuenow={width} aria-valuetext={`${width} pixels wide`} className="ollie-resize-handle" onPointerDown={startResize} onPointerMove={resize} onPointerUp={finishResize} onPointerCancel={finishResize} onLostPointerCapture={finishResize} onKeyDown={resizeWithKeys}><span /></div>}
    <header className="ollie-panel-header"><span className="ollie-panel-avatar"><span className="ollie-avatar-chrome" aria-hidden="true"><span /></span><picture><source media="(prefers-reduced-motion: reduce)" srcSet={`${basePath}assets/ollie-nav.webp`} /><source type="image/webp" srcSet={`${basePath}assets/ollie-ai-avatar-192.webp`} /><img src={`${basePath}assets/ollie-ai-avatar.gif`} alt="" width="44" height="44" /></picture></span><div><h2 id="ollie-chat-title">Ask Ollie</h2><p>{mobile ? `Exploring: ${page?.title ?? 'Isabel’s portfolio'}` : 'A little help exploring Isabel’s work'}</p></div>{mobile && newChat}<button ref={closeRef} type="button" className="ollie-icon-button" aria-label="Minimize Ask Ollie chat" title="Minimize chat" onClick={() => chat.setOpen(false)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14" /></svg></button></header>
    {!mobile && <div className="ollie-context"><span>Exploring: {page?.title ?? 'Isabel’s portfolio'}</span>{newChat}</div>}
    {!mobile && activeSource}
    <div ref={logRef} role="log" aria-label="Conversation with Ollie" aria-live="polite" aria-relevant="additions" className="ollie-chat-log" onScroll={event => { const log = event.currentTarget; followLog.current = log.scrollHeight - log.scrollTop - log.clientHeight < 48 }}>
      {mobile && activeSource}
      {chat.messages.map((message, index) => {
        const typing = message.role === 'assistant' && (message.revealed ?? message.text.length) < message.text.length
        const visible = message.text.slice(0, message.revealed ?? message.text.length)
        return <div key={message.id ?? index} data-ollie-context={message.contextPath} data-ollie-typing={typing ? 'true' : undefined} className={`ollie-message ollie-message--${message.role} ${initialMessageCount.current === 1 && index === 0 ? 'ollie-message--welcome' : index >= initialMessageCount.current ? 'ollie-message--new' : ''}`}>
          <span className="ollie-speaker">{message.role === 'assistant' ? 'Ollie' : 'You'}</span>
          {message.role === 'assistant' ? <><p className="sr-only">{message.text}</p><p aria-hidden="true" data-ollie-typed-text>{visible}{typing && <span className="ollie-typing-caret" />}</p></> : <p>{message.text}</p>}
          {!typing && message.links && <ul className="ollie-source-links">{message.links.map(link => <li key={link.to}><Link to={link.to} onClick={() => { if (mobile && !/^https?:/.test(link.to)) chat.setOpen(false) }}>{link.label}<span aria-hidden="true"> {/^(?:https?:|\/\/)/.test(link.to) ? '↗' : '→'}</span></Link></li>)}</ul>}
        </div>
      })}
      {chat.pending && <div role="status" className="ollie-thinking"><span className="sr-only">Ollie is preparing a reply.</span><span className="ollie-dog-activity" aria-hidden="true"><svg className="ollie-thought-paw" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><ellipse cx="5" cy="8" rx="2.3" ry="3" transform="rotate(-25 5 8)"/><ellipse cx="10" cy="5" rx="2.2" ry="3"/><ellipse cx="15.5" cy="5.5" rx="2.2" ry="3" transform="rotate(15 15.5 5.5)"/><ellipse cx="20" cy="9" rx="2.1" ry="2.8" transform="rotate(30 20 9)"/><path d="M6 17c0-3 3-6 6-6s6 3 6 6c0 5-4 2-6 2s-6 3-6-2Z"/></svg><span>{chat.activity}</span><span className="ollie-activity-dots"><i/><i/><i/></span></span></div>}

    </div>
    {!chat.messages.some(message => message.role === 'user') && <div className="ollie-suggestions" aria-label="Suggested questions">{suggestions.map(question => <button key={question} type="button" onClick={() => ask(question)} disabled={chat.busy}>{question}<span aria-hidden="true"> →</span></button>)}</div>}
    <div className="ollie-composer-area">
      {chat.error && <p role="alert" className="ollie-error">{chat.error}</p>}
      {/* Only the message field condenses the composer; focusing Send must not move it mid-tap. */}
      <form className="ollie-composer" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setComposing(false) }} onSubmit={event => { event.preventDefault(); ask(chat.draft); inputRef.current?.focus({ preventScroll: true }) }}><label htmlFor="ollie-message" className="sr-only">Message Ollie</label><textarea onFocus={() => setComposing(true)} ref={inputRef} id="ollie-message" value={chat.draft} maxLength={1500} rows={mobile ? 1 : 2} placeholder="Ask about Isabel or a project…" onChange={event => chat.setDraft(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing && !mobile) { event.preventDefault(); if (!chat.busy) ask(chat.draft) } }} /><button type="submit" className="ollie-send" aria-label="Send message" disabled={chat.busy || !chat.draft.trim()}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m5 12 7-7 7 7M12 5v14" /></svg></button></form>
      <p className="ollie-footnote">{hasOllieAPI ? 'AI answers based on this portfolio. Confirm important details with Isabel.' : 'Answers drawn from this portfolio. Follow the source links for the full story.'}</p>
    </div>
  </aside></>
}
