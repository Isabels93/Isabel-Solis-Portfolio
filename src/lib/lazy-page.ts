import { lazy, type ComponentType } from 'react'

const PAGE_LOAD_TIMEOUT = 15_000

/** Refresh stale page code once per destination, without a reload loop. */
export function recoverPageLoad(): boolean {
  if (!navigator.onLine) return false
  try {
    const key = `portfolio-page-recovery:${window.location.pathname}`
    if (window.sessionStorage.getItem(key)) return false
    window.sessionStorage.setItem(key, '1')
    window.location.reload()
    return true
  } catch {
    // Blocked storage must not turn a failed request into repeated reloads.
    return false
  }
}

/** Keep server rendering unchanged; recover failed or stalled browser imports. */
export function lazyPage(load: () => Promise<{ default: ComponentType }>, modulePath: string) {
  let pending: ReturnType<typeof load> | undefined
  const preload = () => pending ??= load().catch(error => { pending = undefined; throw error })
  const loadPage = async () => {
    if (typeof window === 'undefined') return preload()
    const requestedPath = window.location.pathname
    let timeout: ReturnType<typeof setTimeout> | undefined
    try {
      return await Promise.race([
        preload(),
        new Promise<never>((_, reject) => {
          timeout = setTimeout(() => reject(new Error('Page loading timed out')), PAGE_LOAD_TIMEOUT)
        }),
      ])
    } catch (error) {
      clearTimeout(timeout)
      if (window.location.pathname === requestedPath && recoverPageLoad()) {
        // Keep the existing document visible until the fresh HTML arrives.
        return await new Promise<never>(() => {})
      }
      throw error
    } finally {
      clearTimeout(timeout)
    }
  }
  const Page = lazy(loadPage)
  return Object.assign(Page, { preload, load: loadPage, modulePath })
}
