export const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])

/** Static-host redirects retain readable fallback content and the canonical destination. */
export function aliasDocument(document, destination) {
  const target = JSON.stringify(destination).replace(/</g, '\\u003c')
  // A meta refresh drops URL fragments in browsers without JavaScript. Their
  // prerendered fallback must stay in place so existing section links still work.
  return document.replace('<head>', () => `<head>\n<script>location.replace(${target}+location.search+location.hash)</script>`)
}

export function pageDocument(shell, content, metadata, indexable, schema = null) {
  const robots = indexable && !metadata.restricted ? 'index, follow' : 'noindex, nofollow'
  const siteBase = new URL(shell.match(/<base[^>]*href="([^"]+)"/)?.[1] ?? '/', metadata.canonical)
  const tags = [
    `<title>${escapeHtml(metadata.title)}</title>`,
    `<meta name="description" content="${escapeHtml(metadata.description)}">`,
    `<meta name="robots" content="${robots}">`,
    ...(metadata.restricted ? [] : [`<link rel="canonical" href="${escapeHtml(metadata.canonical)}">`]),
    ...(indexable && !metadata.restricted ? [
      `<link rel="alternate" type="text/markdown" href="${escapeHtml(new URL('index.md', metadata.canonical).href)}" title="Markdown version">`,
      `<link rel="describedby" href="${escapeHtml(new URL('llms.txt', siteBase).href)}" type="text/plain">`,
    ] : []),
    ...Object.entries({ title: metadata.title, description: metadata.description, url: metadata.canonical, type: 'website', image: metadata.image })
      .map(([name, value]) => `<meta property="og:${name}" content="${escapeHtml(value)}">`),
    '<meta property="og:site_name" content="Isabel Solis">',
    '<meta property="og:locale" content="en_US">',
    `<meta property="og:image:alt" content="${escapeHtml(metadata.imageAlt ?? metadata.title)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:image:alt" content="${escapeHtml(metadata.imageAlt ?? metadata.title)}">`,
    `<meta name="twitter:title" content="${escapeHtml(metadata.title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(metadata.description)}">`,
    `<meta name="twitter:image" content="${escapeHtml(metadata.image)}">`,
    ...(schema ? [`<script id="page-schema" type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`] : []),
  ].join('\n    ')
  return shell
    .replace('<html ', () => `<html data-page="${escapeHtml(metadata.path)}" `)
    .replace(/<title>[\s\S]*?<\/title>/gi, '')
    .replace(/<meta\b[^>]*(?:name="(?:description|robots|twitter:[^"]*)"|property="og:[^"]*")[^>]*>/gi, '')
    .replace(/<link\b[^>]*rel="canonical"[^>]*>/gi, '')
    .replace(/<script id="page-schema"[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace('</head>', () => `    ${tags}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`)
}

export function sitemap(pages, metadataFor) {
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages.filter(page => !page.restricted).map(page => `  <url><loc>${escapeHtml(metadataFor(page.path).canonical)}</loc>${page.modifiedOn ? `<lastmod>${escapeHtml(page.modifiedOn)}</lastmod>` : ''}</url>`).join('\n') + '\n</urlset>\n'
}

export function sitemapFiles(pages, metadataFor) {
  const files = {}
  for (const group of ['pages', 'skills', 'locations', 'approach', 'toolkit']) {
    const members = pages.filter(page => !page.restricted && (page.group ?? 'pages') === group)
    if (members.length) files[`sitemaps/${group}.xml`] = sitemap(members, metadataFor)
  }
  const root = metadataFor('/').canonical
  files['sitemap.xml'] = '<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    Object.keys(files).map(file => `  <sitemap><loc>${escapeHtml(new URL(file, root).href)}</loc></sitemap>`).join('\n') + '\n</sitemapindex>\n'
  return files
}
