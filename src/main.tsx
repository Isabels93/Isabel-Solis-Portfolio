import React, { type ComponentType } from 'react'
import ReactDOM from 'react-dom/client'
import App, { resolvePage } from './App'
import { browserPath, migrateLegacyHash } from './lib/router'
import { publicHref } from './lib/routes'
import './index.css'

if (!migrateLegacyHash()) {
  const isNotFound = document.documentElement.dataset.page === '/404'
  const initialPath = isNotFound ? '/404' : browserPath()
  const canonicalPath = publicHref(initialPath)
  if (!isNotFound && window.location.pathname !== canonicalPath) window.history.replaceState(null, '', canonicalPath + window.location.search + window.location.hash)
  const root = document.getElementById('root')!
  const mount = (initialPage: ComponentType, hydrate = true) => {
    const app = <React.StrictMode><App initialPath={initialPath} initialPage={initialPage} /></React.StrictMode>
    if (hydrate && root.hasChildNodes()) ReactDOM.hydrateRoot(root, app)
    else ReactDOM.createRoot(root).render(app)
  }
  // Preserve the prerendered document until its actual page module is ready.
  // Provider updates must not replace it with a Suspense loading fallback.
  void resolvePage(initialPath).then(mount, error => {
    // The shared loader already attempted its bounded recovery. Mount the
    // existing error boundary for offline failures or blocked recovery storage.
    mount(() => { throw error }, false)
  })
}
