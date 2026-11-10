import { useSyncExternalStore } from 'react'

/** Demo password gate. Override at build time with VITE_PORTFOLIO_PASSWORD. */
export const PORTFOLIO_PASSWORD = (import.meta.env.VITE_PORTFOLIO_PASSWORD as string | undefined) ?? 'Coffee#26'

const KEY = 'portfolio-unlocked'
const listeners = new Set<() => void>()

const read = () => {
  try {
    return window.sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export function tryUnlock(value: string): boolean {
  if (value.trim() !== PORTFOLIO_PASSWORD) return false
  try {
    window.sessionStorage.setItem(KEY, '1')
  } catch {
    /* storage unavailable: unlock for this view only */
  }
  listeners.forEach((l) => l())
  return true
}

export function lock() {
  try {
    window.sessionStorage.removeItem(KEY)
  } catch {
    /* noop */
  }
  listeners.forEach((l) => l())
}

export function useUnlocked() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    read,
    () => false,
  )
}
