import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { browserPath, migrateLegacyHash } from './lib/router'
import { publicHref } from './lib/routes'
import './index.css'

if (!migrateLegacyHash()) {
  const isNotFound = document.documentElement.dataset.page === '/404'
  const initialPath = isNotFound ? '/404' : browserPath()
  const canonicalPath = publicHref(initialPath)
  if (!isNotFound && window.location.pathname !== canonicalPath) window.history.replaceState(null, '', canonicalPath + window.location.search + window.location.hash)
  const root = document.getElementById('root')!
  const app = <React.StrictMode><App initialPath={initialPath} /></React.StrictMode>
  if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app)
  else ReactDOM.createRoot(root).render(app)
}
