import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, useTransition, type AnchorHTMLAttributes, type ReactNode } from 'react'
import { basePath, normalizePath, pageMetadata, publicHref, structuredData } from './routes'

const RouterContext = createContext<string>('/')
const PreloadContext = createContext<(path: string) => Promise<unknown>>(async () => {})

export function browserPath(): string {
  const pathname = window.location.pathname
  return normalizePath(pathname.startsWith(basePath) ? pathname.slice(basePath.length) : pathname)
}

/** Map existing bookmarks before hydration so the correct static document loads. */
export function migrateLegacyHash(): boolean {
  if (!window.location.hash.startsWith('#/')) return false
  window.location.replace(publicHref(window.location.hash.slice(1)) + window.location.search)
  return true
}

export function RouterProvider({ children, initialPath = '/', preloadPage = async () => {} }: { children: ReactNode; initialPath?: string; preloadPage?: (path: string) => Promise<unknown> }) {
  const [path, setPath] = useState(() => normalizePath(initialPath))
  const [isPending, startTransition] = useTransition()
  const pendingScroll = useRef<{ left: number; top: number } | null>(null)

  useLayoutEffect(() => {
    if (!pendingScroll.current) return
    window.scrollTo({ ...pendingScroll.current, behavior: 'instant' })
    pendingScroll.current = null
  }, [path])

  useEffect(() => {
    const onChange = (event: Event) => {
      if (migrateLegacyHash()) return
      pendingScroll.current = (event instanceof PopStateEvent ? event.state?.preservedScroll : null)
        ?? (window.location.hash ? null : { left: 0, top: 0 })
      const destination = browserPath()
      if (destination === path && pendingScroll.current) {
        window.scrollTo({ ...pendingScroll.current, behavior: 'instant' })
        pendingScroll.current = null
      }
      startTransition(() => setPath(destination))
    }
    window.addEventListener('popstate', onChange)
    window.addEventListener('hashchange', onChange)
    return () => {
      window.removeEventListener('popstate', onChange)
      window.removeEventListener('hashchange', onChange)
    }
  }, [path, startTransition])

  useEffect(() => {
    const metadata = pageMetadata(path)
    document.title = metadata.title
    const setMeta = (selector: string, value: string, attribute = 'content') => {
      document.querySelector(selector)?.setAttribute(attribute, value)
    }
    setMeta('meta[name="description"]', metadata.description)
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (metadata.restricted) canonical?.remove()
    else {
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.rel = 'canonical'
        document.head.append(canonical)
      }
      canonical.href = metadata.canonical
    }
    for (const [key, value] of Object.entries({ title: metadata.title, description: metadata.description, url: metadata.canonical, image: metadata.image })) {
      setMeta(`meta[property="og:${key}"]`, value)
    }
    setMeta('meta[property="og:image:alt"]', metadata.imageAlt)
    setMeta('meta[name="twitter:image:alt"]', metadata.imageAlt)
    setMeta('meta[name="twitter:image"]', metadata.image)
    setMeta('meta[name="twitter:title"]', metadata.title)
    setMeta('meta[name="twitter:description"]', metadata.description)
    for (const [rel, type, href] of [
      ['alternate', 'text/markdown', new URL('index.md', metadata.canonical).href],
      ['describedby', 'text/plain', new URL('llms.txt', new URL(basePath, metadata.canonical)).href],
    ]) {
      let link = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"][type="${type}"]`)
      if (metadata.restricted || document.documentElement.dataset.discovery !== 'public') link?.remove()
      else {
        if (!link) {
          link = document.createElement('link')
          link.rel = rel
          link.type = type
          document.head.append(link)
        }
        link.href = href
      }
    }
    document.getElementById('page-schema')?.remove()
    const schema = structuredData(path)
    if (schema) {
      const script = document.createElement('script')
      script.id = 'page-schema'
      script.type = 'application/ld+json'
      script.textContent = JSON.stringify(schema)
      document.head.append(script)
    }
    setMeta('meta[name="robots"]', metadata.restricted || document.documentElement.dataset.discovery !== 'public' ? 'noindex, nofollow' : 'index, follow')
  }, [path])

  return <RouterContext.Provider value={path}><PreloadContext.Provider value={preloadPage}>
    {children}
    {isPending && <div role="status" className="fixed bottom-6 left-6 z-50 flex max-w-[calc(100%_-_6rem)] flex-wrap items-center gap-x-4 gap-y-2 rounded-detail border border-[#ddd7ff] bg-white px-4 py-3 text-[0.9375rem] shadow-md">
      <span>Opening page…</span>
      <a href={window.location.href} className="font-semibold text-[#4a3aff] underline underline-offset-4">Open page</a>
    </div>}
  </PreloadContext.Provider></RouterContext.Provider>
}

export function usePath() { return useContext(RouterContext) }

export function navigate(to: string, { preserveScroll = false }: { preserveScroll?: boolean } = {}) {
  const preservedScroll = preserveScroll ? { left: window.scrollX, top: window.scrollY } : null
  window.history.pushState(null, '', publicHref(to))
  // This applies to the current navigation only, not future history traversal.
  window.dispatchEvent(new PopStateEvent('popstate', { state: { preservedScroll } }))
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { to: string; preserveScroll?: boolean }

export function Link({ to, children, onClick, onPointerEnter, onFocus, onPointerDown, preserveScroll = false, ...rest }: LinkProps) {
  const preload = useContext(PreloadContext)
  const warm = () => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
    if (external || rest.download || (rest.target && rest.target !== '_self') || !navigator.onLine || connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? '')) return
    if (normalizePath(to) !== browserPath()) void preload(normalizePath(to)).catch(() => {})
  }
  const external = /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(to)
  return (
    <a href={external ? to : publicHref(to)} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest}
      onPointerEnter={event => { onPointerEnter?.(event); if (!event.defaultPrevented && event.pointerType === 'mouse') warm() }}
      onFocus={event => { onFocus?.(event); if (!event.defaultPrevented) warm() }}
      onPointerDown={event => { onPointerDown?.(event); if (!event.defaultPrevented && event.button === 0) warm() }}
      onClick={event => {
        onClick?.(event)
        if (external || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || rest.download || (rest.target && rest.target !== '_self')) return
        event.preventDefault()
        navigate(to, { preserveScroll })
      }}>
      {children}
    </a>
  )
}
