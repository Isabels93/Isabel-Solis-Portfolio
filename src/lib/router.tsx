import { createContext, useContext, useEffect, useMemo, useState, type AnchorHTMLAttributes, type ReactNode } from 'react'

/** Minimal hash router so the site works from any static host without server rewrites. */
function parseHash(): string {
  const raw = window.location.hash.replace(/^#/, '')
  const path = raw.split('?')[0] || '/'
  return path.startsWith('/') ? path : `/${path}`
}

const RouterContext = createContext<string>('/')

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(parseHash)

  useEffect(() => {
    const onChange = () => {
      setPath(parseHash())
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return <RouterContext.Provider value={path}>{children}</RouterContext.Provider>
}

export function usePath() {
  return useContext(RouterContext)
}

export function navigate(to: string) {
  window.location.hash = to
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { to: string }

export function Link({ to, children, ...rest }: LinkProps) {
  const external = /^(https?:|mailto:)/.test(to)
  const href = useMemo(() => (external ? to : `#${to}`), [to, external])
  return (
    <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest}>
      {children}
    </a>
  )
}
