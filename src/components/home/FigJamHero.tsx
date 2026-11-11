import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent, type ReactNode } from 'react'
import SiteNav from '../SiteNav'
import { SocialButtons } from '../SiteFooter'

/* ------------------------------------------------------------------ */
/* A small FigJam-style whiteboard that lives behind the hero copy.    */
/* Drag the avatar, polaroids and stickers; add sticky notes, stamps,  */
/* marker strokes, and cursor chat; watch collaborators roam around.   */
/* ------------------------------------------------------------------ */

type Tool = 'select' | 'sticky' | 'stamp' | 'marker'
type Pt = { x: number; y: number }

type Piece = {
  id: string
  kind: 'avatar' | 'polaroid' | 'sticker'
  src: string
  rot: number
  size: number
  /** offset from the horizontal centre of the board and from its top edge (design coordinates at 1440px) */
  dx: number
  y: number
  alt: string
}

const PIECES: Piece[] = [
  { id: 'avatar', kind: 'avatar', src: './assets/fbf7e.png', rot: 0, size: 224, dx: -512, y: 227, alt: 'Isabel Solis' },
  { id: 'dog', kind: 'polaroid', src: './assets/65ea2.png', rot: -16.1, size: 120, dx: -141, y: 279, alt: 'Isabel’s dog' },
  { id: 'heart', kind: 'sticker', src: './assets/heart.png', rot: 0, size: 71, dx: -6, y: 337, alt: 'Heart sticker' },
  { id: 'star', kind: 'sticker', src: './assets/star.png', rot: 0, size: 70, dx: 475, y: 442, alt: 'Star sticker' },
  { id: 'elmo', kind: 'polaroid', src: './assets/elmo.gif', rot: 14.45, size: 120, dx: 567 - 60, y: 538, alt: 'Everything is fine' },
]

const STICKY_COLORS = ['#ffe58a', '#ffc9de', '#bfe7ff', '#c8f2c2', '#e3d3ff']
const STAMPS = ['❤️', '⭐', '👍', '🎉', '✨', '🔥']
const COLLABORATORS = [
  { name: 'Isabel', color: '#f24e1e', path: [{ x: 0.14, y: 0.34 }, { x: 0.3, y: 0.22 }, { x: 0.46, y: 0.46 }, { x: 0.2, y: 0.62 }] },
  { name: 'Ollie', color: '#0fa958', path: [{ x: 0.82, y: 0.3 }, { x: 0.66, y: 0.5 }, { x: 0.78, y: 0.72 }, { x: 0.9, y: 0.5 }] },
]

type Sticky = { id: number; x: number; y: number; color: string; rot: number; text: string; fresh: boolean }
type Stamp = { id: number; x: number; y: number; emoji: string; rot: number }
type Stroke = { id: number; pts: Pt[] }
type Bubble = { id: number; x: number; y: number; text: string }

let uid = 1

/* ------------------------------ icons ------------------------------ */
const ToolIcon = {
  select: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M5 3l14 7-6 2-2 6L5 3z" />
    </svg>
  ),
  sticky: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M4 4h16v10l-6 6H4V4z" />
      <path d="M14 20v-6h6" />
    </svg>
  ),
  stamp: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
    </svg>
  ),
  marker: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <path d="M4 20l1-4L16 5l3 3L8 19l-4 1z" />
      <path d="M14 7l3 3" />
    </svg>
  ),
}

function CursorArrow({ color }: { color: string }) {
  return (
    <svg width="18" height="22" viewBox="0 0 18 22" fill="none" className="drop-shadow-[0_2px_3px_rgba(0,0,0,0.25)]">
      <path d="M1.5 1.5l13 8.2-5.6 1.6-2.4 5.6L1.5 1.5z" fill={color} stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  )
}

/* ------------------------------ component ------------------------------ */
export default function FigJamHero() {
  const board = useRef<HTMLElement>(null)
  const [size, setSize] = useState({ w: 1440, h: 861 })
  const [tool, setTool] = useState<Tool>('select')
  const [positions, setPositions] = useState<Record<string, Pt>>({})
  const moved = useRef<Set<string>>(new Set())
  const [dragId, setDragId] = useState<string | null>(null)
  const [tilt, setTilt] = useState(0)
  const [order, setOrder] = useState<string[]>(PIECES.map((p) => p.id))
  const [stickies, setStickies] = useState<Sticky[]>([])
  const [stamps, setStamps] = useState<Stamp[]>([])
  const [strokes, setStrokes] = useState<Stroke[]>([])
  const [bubbles, setBubbles] = useState<Bubble[]>([])
  const [history, setHistory] = useState<{ type: 'sticky' | 'stamp' | 'stroke'; id: number }[]>([])
  const [pointer, setPointer] = useState<Pt | null>(null)
  const [chat, setChat] = useState<{ open: boolean; text: string }>({ open: false, text: '' })
  const [stampIdx, setStampIdx] = useState(0)
  const [hint, setHint] = useState(true)
  const [drawing, setDrawing] = useState<number | null>(null)
  const [collab, setCollab] = useState<Record<string, Pt>>({})

  /* board size + initial placement (pieces that were never moved follow the layout) */
  useEffect(() => {
    const el = board.current
    if (!el) return
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }))
    ro.observe(el)
    setSize({ w: el.clientWidth, h: el.clientHeight })
    return () => ro.disconnect()
  }, [])

  const layout = useMemo(() => {
    const wide = size.w >= 1100
    const scale = wide ? 1 : Math.max(0.55, size.w / 1100)
    const out: Record<string, Pt> = {}
    PIECES.forEach((p) => {
      if (wide) out[p.id] = { x: size.w / 2 + p.dx, y: p.y }
      else {
        // compact layout: avatar on the left, stickers scattered in the free band to its right
        const bx = 200
        const band = Math.max(120, size.w - bx - 24)
        const f: Record<string, Pt> = {
          avatar: { x: 20, y: 190 },
          dog: { x: bx + band * 0.04, y: 200 },
          star: { x: bx + band * 0.72, y: 205 },
          elmo: { x: bx + band * 0.18, y: 290 },
          heart: { x: bx + band * 0.8, y: 325 },
        }
        out[p.id] = f[p.id]
      }
      void scale
    })
    return out
  }, [size])

  const pos = (id: string): Pt => (moved.current.has(id) && positions[id] ? positions[id] : layout[id])

  /* hint auto-hide */
  useEffect(() => {
    const t = window.setTimeout(() => setHint(false), 9000)
    return () => window.clearTimeout(t)
  }, [])

  /* ---- collaborators: eased wandering between waypoints ---- */
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const next: Record<string, Pt> = {}
      COLLABORATORS.forEach((c, ci) => {
        const t = Math.max(0, now - start) / (5200 + ci * 1300)
        const n = c.path.length
        const i = Math.floor(t) % n
        const f = t - Math.floor(t)
        const e = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2
        const a = c.path[i]
        const b = c.path[(i + 1) % n]
        next[c.name] = { x: (a.x + (b.x - a.x) * e) * size.w, y: (a.y + (b.y - a.y) * e) * size.h }
      })
      setCollab(next)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [size])

  /* ---- helpers ---- */
  const toLocal = useCallback((e: { clientX: number; clientY: number }): Pt => {
    const r = board.current!.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }, [])

  const pushHistory = (type: 'sticky' | 'stamp' | 'stroke', id: number) => setHistory((h) => [...h, { type, id }])

  const addSticky = useCallback((p: Pt) => {
    const id = uid++
    setStickies((s) => [...s, { id, x: p.x - 70, y: p.y - 70, color: STICKY_COLORS[id % STICKY_COLORS.length], rot: (Math.random() - 0.5) * 8, text: '', fresh: true }])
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

  const undo = useCallback(() => {
    setHistory((h) => {
      const last = h[h.length - 1]
      if (!last) return h
      if (last.type === 'sticky') setStickies((s) => s.filter((x) => x.id !== last.id))
      if (last.type === 'stamp') setStamps((s) => s.filter((x) => x.id !== last.id))
      if (last.type === 'stroke') setStrokes((s) => s.filter((x) => x.id !== last.id))
      return h.slice(0, -1)
    })
  }, [])

  const clearAll = () => {
    setStickies([])
    setStamps([])
    setStrokes([])
    setHistory([])
    moved.current.clear()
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
  const drag = useRef<{ id: string; ox: number; oy: number; lastX: number } | null>(null)
  const onPieceDown = (e: RPointerEvent, id: string) => {
    if (tool !== 'select') return
    e.preventDefault()
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    const p = toLocal(e)
    const cur = pos(id)
    drag.current = { id, ox: p.x - cur.x, oy: p.y - cur.y, lastX: p.x }
    moved.current.add(id)
    setPositions((s) => ({ ...s, [id]: cur }))
    setDragId(id)
    setOrder((o) => [...o.filter((x) => x !== id), id])
    setHint(false)
  }
  const onPieceMove = (e: RPointerEvent) => {
    const d = drag.current
    if (!d) return
    const p = toLocal(e)
    setPositions((s) => ({ ...s, [d.id]: { x: p.x - d.ox, y: p.y - d.oy } }))
    setTilt(Math.max(-10, Math.min(10, (p.x - d.lastX) * 0.8)))
    d.lastX = p.x
  }
  const onPieceUp = () => {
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
      className="relative flex w-full flex-col items-center justify-center gap-6 md:gap-[60px] overflow-clip bg-white px-6 pt-8 pb-[100px] md:p-10 lg:px-[40px] lg:py-[80px]"
    >
      <img alt="" src="./assets/8459f.png" className="pointer-events-none absolute inset-0 size-full object-cover opacity-80" />

      <div className="relative z-30 w-full">
        <SiteNav />
      </div>

      {/* hero copy */}
      <div className="relative z-[5] flex w-full max-w-[1000px] flex-col items-start gap-6 md:gap-[60px]">
        <div className="h-[200px] w-[200px]" aria-hidden />
        <div className="flex w-full flex-col items-start gap-6">
          <h1 className="w-full font-['Hanken_Grotesk:Medium'] text-[34px] leading-[normal] font-medium text-[#2a2a28] md:text-[44px] lg:text-[55px]">
            I’m Isabel, a Senior Product Designer. I help make complex products easy for people to use.
          </h1>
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

      {/* draggable pieces */}
      {PIECES.map((p) => {
        const at = pos(p.id)
        if (!at) return null
        const dragging = dragId === p.id
        const z = 12 + order.indexOf(p.id)
        const isPolaroid = p.kind === 'polaroid'
        const small = size.w < 1100
        const sc = small ? (p.kind === 'avatar' ? 0.75 : 0.8) : 1
        return (
          <div
            key={p.id}
            data-interactive
            onPointerDown={(e) => onPieceDown(e, p.id)}
            onPointerMove={onPieceMove}
            onPointerUp={onPieceUp}
            onPointerCancel={onPieceUp}
            className={`absolute select-none ${tool === 'select' ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'pointer-events-none'}`}
            style={{
              left: at.x,
              top: at.y,
              zIndex: dragging ? 60 : z,
              width: p.size * sc,
              height: p.kind === 'avatar' ? p.size * sc : p.size * sc,
              transform: `rotate(${p.rot + (dragging ? tilt : 0)}deg) scale(${dragging ? 1.08 : 1})`,
              transition: dragging ? 'transform 0.08s linear' : 'transform 0.45s cubic-bezier(0.34,1.56,0.64,1), left 0.45s cubic-bezier(0.22,1,0.36,1), top 0.45s cubic-bezier(0.22,1,0.36,1)',
              touchAction: 'none',
              filter: dragging ? 'drop-shadow(0 18px 22px rgba(0,0,0,0.25))' : undefined,
            }}
          >
            {isPolaroid ? (
              <div className="size-full overflow-clip rounded-[4px] border-8 border-solid border-white bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.2),0_0_2px_0_rgba(0,0,0,0.08),0_2px_6px_0_rgba(0,0,0,0.1)]">
                <img alt={p.alt} src={p.src} draggable={false} className={`block size-full rounded-[4px] ${p.id === 'dog' ? 'object-bottom' : 'object-cover'}`} />
              </div>
            ) : (
              <img
                alt={p.alt}
                src={p.src}
                draggable={false}
                className={`block size-full ${p.kind === 'sticker' && !dragging ? 'animate-[float-bob_3.6s_ease-in-out_infinite]' : ''}`}
              />
            )}
          </div>
        )
      })}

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
        <span key={s.id} className="pointer-events-none absolute z-[14] text-[44px] leading-none select-none" style={{ left: s.x - 22, top: s.y - 22, ['--r' as string]: `${s.rot}deg`, animation: 'pop-in 0.5s cubic-bezier(0.34,1.56,0.64,1) both' }}>
          {s.emoji}
          <span className="absolute inset-0 rounded-full border-2 border-[#4a3aff]/40" style={{ animation: 'ping-ring 0.7s ease-out both' }} />
        </span>
      ))}

      {/* collaborator cursors */}
      {COLLABORATORS.map((c) => {
        const at = collab[c.name]
        if (!at) return null
        return (
          <div key={c.name} className="pointer-events-none absolute z-[40] hidden md:block" style={{ left: at.x, top: at.y, transform: 'translate(-2px,-2px)' }}>
            <CursorArrow color={c.color} />
            <span className="ml-3 -mt-1 inline-block rounded-[6px] rounded-tl-none px-2 py-[2px] font-['Hanken_Grotesk:SemiBold'] text-[12px] font-semibold text-white shadow-md" style={{ background: c.color }}>
              {c.name}
            </span>
          </div>
        )
      })}

      {/* chat bubbles */}
      {bubbles.map((b) => (
        <div key={b.id} className="pointer-events-none absolute z-[50] max-w-[220px] rounded-[14px] rounded-tl-none bg-[#4a3aff] px-3 py-2 font-['Hanken_Grotesk:Medium'] text-[14px] leading-tight font-medium text-white shadow-lg" style={{ left: b.x + 14, top: b.y + 14, animation: 'bubble-out 4.2s ease both' }}>
          {b.text}
        </div>
      ))}

      {/* own cursor ghost + cursor chat */}
      {pointer && (tool === 'stamp' || tool === 'sticky') && (
        <div className="pointer-events-none absolute z-[45]" style={{ left: pointer.x + 10, top: pointer.y + 10 }}>
          {tool === 'stamp' ? <span className="text-[32px] opacity-80">{STAMPS[stampIdx % STAMPS.length]}</span> : <span className="block h-[34px] w-[34px] rotate-3 rounded-[3px] opacity-80 shadow-md" style={{ background: STICKY_COLORS[0] }} />}
        </div>
      )}
      {chat.open && pointer && (
        <form
          className="absolute z-[55]"
          style={{ left: pointer.x + 14, top: pointer.y + 14 }}
          onSubmit={(e) => {
            e.preventDefault()
            if (chat.text.trim()) say(pointer, chat.text.trim())
            setChat({ open: false, text: '' })
          }}
        >
          <input
            autoFocus
            value={chat.text}
            maxLength={80}
            onChange={(e) => setChat({ open: true, text: e.target.value })}
            onBlur={() => setChat({ open: false, text: '' })}
            placeholder="Say something…"
            className="w-[200px] rounded-[16px] rounded-tl-none border-2 border-solid border-white bg-[#4a3aff] px-3 py-2 font-['Hanken_Grotesk:Medium'] text-[14px] text-white shadow-lg outline-none placeholder:text-white/60"
          />
        </form>
      )}

      {/* hint */}
      <div className={`pointer-events-none absolute bottom-[72px] left-1/2 z-[30] -translate-x-1/2 rounded-full bg-[#1e1e1e] px-4 py-2 font-['Hanken_Grotesk:Medium'] text-[13px] whitespace-nowrap text-white shadow-lg transition-all duration-700 ${hint ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}>
        <span className="hidden md:inline">Drag things around · double-click for a sticky · press / to chat</span>
        <span className="md:hidden">Drag things around</span>
      </div>

      {/* FigJam-style toolbar */}
      <Toolbar tool={tool} setTool={setTool} onUndo={undo} canUndo={history.length > 0} onReset={clearAll} />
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
    <div data-interactive className="absolute bottom-4 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-1 rounded-[14px] bg-[#1e1e1e] p-[6px] shadow-[0_10px_30px_rgba(0,0,0,0.3)]" onDoubleClick={(e) => e.stopPropagation()}>
      {items.map((it) => (
        <ToolButton key={it.id} active={tool === it.id} label={`${it.label} (${it.key})`} onClick={() => setTool(it.id)}>
          {ToolIcon[it.id]}
        </ToolButton>
      ))}
      <span className="mx-1 h-5 w-px bg-white/20" />
      <ToolButton label="Undo (⌘Z)" disabled={!canUndo} onClick={onUndo}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 14L4 9l5-5" />
          <path d="M4 9h10a6 6 0 010 12h-3" />
        </svg>
      </ToolButton>
      <ToolButton label="Reset board" onClick={onReset}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
      className={`group relative flex size-9 items-center justify-center rounded-[10px] transition-all duration-200 ${
        active ? 'bg-[#0d99ff] text-white' : 'text-white/80 hover:bg-white/10 hover:text-white'
      } disabled:opacity-30 disabled:hover:bg-transparent active:scale-90`}
    >
      {children}
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-md bg-black px-2 py-1 text-[11px] whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100">{label}</span>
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
      className="group absolute z-[16] h-[140px] w-[140px] shadow-[0_6px_14px_rgba(0,0,0,0.18)]"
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
      <button type="button" aria-label="Delete sticky note" onClick={onRemove} className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-black text-[11px] text-white opacity-0 transition-opacity group-hover:opacity-100">
        ×
      </button>
      <textarea
        ref={ref}
        value={note.text}
        maxLength={90}
        onChange={(e) => onChange({ text: e.target.value })}
        onKeyDown={(e) => {
          if (e.key === 'Escape') e.currentTarget.blur()
        }}
        placeholder="Type here…"
        className="mt-4 h-[116px] w-full resize-none bg-transparent px-3 pb-3 font-['Hanken_Grotesk:Medium'] text-[16px] leading-[1.25] text-[#2a2a28] outline-none placeholder:text-black/35"
      />
    </div>
  )
}
