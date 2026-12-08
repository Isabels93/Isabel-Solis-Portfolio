import { Component, type ReactNode } from 'react'
import { publicHref } from '../lib/routes'

/** These native links work even when the page component cannot be loaded. */
function RecoveryNavigation() {
  return <nav aria-label="Recovery navigation" className="flex flex-wrap items-center gap-6 border-b border-[#e5e5e5] pb-6">
    <a href={publicHref('/')} className="mr-auto text-[1.25rem] font-semibold">Isabel Solis</a>
    <a href={publicHref('/portfolio')} className="underline underline-offset-4">Portfolio</a>
    <a href={publicHref('/contact')} className="underline underline-offset-4">Contact</a>
  </nav>
}

export function PageLoading() {
  return <div className="section-shell min-h-screen bg-white">
    <RecoveryNavigation />
    <main className="py-12" role="status">
      <h1 className="text-[2rem] font-semibold">Opening this page…</h1>
      <p className="mt-4 leading-relaxed">Your page is on its way. You can also explore the portfolio using the links above.</p>
    </main>
  </div>
}

export default class PageLoadBoundary extends Component<{ children: ReactNode; path: string }, { failed: boolean }> {
  state = { failed: false, path: this.props.path }

  static getDerivedStateFromProps(props: { path: string }, state: { path: string }) {
    return props.path === state.path ? null : { failed: false, path: props.path }
  }

  static getDerivedStateFromError() { return { failed: true } }

  render() {
    if (!this.state.failed) return this.props.children
    const destination = typeof window === 'undefined' ? publicHref(this.props.path) : window.location.href
    return <div className="section-shell min-h-screen bg-white">
      <RecoveryNavigation />
      <main id="content" className="max-w-3xl py-12">
        <h1 className="text-[2rem] leading-tight font-semibold md:text-[2.75rem]">This page couldn’t finish loading.</h1>
        <p className="mt-5 text-[1.125rem] leading-relaxed">Please try opening it again. You can also return to the homepage or explore another project.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <a href={destination} className="site-button">Try again</a>
          <a href={publicHref('/')} className="site-button site-button--secondary">Back to home</a>
        </div>
      </main>
    </div>
  }
}
