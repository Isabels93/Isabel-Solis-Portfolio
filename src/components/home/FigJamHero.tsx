import { useCallback, useEffect, useRef, useState, type PointerEvent as RPointerEvent, type ReactNode } from 'react'
import SiteNav from '../SiteNav'
import AutoplayVideo from '../AutoplayVideo'
import LogoSticker from '../LogoSticker'
import CollaboratorCursors from './CollaboratorCursors'
import InteractiveDotPattern from '../InteractiveDotPattern'
import HeroFlowDiagram, { type HeroFlowHandle } from './HeroFlowDiagram'
import { SocialButtons } from '../SiteFooter'
import { PrimaryButton } from '../ui'
import { Link } from '../../lib/router'
import { layoutPixels } from '../../lib/layout'

/* ------------------------------------------------------------------ */
/* A small FigJam-style whiteboard that lives behind the hero copy.    */
/* Drag the avatar, polaroids and flow steps; add sticky notes, stamps,  */
/* marker strokes, and cursor chat; watch collaborators roam around.   */
/* ------------------------------------------------------------------ */

type Tool = 'select' | 'sticky' | 'stamp' | 'marker'
type Pt = { x: number; y: number }

type Piece = {
  id: string
  kind: 'avatar' | 'polaroid' | 'sticker'
  src: string
  rot: number
  alt: string
}

const PIECES: Piece[] = [
  { id: 'avatar', kind: 'avatar', src: './assets/isabel-ollie-home-672.webp', rot: 0, alt: 'Isabel Solis with her dog, Ollie' },
  { id: 'ux-schedule', kind: 'polaroid', src: './assets/hero/ux-schedule-loop.mp4', rot: -15, alt: 'Animated mobile scheduling prototype: choose a day, select a time, and confirm a booking' },
  { id: 'ux-motion', kind: 'polaroid', src: './assets/hero/ux-mobile-loop.mp4', rot: 15, alt: 'Animated mobile UI prototype: search, browse results, and save a selection' },
  { id: 'claude', kind: 'sticker', src: './assets/logos/claude.webp', rot: -8, alt: 'Claude logo sticker' },
  { id: 'figma', kind: 'sticker', src: './assets/logos/figma.webp', rot: 10, alt: 'Figma logo sticker' },
  { id: 'chatgpt', kind: 'sticker', src: './assets/logos/chatgpt.svg', rot: -10, alt: 'ChatGPT logo sticker' },
  { id: 'react', kind: 'sticker', src: './assets/logos/react.webp', rot: -8, alt: 'React logo sticker' },
  { id: 'github', kind: 'sticker', src: './assets/logos/github.webp', rot: 8, alt: 'GitHub logo sticker' },
  { id: 'angular', kind: 'sticker', src: './assets/logos/angular.webp', rot: 8, alt: 'Angular logo sticker' },
]

const STICKY_COLORS = ['#ffe58a', '#ffc9de', '#bfe7ff', '#c8f2c2', '#e3d3ff']
const STAMPS = ['❤️', '⭐', '👍', '🎉', '✨', '🔥']


type Sticky = { id: number; x: number; y: number; color: string; rot: number; text: string; fresh: boolean }
type Stamp = { id: number; x: number; y: number; emoji: string; rot: number }
type Stroke = { id: number; pts: Pt[] }
type Bubble = { id: number; x: number; y: number; text: string }

let uid = 1

/* ------------------------------ icons ------------------------------ */
const ToolIcon = {
  select: (
    <svg width="1.125rem" height="1.125rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M5 3l14 7-6 2-2 6L5 3z" />
    </svg>
  ),
  sticky: (
    <svg width="1.125rem" height="1.125rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M4 4h16v10l-6 6H4V4z" />
      <path d="M14 20v-6h6" />
    </svg>
  ),
  stamp: (
    <svg width="1.125rem" height="1.125rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
    </svg>
  ),
  marker: (
    <svg width="1.125rem" height="1.125rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <path d="M4 20l1-4L16 5l3 3L8 19l-4 1z" />
      <path d="M14 7l3 3" />
    </svg>
  ),
}

/* ------------------------------ component ------------------------------ */
export default function FigJamHero() {
  const board = useRef<HTMLElement>(null)
  const flowDiagram = useRef<HeroFlowHandle>(null)
  const [tool, setTool] = useState<Tool>('select')
  const [positions, setPositions] = useState<Record<string, Pt>>({})
  const [dragId, setDragId] = useState<string | null>(null)
  const [tilt, setTilt] = useState(0)
  const [order, setOrder] = useState<string[]>(PIECES.map((p) => p.id))
  const [stickies, setStickies] = useState<Sticky[]>([])
  const [stamps, setStamps] = useState<Stamp[]>([])
  const [strokes, setStrokes] = useState<Stroke[]>([])
  const [bubbles, setBubbles] = useState<Bubble[]>([])
  const [history, setHistory] = useState<{ type: 'sticky' | 'stamp' | 'stroke' | 'flow'; id: number }[]>([])
  const [pointer, setPointer] = useState<Pt | null>(null)
  const [chat, setChat] = useState<{ open: boolean; text: string }>({ open: false, text: '' })
  const [stampIdx, setStampIdx] = useState(0)
  const [hint, setHint] = useState(true)
  const [drawing, setDrawing] = useState<number | null>(null)

  /* hint auto-hide */
  useEffect(() => {
    const t = window.setTimeout(() => setHint(false), 9000)
    return () => window.clearTimeout(t)
  }, [])

  /* ---- helpers ---- */
  const toLocal = useCallback((e: { clientX: number; clientY: number }): Pt => {
    const r = board.current!.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }, [])

  const pushHistory = (type: 'sticky' | 'stamp' | 'stroke' | 'flow', id: number) => setHistory((h) => [...h, { type, id }])

  const addSticky = useCallback((p: Pt) => {
    const id = uid++
    const halfSize = layoutPixels(70)
    setStickies((s) => [...s, { id, x: p.x - halfSize, y: p.y - halfSize, color: STICKY_COLORS[id % STICKY_COLORS.length], rot: (Math.random() - 0.5) * 8, text: '', fresh: true }])
    pushHistory('sticky', id)
    setHint(false)
  }, [])

  const addStamp = useCallback(
    (p: Pt) => {
      const id = uid++
      setStamps((s) => [...s, { id, x: p.x, y: p.y, emoji: STAMPS[stampIdx % STAMPS.length], rot: (Math.random() - 0.5) * 30 }])
      pushHistory('stamp', id)
      setStampIdx((i) => i + 1)
      setHint(false)
    },
    [stampIdx],
  )

  const say = useCallback((p: Pt, text: string) => {
    const id = uid++
    setBubbles((b) => [...b, { id, x: p.x, y: p.y, text }])
    window.setTimeout(() => setBubbles((b) => b.filter((x) => x.id !== id)), 4200)
  }, [])

  const historyRef = useRef(history)
  historyRef.current = history
  const undo = useCallback(() => {
    const entries = historyRef.current
    const last = entries[entries.length - 1]
    if (!last) return
    if (last.type === 'sticky') setStickies(s => s.filter(x => x.id !== last.id))
    if (last.type === 'stamp') setStamps(s => s.filter(x => x.id !== last.id))
    if (last.type === 'stroke') setStrokes(s => s.filter(x => x.id !== last.id))
    if (last.type === 'flow') flowDiagram.current?.undo()
    setHistory(entries.slice(0, -1))
  }, [])

  const clearAll = () => {
    flowDiagram.current?.reset()
    setStickies([])
    setStamps([])
    setStrokes([])
    setHistory([])
    setPositions({})
    setOrder(PIECES.map((p) => p.id))
  }

  /* ---- keyboard shortcuts (only while the board is on screen) ---- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return
      const r = board.current?.getBoundingClientRect()
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault()
        undo()
        return
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const k = e.key.toLowerCase()
      if (k === 'v' || k === 'escape') {
        setTool('select')
        setChat({ open: false, text: '' })
      } else if (k === 'n') setTool('sticky')
      else if (k === 'e') setTool('stamp')
      else if (k === 'p') setTool('marker')
      else if (k === '/' && pointer) {
        e.preventDefault()
        setChat({ open: true, text: '' })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [undo, pointer])

  /* ---- pointer handling on the board ---- */
  const onBoardMove = (e: RPointerEvent) => {
    if (chat.open) return
    const p = toLocal(e)
    setPointer(p)
    if (drawing !== null) setStrokes((s) => s.map((st) => (st.id === drawing ? { ...st, pts: [...st.pts, p] } : st)))
  }

  const onOverlayDown = (e: RPointerEvent) => {
    const p = toLocal(e)
    if (tool === 'sticky') {
      addSticky(p)
      setTool('select')
    } else if (tool === 'stamp') addStamp(p)
    else if (tool === 'marker') {
      const id = uid++
      ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
      setStrokes((s) => [...s, { id, pts: [p] }])
      pushHistory('stroke', id)
      setDrawing(id)
      setHint(false)
    }
  }

  /* ---- dragging pieces ---- */
  const drag = useRef<{ id: string; ox: number; oy: number; lastX: number; start: Pt; moved: boolean } | null>(null)
  const pieceWasDragged = useRef(false)
  const onPieceDown = (e: RPointerEvent, id: string) => {
    if (tool !== 'select') return
    e.preventDefault()
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    const p = toLocal(e)
    const cur = positions[id] ?? { x: 0, y: 0 }
    pieceWasDragged.current = false
    drag.current = { id, ox: p.x - cur.x, oy: p.y - cur.y, lastX: p.x, start: p, moved: false }
    setPositions((s) => ({ ...s, [id]: cur }))
    setDragId(id)
    setOrder((o) => [...o.filter((x) => x !== id), id])
    setHint(false)
  }
  const onPieceMove = (e: RPointerEvent) => {
    const d = drag.current
    if (!d) return
    const p = toLocal(e)
    if (Math.hypot(p.x - d.start.x, p.y - d.start.y) > 4) d.moved = true
    setPositions((s) => ({ ...s, [d.id]: { x: p.x - d.ox, y: p.y - d.oy } }))
    setTilt(Math.max(-10, Math.min(10, (p.x - d.lastX) * 0.8)))
    d.lastX = p.x
  }
  const onPieceUp = () => {
    pieceWasDragged.current = Boolean(drag.current?.moved)
    drag.current = null
    setDragId(null)
    setTilt(0)
  }

  /* ---- double click on empty board = sticky note (FigJam parity) ---- */
  const onDouble = (e: React.MouseEvent) => {
    if (tool !== 'select') return
    if ((e.target as HTMLElement).closest('[data-interactive]')) return
    addSticky(toLocal(e))
  }

  const cursorClass = tool === 'select' ? '' : 'cursor-crosshair'

  return (
    <section
      ref={board}
      onPointerMove={onBoardMove}
      onPointerLeave={() => setPointer(null)}
      onDoubleClick={onDouble}
      className="dot-pattern-hero home-canvas-hero relative flex w-full flex-col items-center justify-center section-gap overflow-clip bg-white section-shell"
    >
      <InteractiveDotPattern />
      <div className="relative z-30 w-full">
        <SiteNav />
      </div>

      {/* hero copy */}
      <div className="hero-frame relative flex flex-col items-start">
        <div className="home-hero-artwork relative mb-3 w-full py-1 sm:mb-8 sm:py-4" data-hero-artwork>
          <HeroFlowDiagram ref={flowDiagram} interactive={tool === 'select'} onChange={() => pushHistory('flow', uid++)} artworkPositions={positions} artworkTilt={tilt} artwork={<>
          {/* draggable portrait and prototype previews */}
          {PIECES.map((p) => {
            const at = positions[p.id] ?? { x: 0, y: 0 }
            const dragging = dragId === p.id
            const z = 12 + order.indexOf(p.id)
            const isPolaroid = p.kind === 'polaroid'
            return (
              <div key={p.id} data-hero-piece={p.id} data-piece-kind={p.kind}>
                <div
                  data-interactive
                  role={p.kind === 'sticker' ? 'button' : undefined}
                  tabIndex={p.kind === 'sticker' && tool === 'select' ? 0 : undefined}
                  aria-label={p.kind === 'sticker' ? `${p.alt}. Select to connect to another node.` : undefined}
                  onClick={() => { if (p.kind === 'sticker' && !pieceWasDragged.current) flowDiagram.current?.selectArtwork(p.id) }}
                  onKeyDown={event => { if (p.kind === 'sticker' && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); flowDiagram.current?.selectArtwork(p.id) } }}
                  onPointerDown={(e) => onPieceDown(e, p.id)}
                  onPointerMove={onPieceMove}
                  onPointerUp={onPieceUp}
                  onPointerCancel={onPieceUp}
                  className={`relative aspect-square w-full select-none ${tool === 'select' ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'pointer-events-none'}`}
                  style={{
                    left: at.x,
                    top: at.y,
                    zIndex: dragging ? 60 : z,
                    transform: `rotate(${p.rot + (dragging ? tilt : 0)}deg) scale(${dragging ? 1.08 : 1})`,
                    transition: dragging ? 'transform 0.08s linear' : 'transform 0.45s cubic-bezier(0.34,1.56,0.64,1), left 0.45s cubic-bezier(0.22,1,0.36,1), top 0.45s cubic-bezier(0.22,1,0.36,1)',
                    touchAction: 'none',
                    filter: dragging ? 'drop-shadow(0 18px 22px rgba(0,0,0,0.25))' : undefined,
                  }}
                >
                  {isPolaroid ? (
                    <div className="size-full overflow-clip rounded-detail border-8 border-solid border-white bg-white shadow-[0_0_0_0.0625rem_rgba(0,0,0,0.2),0_0_0.125rem_0_rgba(0,0,0,0.08),0_0.125rem_0.375rem_0_rgba(0,0,0,0.1)]">
                      <div className="size-full">
                        <img src={p.src.replace(/\.mp4$/, '.webp')} alt={p.alt} draggable={false} className="hidden size-full rounded-detail object-cover motion-reduce:block" />
                        <AutoplayVideo src={p.src} poster={p.src.replace(/\.mp4$/, '.webp')} label={p.alt} className="block size-full rounded-detail object-cover motion-reduce:hidden" />
                      </div>
                    </div>
                  ) : p.kind === 'sticker' ? (
                    <LogoSticker src={p.src} label={p.alt} className="block size-full" />
                  ) : (
                    <div className="absolute inset-[4%] overflow-hidden rounded-full border-[clamp(0.375rem,0.6vw,0.75rem)] border-white bg-white shadow-[0_0.375rem_0.75rem_rgba(0,0,0,0.15)]">
                      <img
                        alt={p.alt}
                        src={p.src}
                        srcSet="./assets/isabel-ollie-home-448.webp 448w, ./assets/isabel-ollie-home-672.webp 672w, ./assets/isabel-ollie-home-1086.webp 1086w"
                        sizes="(min-width: 1440px) clamp(224px, calc(136.35px + 6.087vw), 448px), (min-width: 640px) min(23vw, 224px), 57vw"
                        width={1086}
                        height={1448}
                        fetchPriority="high"
                        draggable={false}
                        className="block size-full object-cover object-[50%_65%]"
                      />
                    </div>
                  )}
                </div>
              </div>
            )
          })}

          </>} />
          <CollaboratorCursors />
        </div>
        <div className="home-hero-copy relative z-[5] flex w-full flex-col items-start gap-4 sm:gap-6">
          <h1 className="site-display-title home-hero-title w-full text-pretty font-['Hanken_Grotesk:Medium'] leading-[1.2] font-medium text-[#2a2a28]">
            I’m Isabel, a Product Design Lead. I’m inspired by what’s possible and love building complex experiences.
          </h1>
          <div data-interactive className="home-hero-actions flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link to="/about" className="site-button site-button--secondary max-w-full sm:min-w-[9.375rem]">
              Learn more about me
            </Link>
            <PrimaryButton to="/portfolio" className="max-sm:w-full">View portfolio</PrimaryButton>
          </div>
          <SocialButtons />
        </div>
      </div>

      {/* tool overlay: captures clicks while a creation tool is active */}
      {tool !== 'select' && <div className={`absolute inset-0 z-10 ${cursorClass}`} style={{ touchAction: 'none' }} onPointerDown={onOverlayDown} onPointerUp={() => setDrawing(null)} />}

      {/* marker strokes */}
      <svg className="pointer-events-none absolute inset-0 z-[6] size-full overflow-visible">
        {strokes.map((s) => (
          <polyline
            key={s.id}
            points={s.pts.map((p) => `${p.x},${p.y}`).join(' ')}
            fill="none"
            stroke="#4a3aff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.85"
          />
        ))}
      </svg>

      {/* sticky notes */}
      {stickies.map((s) => (
        <StickyNote
          key={s.id}
          note={s}
          interactive={tool === 'select'}
          toLocal={toLocal}
          onChange={(patch) => setStickies((all) => all.map((n) => (n.id === s.id ? { ...n, ...patch } : n)))}
          onRemove={() => setStickies((all) => all.filter((n) => n.id !== s.id))}
        />
      ))}

      {/* stamps */}
      {stamps.map((s) => (
        <span key={s.id} className="pointer-events-none absolute z-[14] text-[2.75rem] leading-none select-none" style={{ left: s.x - 22, top: s.y - 22, ['--r' as string]: `${s.rot}deg`, animation: 'pop-in 0.5s cubic-bezier(0.34,1.56,0.64,1) both' }}>
          {s.emoji}
          <span className="absolute inset-0 rounded-full border-2 border-[#4a3aff]/40" style={{ animation: 'ping-ring 0.7s ease-out both' }} />
        </span>
      ))}

      {/* chat bubbles */}
      {bubbles.map((b) => (
        <div key={b.id} className="pointer-events-none absolute z-[50] max-w-[13.75rem] rounded-detail rounded-tl-none bg-[#4a3aff] px-3 py-2 font-['Hanken_Grotesk:Medium'] text-[0.875rem] leading-tight font-medium text-white shadow-lg" style={{ left: `clamp(0.5rem, ${b.x + 14}px, calc(100% - 14.75rem))`, top: `clamp(0.5rem, ${b.y + 14}px, calc(100% - 8rem))`, animation: 'bubble-out 4.2s ease both' }}>
          {b.text}
        </div>
      ))}

      {/* own cursor ghost + cursor chat */}
      {pointer && (tool === 'stamp' || tool === 'sticky') && (
        <div className="pointer-events-none absolute z-[45]" style={{ left: pointer.x + 10, top: pointer.y + 10 }}>
          {tool === 'stamp' ? <span className="text-[2rem] opacity-80">{STAMPS[stampIdx % STAMPS.length]}</span> : <span className="block h-[2.125rem] w-[2.125rem] rotate-3 rounded-detail opacity-80 shadow-md" style={{ background: STICKY_COLORS[0] }} />}
        </div>
      )}
      {chat.open && pointer && (
        <form
          className="absolute z-[55]"
          style={{ left: `clamp(0.5rem, ${pointer.x + 14}px, calc(100% - 13rem))`, top: `clamp(0.5rem, ${pointer.y + 14}px, calc(100% - 3.5rem))`, maxWidth: 'calc(100% - 1rem)' }}
          onSubmit={(e) => {
            e.preventDefault()
            if (chat.text.trim()) say(pointer, chat.text.trim())
            setChat({ open: false, text: '' })
          }}
        >
          <input
            autoFocus
            aria-label="Say something"
            value={chat.text}
            maxLength={80}
            onChange={(e) => setChat({ open: true, text: e.target.value })}
            onBlur={() => setChat({ open: false, text: '' })}
            placeholder="Say something…"
            className="site-field w-[12.5rem] max-w-full bg-white px-3 py-2 text-[1rem] shadow-lg placeholder:text-[#757575]"
          />
        </form>
      )}

      <div className="relative z-[60] flex max-w-full flex-col items-center gap-12" data-hero-controls>
        {/* Reserve space for both the hint and the toolbar's hover labels. */}
        <div data-hero-hint className={`pointer-events-none hidden max-w-full rounded-detail bg-[#1e1e1e] px-4 py-2 text-center font-['Hanken_Grotesk:Medium'] text-[0.8125rem] text-white shadow-lg transition-opacity duration-700 lg:block ${hint ? 'opacity-100' : 'opacity-0'}`}>
          Drag things around · double-click for a sticky · press / to chat
        </div>
        <Toolbar tool={tool} setTool={setTool} onUndo={undo} canUndo={history.length > 0} onReset={clearAll} />
      </div>
    </section>
  )
}

/* ------------------------------ toolbar ------------------------------ */
function Toolbar({ tool, setTool, onUndo, canUndo, onReset }: { tool: Tool; setTool: (t: Tool) => void; onUndo: () => void; canUndo: boolean; onReset: () => void }) {
  const items: { id: Tool; label: string; key: string }[] = [
    { id: 'select', label: 'Select', key: 'V' },
    { id: 'sticky', label: 'Sticky note', key: 'N' },
    { id: 'stamp', label: 'Stamp', key: 'E' },
    { id: 'marker', label: 'Marker', key: 'P' },
  ]
  return (
    <div data-interactive role="group" aria-label="FigJam tools" className="relative z-[60] flex max-w-full flex-wrap items-center justify-center gap-1 rounded-detail bg-[#1e1e1e] p-[0.375rem] shadow-[0_0.625rem_1.875rem_rgba(0,0,0,0.3)]" onDoubleClick={(e) => e.stopPropagation()}>
      {items.map((it) => (
        <ToolButton key={it.id} active={tool === it.id} label={`${it.label} (${it.key})`} onClick={() => setTool(it.id)}>
          {ToolIcon[it.id]}
        </ToolButton>
      ))}
      <span className="mx-1 h-5 w-px bg-white/20" />
      <ToolButton label="Undo (⌘Z)" disabled={!canUndo} onClick={onUndo}>
        <svg width="1.125rem" height="1.125rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 14L4 9l5-5" />
          <path d="M4 9h10a6 6 0 010 12h-3" />
        </svg>
      </ToolButton>
      <ToolButton label="Reset board" onClick={onReset}>
        <svg width="1.125rem" height="1.125rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12a9 9 0 109-9 9.7 9.7 0 00-6.7 2.7L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      </ToolButton>
    </div>
  )
}

function ToolButton({ children, label, active, disabled, onClick }: { children: ReactNode; label: string; active?: boolean; disabled?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={`group relative flex size-9 items-center justify-center rounded-detail transition-all duration-200 ${
        active ? 'bg-[#0d99ff] text-white' : 'text-white/80 hover:bg-white/10 hover:text-white'
      } disabled:opacity-30 disabled:hover:bg-transparent active:scale-90`}
    >
      {children}
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-detail bg-black px-2 py-1 text-[0.6875rem] whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100">{label}</span>
    </button>
  )
}

/* ------------------------------ sticky note ------------------------------ */
function StickyNote({
  note,
  interactive,
  toLocal,
  onChange,
  onRemove,
}: {
  note: Sticky
  interactive: boolean
  toLocal: (e: { clientX: number; clientY: number }) => Pt
  onChange: (p: Partial<Sticky>) => void
  onRemove: () => void
}) {
  const ref = useRef<HTMLTextAreaElement>(null)
  const drag = useRef<Pt | null>(null)
  useEffect(() => {
    if (note.fresh) {
      ref.current?.focus()
      onChange({ fresh: false })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div
      data-interactive
      className="group absolute z-[16] h-[8.75rem] w-[8.75rem] shadow-[0_0.375rem_0.875rem_rgba(0,0,0,0.18)]"
      style={{ left: note.x, top: note.y, background: note.color, transform: `rotate(${note.rot}deg)`, animation: 'pop-in 0.45s cubic-bezier(0.34,1.56,0.64,1) both', ['--r' as string]: `${note.rot}deg`, pointerEvents: interactive ? 'auto' : 'none' }}
    >
      <div
        className="absolute inset-x-0 top-0 h-5 cursor-grab touch-none active:cursor-grabbing"
        onPointerDown={(e) => {
          ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
          const p = toLocal(e)
          drag.current = { x: p.x - note.x, y: p.y - note.y }
        }}
        onPointerMove={(e) => {
          if (!drag.current) return
          const p = toLocal(e)
          onChange({ x: p.x - drag.current.x, y: p.y - drag.current.y })
        }}
        onPointerUp={() => (drag.current = null)}
      />
      <button type="button" aria-label="Delete sticky note" onClick={onRemove} className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-black text-[0.6875rem] text-white opacity-0 transition-opacity group-hover:opacity-100">
        ×
      </button>
      <textarea
        ref={ref}
        aria-label="Sticky note text"
        value={note.text}
        maxLength={90}
        onChange={(e) => onChange({ text: e.target.value })}
        onKeyDown={(e) => {
          if (e.key === 'Escape') e.currentTarget.blur()
        }}
        placeholder="Type here…"
        className="site-field mt-4 h-[7.25rem] w-full resize-none bg-transparent p-3 font-['Hanken_Grotesk:Medium'] text-[1rem] leading-[1.25] text-[#2a2a28] placeholder:text-black/60"
      />
    </div>
  )
}
