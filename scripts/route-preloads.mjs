import { escapeHtml } from './html.mjs'

/** Discover the current page and its static dependencies before executing the app. */
export function routePreloads(shell, manifest, modulePath) {
  const seen = new Set()
  const tags = []
  const base = shell.match(/<base[^>]*href="([^"]+)"/)?.[1] ?? '/'
  function visit(key) {
    if (seen.has(key)) return
    seen.add(key)
    const chunk = manifest[key]
    if (!chunk) throw new Error(`Missing page dependency in build manifest: ${key}`)
    for (const dependency of chunk.imports ?? []) visit(dependency)
    const href = base + chunk.file
    if (!shell.includes(`href="${escapeHtml(href)}"`) && !shell.includes(`src="${escapeHtml(href)}"`)) {
      tags.push(`<link rel="modulepreload" crossorigin href="${escapeHtml(href)}">`)
    }
    for (const css of chunk.css ?? []) {
      const href = base + css
      if (!shell.includes(`href="${escapeHtml(href)}"`)) tags.push(`<link rel="stylesheet" crossorigin href="${escapeHtml(href)}">`)
    }
  }
  // Dynamic imports for other pages remain lazy. Only this page's tree is warmed.
  visit(modulePath)
  return shell.replace('</head>', () => `${[...new Set(tags)].join('\n    ')}\n  </head>`)
}
