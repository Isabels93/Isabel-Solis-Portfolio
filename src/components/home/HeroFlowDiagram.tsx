import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import './hero-flow-diagram.css'

type Point = { x: number; y: number }
type Step = { id: string; label: string; glyph?: number }
type Edge = { from: string; to: string }
type Flow = { steps: Step[]; edges: Edge[]; wide: Record<string, Point>; narrow: Record<string, Point> }
export type HeroFlowHandle = { reset: () => void; undo: () => void; selectArtwork: (id: string) => void }
type Ports = { left: Point; right: Point; top: Point; bottom: Point }
const artworkLabels: Record<string, string> = { avatar: 'Isabel', 'ux-schedule': 'Scheduling prototype', 'ux-motion': 'Mobile prototype', figma: 'Figma', claude: 'Claude', chatgpt: 'ChatGPT', github: 'GitHub', react: 'React', angular: 'Angular' }

const INITIAL: Flow = {
  steps: [
    { id: 'discover', label: 'Node 1', glyph: 0 },
    { id: 'visit', label: 'Node 2', glyph: 2 },
    { id: 'question', label: 'Node 3', glyph: 0 },
  ],
  edges: [
    { from: 'avatar', to: 'discover' },
    { from: 'discover', to: 'figma' }, { from: 'figma', to: 'claude' },
    { from: 'claude', to: 'react' }, { from: 'react', to: 'visit' },
    { from: 'visit', to: 'ux-schedule' }, { from: 'discover', to: 'chatgpt' },
    { from: 'chatgpt', to: 'github' }, { from: 'github', to: 'angular' },
    { from: 'angular', to: 'question' }, { from: 'question', to: 'ux-motion' },
  ],
  wide: { discover: { x: .337, y: .495 }, visit: { x: .791, y: .26 }, question: { x: .803, y: .715 } },
  narrow: { discover: { x: .362, y: .251 }, visit: { x: .702, y: .251 }, question: { x: .490, y: .362 } },
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))

/** An abstract, editable flow. SVG connections follow the HTML steps without a graph library. */
export default forwardRef<HeroFlowHandle, { interactive: boolean; onChange: () => void; artwork: ReactNode; artworkPositions: Record<string, Point>; artworkTilt: number }>(function HeroFlowDiagram({ interactive, onChange, artwork, artworkPositions, artworkTilt }, ref) {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLDivElement>(null)
  const [flow, setFlow] = useState<Flow>(INITIAL)
  const current = useRef(flow)
  const history = useRef<Flow[]>([])
  const counter = useRef(0)
  const [size, setSize] = useState<{ width: number; height: number; nodes: Record<string, { width: number; height: number }>; anchors: Record<string, Point>; ports: Record<string, Ports> }>({ width: 900, height: 304, nodes: {}, anchors: {}, ports: {} })
  const measureArtwork = useRef<() => void>(() => {})
  const [selected, setSelected] = useState<string | null>(null)
  const [moving, setMoving] = useState<string | null>(null)
  const [visible, setVisible] = useState(false)
  const [documentVisible, setDocumentVisible] = useState(true)
  const drag = useRef<{ id: string; start: Point; point: Point; before: Flow; moved: boolean } | null>(null)
  const wasDragged = useRef(false)
  const narrow = size.width < 600
  const layout = narrow ? 'narrow' : 'wide'
  const positions = { ...flow[layout], ...size.anchors }

  const apply = useCallback((next: Flow) => { current.current = next; setFlow(next) }, [])
  const remember = (before: Flow) => { history.current.push(before); onChange() }
  const commit = (next: Flow) => { remember(current.current); apply(next) }
  const reset = useCallback(() => { apply(INITIAL); history.current = []; setSelected(null); setMoving(null); drag.current = null }, [apply])
  const undo = useCallback(() => { const previous = history.current.pop(); if (previous) { apply(previous); setSelected(null) } }, [apply])

  useEffect(() => {
    const element = canvas.current!
    const measure = () => {
      const box = element.getBoundingClientRect()
      const nodes = Object.fromEntries([...element.querySelectorAll<HTMLButtonElement>('[data-flow-step]')].map(node => [node.dataset.flowStep!, { width: node.offsetWidth, height: node.offsetHeight }]))
      const anchors: Record<string, Point> = {}, ports: Record<string, Ports> = {}
      element.querySelectorAll<HTMLElement>('[data-hero-piece] > [data-interactive]').forEach(piece => {
        const id = piece.parentElement!.dataset.heroPiece!, rect = piece.getBoundingClientRect()
        const x = (rect.left + rect.width / 2 - box.left) / box.width, y = (rect.top + rect.height / 2 - box.top) / box.height
        const matrix = new DOMMatrix(getComputedStyle(piece).transform), factor = id === 'avatar' ? .46 : .5
        const dx = piece.offsetWidth * factor, dy = piece.offsetHeight * factor
        anchors[id] = { x, y }
        const point = (px: number, py: number) => ({ x: (x + px / box.width) * 1000, y: (y + py / box.height) * 1000 })
        ports[id] = { left: point(-dx * matrix.a, -dx * matrix.b), right: point(dx * matrix.a, dx * matrix.b), top: point(-dy * matrix.c, -dy * matrix.d), bottom: point(dy * matrix.c, dy * matrix.d) }
      })
      const next = { width: box.width, height: box.height, nodes, anchors, ports }
      setSize(previous => JSON.stringify(previous) === JSON.stringify(next) ? previous : next)
    }
    measureArtwork.current = measure
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    element.querySelectorAll('[data-flow-step]').forEach(node => observer.observe(node))
    element.querySelectorAll('[data-hero-piece]').forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [flow.steps.length])
  useEffect(() => { measureArtwork.current() }, [artworkPositions, artworkTilt])
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .05 })
    observer.observe(root.current!)
    const onVisibility = () => setDocumentVisible(document.visibilityState === 'visible')
    onVisibility()
    document.addEventListener('visibilitychange', onVisibility)
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', onVisibility) }
  }, [])

  const select = (step: Step) => {
    if (!selected) { setSelected(step.id); return }
    if (selected === step.id) { setSelected(null); return }
    const exists = flow.edges.some(edge => edge.from === selected && edge.to === step.id)
    commit({ ...flow, edges: exists ? flow.edges.filter(edge => edge.from !== selected || edge.to !== step.id) : [...flow.edges, { from: selected, to: step.id }] })
  }
  useImperativeHandle(ref, () => ({ reset, undo, selectArtwork: id => select({ id, label: artworkLabels[id] ?? id }) }))
  const remove = (id: string) => {
    if (flow.steps.length <= 1) return
    commit({ ...flow, steps: flow.steps.filter(step => step.id !== id), edges: flow.edges.filter(edge => edge.from !== id && edge.to !== id) })
    setSelected(null)
  }
  const bounded = (point: Point, id: string): Point => {
    const node = size.nodes[id] ?? { width: size.width * .28, height: 56 }
    const x = node.width / 2 / size.width + .02, y = node.height / 2 / size.height + .02
    return { x: clamp(point.x, x, 1 - x), y: clamp(point.y, y, 1 - y) }
  }
  const move = (event: PointerEvent<HTMLButtonElement>) => {
    const action = drag.current
    if (!action || action.id !== event.currentTarget.dataset.flowStep) return
    const dx = event.clientX - action.start.x, dy = event.clientY - action.start.y
    if (!action.moved && Math.hypot(dx, dy) < 4) return
    action.moved = true
    wasDragged.current = true
    setMoving(action.id)
    const point = bounded({ x: action.point.x + dx / size.width, y: action.point.y + dy / size.height }, action.id)
    apply({ ...current.current, [layout]: { ...current.current[layout], [action.id]: point } })
  }
  const endDrag = () => {
    const action = drag.current
    if (action?.moved) remember(action.before)
    drag.current = null
    setMoving(null)
  }
  const addStep = () => {
    const id = `new-${++counter.current}`
    const step: Step = { id, label: `Added node ${counter.current}` }
    commit({ ...flow, steps: [...flow.steps, step], wide: { ...flow.wide, [id]: { x: .5, y: .85 } }, narrow: { ...flow.narrow, [id]: { x: .82, y: .5 } } })
    setSelected(step.id)
  }
  const connection = (edge: Edge) => {
    const a = positions[edge.from], b = positions[edge.to]
    if (!a || !b) return ''
    const vertical = narrow || Math.abs((b.y - a.y) * size.height) > Math.abs((b.x - a.x) * size.width) * 1.2
    if (vertical) {
      const sign = b.y >= a.y ? 1 : -1
      const start = size.ports[edge.from]?.[sign > 0 ? 'bottom' : 'top'] ?? { x: a.x * 1000, y: a.y * 1000 + sign * (size.nodes[edge.from]?.height ?? 56) / 2 / size.height * 1000 }
      const end = size.ports[edge.to]?.[sign > 0 ? 'top' : 'bottom'] ?? { x: b.x * 1000, y: b.y * 1000 - sign * (size.nodes[edge.to]?.height ?? 56) / 2 / size.height * 1000 }
      const y1 = start.y, y2 = end.y
      const bend = Math.max(6, Math.abs(y2 - y1) * .5)
      return `M ${start.x} ${y1} C ${start.x} ${y1 + sign * bend}, ${end.x} ${y2 - sign * bend}, ${end.x} ${y2}`
    }
    const sign = b.x >= a.x ? 1 : -1
    const start = size.ports[edge.from]?.[sign > 0 ? 'right' : 'left'] ?? { x: a.x * 1000 + sign * (size.nodes[edge.from]?.width ?? size.width * .13) / 2 / size.width * 1000, y: a.y * 1000 }
    const end = size.ports[edge.to]?.[sign > 0 ? 'left' : 'right'] ?? { x: b.x * 1000 - sign * (size.nodes[edge.to]?.width ?? size.width * .13) / 2 / size.width * 1000, y: b.y * 1000 }
    const x1 = start.x, x2 = end.x
    const bend = Math.max(6, Math.abs(x2 - x1) * .5)
    return `M ${x1} ${start.y} C ${x1 + sign * bend} ${start.y}, ${x2 - sign * bend} ${end.y}, ${x2} ${end.y}`
  }

  return <div ref={root} className="hero-flow" data-interactive data-hero-flow data-animate={visible && documentVisible} data-selected={selected ?? undefined} inert={!interactive} onDoubleClick={event => event.stopPropagation()} onKeyDown={event => { if (event.key === 'Escape') { event.stopPropagation(); setSelected(null) } }}>
    <div ref={canvas} className="hero-flow-canvas" data-flow-layout={layout} role="group" aria-label="Interactive illustration of Isabel's design process" onTransitionEnd={() => measureArtwork.current()}>
      {artwork}
      <svg className="hero-flow-wires" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
        {flow.edges.map((edge, index) => <g key={`${edge.from}-${edge.to}`} data-flow-connection={`${edge.from}-${edge.to}`}>
          <path className="hero-flow-wire" d={connection(edge)} vectorEffect="non-scaling-stroke" />
          <path className="hero-flow-signal" d={connection(edge)} vectorEffect="non-scaling-stroke" style={{ animationDelay: `${index * -.7}s` }} />
        </g>)}
      </svg>
      <ul className="sr-only" aria-label="Flow connections">{flow.edges.map(edge => <li key={`${edge.from}-${edge.to}`}>{artworkLabels[edge.from] ?? flow.steps.find(step => step.id === edge.from)?.label} leads to {artworkLabels[edge.to] ?? flow.steps.find(step => step.id === edge.to)?.label}.</li>)}</ul>
      {flow.steps.map((step, index) => <button type="button" key={step.id} data-flow-step={step.id} className="hero-flow-step" aria-label={`${step.label}. Select, then choose another node to toggle a connection. Arrow keys move.`} aria-pressed={selected === step.id} style={{ left: `${positions[step.id].x * 100}%`, top: `${positions[step.id].y * 100}%` }} data-moving={moving === step.id}
        onPointerDown={event => {
          if (event.button !== 0 || !interactive) return
          event.currentTarget.setPointerCapture(event.pointerId)
          wasDragged.current = false
          drag.current = { id: step.id, start: { x: event.clientX, y: event.clientY }, point: positions[step.id], before: current.current, moved: false }
        }} onPointerMove={move} onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag}
        onClick={() => { if (!wasDragged.current) select(step); wasDragged.current = false }}
        onKeyDown={event => {
          const direction: Record<string, Point> = { ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 }, ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 } }
          const vector = direction[event.key]
          if (vector) {
            event.preventDefault(); event.stopPropagation()
            const point = positions[step.id], amount = event.shiftKey ? .08 : .02
            commit({ ...flow, [layout]: { ...flow[layout], [step.id]: bounded({ x: point.x + vector.x * amount, y: point.y + vector.y * amount }, step.id) } })
          } else if (event.key === 'Escape') { event.stopPropagation(); setSelected(null) }
          else if (event.key === 'Delete' || event.key === 'Backspace') { event.preventDefault(); event.stopPropagation(); remove(step.id) }
        }}>
        <svg className="hero-flow-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
          {(step.glyph ?? index % 3) === 0 ? <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /></> : (step.glyph ?? index % 3) === 1 ? <><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M8 9h8M8 15h5" /></> : <><path d="m12 3 9 9-9 9-9-9 9-9Z" /><path d="M8 12h8" /></>}
        </svg>
        <span className="hero-flow-marks" aria-hidden="true"><i /><i /></span>
        <i className="hero-flow-port hero-flow-port--in" /><i className="hero-flow-port hero-flow-port--out" />
      </button>)}
    </div>
    <div className="hero-flow-tools" role="group" aria-label="Diagram controls">
      <p className="sr-only" role="status">{selected ? `Selected ${artworkLabels[selected] ?? flow.steps.find(step => step.id === selected)?.label}. Choose another node to change a connection.` : ''}</p>
      <button type="button" onClick={addStep} disabled={flow.steps.length >= 10} aria-label="Add diagram node"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></button>
      <button type="button" onClick={() => selected && remove(selected)} disabled={!selected || !flow.steps.some(step => step.id === selected) || flow.steps.length <= 1} aria-label="Remove selected diagram node"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7" /></svg></button>
      <button type="button" onClick={() => setSelected(null)} disabled={!selected} aria-label="Clear diagram selection"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" /></svg></button>
    </div>
  </div>
})
