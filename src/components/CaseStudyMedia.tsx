import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'

type ActiveImage = {
  alt: string
  src: string
}

const MIN_ZOOM = 0.5
const MAX_ZOOM = 4
const ZOOM_STEP = 0.25

function imageLabel(image: HTMLImageElement) {
  const figureCaption = image.closest('figure')?.querySelector('figcaption')?.textContent?.trim()
  return image.alt.trim() || figureCaption || 'Case study image'
}

function isCaseStudyImage(image: HTMLImageElement) {
  const source = image.currentSrc || image.src
  if (!source || /\.(?:svg|gif)(?:$|[?#])/i.test(source)) return false
  if (source.includes('/hero/') || source.includes('/8459f.png')) return false
  if (image.closest('nav, footer, a, button, [aria-hidden="true"], [data-lightbox-exclude]')) return false

  const width = image.naturalWidth
  const height = image.naturalHeight
  return width > 0 && height > 0 && Math.max(width, height) >= 500 && width * height >= 90_000
}

function ImageLightbox({ image, onClose }: { image: ActiveImage; onClose: () => void }) {
  const [zoom, setZoom] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{ pointerId: number; startX: number; startY: number; x: number; y: number } | null>(null)

  const changeZoom = useCallback((nextZoom: number) => {
    const clamped = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, nextZoom))
    setZoom(clamped)
    if (clamped <= 1) setOffset({ x: 0, y: 0 })
  }, [])

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const controls = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('button:not(:disabled)') ?? [])
      if (!controls.length) return
      const first = controls[0]
      const last = controls[controls.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      previousFocus?.focus()
    }
  }, [onClose])

  const startDrag = (event: PointerEvent<HTMLImageElement>) => {
    if (zoom <= 1) return
    event.currentTarget.setPointerCapture(event.pointerId)
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      x: offset.x,
      y: offset.y,
    }
  }

  const moveDrag = (event: PointerEvent<HTMLImageElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    setOffset({ x: drag.x + event.clientX - drag.startX, y: drag.y + event.clientY - drag.startY })
  }

  const stopDrag = (event: PointerEvent<HTMLImageElement>) => {
    if (dragRef.current?.pointerId !== event.pointerId) return
    dragRef.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
  }

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${image.alt}`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-8"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Close image viewer"
        onClick={onClose}
        className="absolute top-4 right-4 z-[102] flex size-12 items-center justify-center rounded-full border border-white/30 bg-white text-[28px] leading-none text-black shadow-lg transition-transform hover:scale-105 active:scale-95 md:top-6 md:right-6"
      >
        ×
      </button>

      <div
        className="relative flex h-[calc(100dvh-112px)] w-full items-center justify-center overflow-hidden rounded-[12px]"
        onWheel={(event) => {
          event.preventDefault()
          changeZoom(zoom + (event.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP))
        }}
      >
        <img
          src={image.src}
          alt={image.alt}
          draggable={false}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={stopDrag}
          onPointerCancel={stopDrag}
          onDoubleClick={() => changeZoom(zoom > 1 ? 1 : 2)}
          className={`max-h-full max-w-full select-none object-contain transition-transform duration-150 ${zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'}`}
          style={{
            touchAction: 'none',
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom})`,
            transformOrigin: 'center',
          }}
        />
      </div>

      <div className="absolute bottom-4 left-1/2 z-[102] flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/20 bg-black/80 p-2 text-white shadow-xl backdrop-blur md:bottom-6">
        <button
          type="button"
          aria-label="Zoom out"
          disabled={zoom <= MIN_ZOOM}
          onClick={() => changeZoom(zoom - ZOOM_STEP)}
          className="flex size-11 items-center justify-center rounded-full bg-white/10 text-[24px] transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-35"
        >
          −
        </button>
        <button
          type="button"
          aria-label="Reset zoom"
          onClick={() => changeZoom(1)}
          className="min-w-[72px] rounded-full px-3 py-2 font-['Hanken_Grotesk:SemiBold'] text-[14px] font-semibold transition-colors hover:bg-white/10"
        >
          {Math.round(zoom * 100)}%
        </button>
        <button
          type="button"
          aria-label="Zoom in"
          disabled={zoom >= MAX_ZOOM}
          onClick={() => changeZoom(zoom + ZOOM_STEP)}
          className="flex size-11 items-center justify-center rounded-full bg-white/10 text-[24px] transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-35"
        >
          +
        </button>
      </div>
    </div>,
    document.body,
  )
}

export default function CaseStudyMedia({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [activeImage, setActiveImage] = useState<ActiveImage | null>(null)
  const closeLightbox = useCallback(() => setActiveImage(null), [])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const prepareImage = (image: HTMLImageElement) => {
      const finish = () => {
        if (!isCaseStudyImage(image)) return
        image.dataset.caseStudyMedia = 'true'
        image.tabIndex = 0
        image.setAttribute('role', 'button')
        image.setAttribute('aria-label', `Open ${imageLabel(image)} in image viewer`)
        image.title = 'Tap or click to view image'
      }

      if (image.complete) finish()
      else image.addEventListener('load', finish, { once: true })
    }

    root.querySelectorAll<HTMLImageElement>('img').forEach(prepareImage)
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return
          if (node instanceof HTMLImageElement) prepareImage(node)
          node.querySelectorAll<HTMLImageElement>('img').forEach(prepareImage)
        })
        if (record.type === 'attributes' && record.target instanceof HTMLImageElement) prepareImage(record.target)
      }
    })
    observer.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] })
    return () => observer.disconnect()
  }, [])

  const openImage = (image: HTMLImageElement) => {
    setActiveImage({ src: image.currentSrc || image.src, alt: imageLabel(image) })
  }

  const onClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target
    if (target instanceof HTMLImageElement && target.dataset.caseStudyMedia === 'true') openImage(target)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = event.target
    if (!(target instanceof HTMLImageElement) || target.dataset.caseStudyMedia !== 'true') return
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    openImage(target)
  }

  return (
    <div ref={rootRef} className="case-study-media" onClick={onClick} onKeyDown={onKeyDown}>
      {children}
      {activeImage && <ImageLightbox image={activeImage} onClose={closeLightbox} />}
    </div>
  )
}
