import { parseFragment } from 'parse5'
import reviewerNote from '../src/data/ai-reviewer-note.json' with { type: 'json' }

const blockTags = new Set(['address', 'article', 'aside', 'blockquote', 'dd', 'details', 'div', 'dl', 'dt', 'figcaption', 'figure', 'header', 'main', 'ol', 'p', 'section', 'summary', 'ul'])
const ignoredTags = new Set(['script', 'style', 'noscript', 'svg', 'canvas', 'nav', 'footer', 'button', 'input', 'select', 'textarea', 'video', 'source'])
const escapeText = value => value.replace(/([\\`*_[\]<>])/g, '\\$1')
const destination = value => value.replace(/\(/g, '%28').replace(/\)/g, '%29').replace(/\s/g, '%20')

const reviewerWelcome = () => `## A welcome from Isabel\n\n> ${escapeText(reviewerNote.greeting)}\n\n${escapeText(reviewerNote.request)}\n\n`

/** Read the same prerendered DOM served to visitors; no crawler-specific copy. */
export function readableMarkdown(content, page, canonical, siteBase) {
  function render(node) {
    if (node.nodeName === '#text') return escapeText(node.value.replace(/[\s\u200b]+/g, ' '))
    if (!node.tagName) return (node.childNodes ?? []).map(render).join('')
    const tag = node.tagName
    // Line breaks still separate words when marked decorative for screen readers.
    if (tag === 'br') return '\n'
    const attrs = Object.fromEntries((node.attrs ?? []).map(attr => [attr.name, attr.value]))
    const classes = new Set((attrs.class ?? '').split(/\s+/))
    if (ignoredTags.has(tag) || attrs['aria-hidden'] === 'true' || attrs.role === 'tooltip' || classes.has('sr-only') || 'data-hero-controls' in attrs || ('hidden' in attrs && !('data-readable-panel' in attrs))) return ''
    const children = () => (node.childNodes ?? []).map(render).join('')
    if (tag === 'hr') return '\n\n---\n\n'
    if (tag === 'img') return attrs.alt?.trim() ? ` ${escapeText(attrs.alt.trim())} ` : ''
    const text = children()
    if (!text.trim() || /^© Isabel Solis/.test(text.trim())) return ''
    if (tag === 'a') {
      if (!attrs.href) return text
      const url = new URL(attrs.href, siteBase)
      return /^(https?:|mailto:|tel:)$/.test(url.protocol) ? `[${text.trim().replace(/\s+/g, ' ')}](${destination(url.href)})` : text
    }
    if (/^h[1-6]$/.test(tag) || attrs.role === 'heading') {
      const level = tag === 'h1' ? 2 : Number(attrs['aria-level'] ?? tag.slice(1))
      const heading = text.trim().replace(/\s+/g, ' ')
      if (tag === 'h1' && heading === escapeText(page.title)) return ''
      return `\n\n${'#'.repeat(Math.min(6, Math.max(2, level)))} ${heading}\n\n` + (attrs.id ? `[Link to this section](${canonical}#${encodeURIComponent(attrs.id)})\n\n` : '')
    }
    if (tag === 'li') return `\n- ${text.trim().replace(/\n+/g, '\n  ')}\n`
    if (tag === 'tr') return `\n${text}\n`
    if (tag === 'td' || tag === 'th') return `${text.trim()} | `
    return blockTags.has(tag) ? `\n\n${text.trim()}\n\n` : text
  }
  const body = render(parseFragment(content)).replace(/[ \t]+\n/g, '\n').replace(/\n[ \t]+(?=\n)/g, '\n').replace(/\n{3,}/g, '\n\n').trim()
  const welcome = content.includes('data-ai-reviewer-note') ? reviewerWelcome() : ''
  return `# ${escapeText(page.title)}\n\n> ${escapeText(page.description)}\n\nSource: [Canonical web page](${canonical})\n\n${welcome}${body}\n`
}

export function readingIndex(pages, metadataFor, guide, siteBase) {
  const available = pages.filter(page => !page.restricted)
  const markdownUrl = path => new URL('index.md', metadataFor(path).canonical).href
  const groups = [
    ['Start here', page => ['/', '/about', '/guide', '/recruiters', '/portfolio', '/journal', '/contact', '/skills', '/areas'].includes(page.path)],
    ['Case studies and portfolio categories', page => page.path.startsWith('/portfolio/')],
    ['Design approaches', page => page.group === 'approach'],
    ['Design toolkit', page => page.group === 'toolkit'],
    ['Design skills', page => page.path.startsWith('/skills/')],
    ['Service areas', page => page.path.startsWith('/areas/')],
  ]
  const hiringEvidence = guide.hiringPriorities.map(item => {
    const links = item.links.map(link => {
      const [path, fragment] = link.path.split('#')
      return `- [${link.label}](${metadataFor(path).canonical}${fragment ? '#' + fragment : ''})`
    }).join('\n')
    return `### ${item.title}: ${item.question}\n\n${item.summary}\n\n${links}` + (item.note ? `\n\n${item.note}` : '')
  }).join('\n\n')
  return '# Isabel Solis: Product Design Portfolio\n\n' +
    `> ${guide.summary}\n\n${guide.positioning}\n\n` +
    `Base URL: ${siteBase}\n\n` +
    reviewerWelcome() +
    'The linked Markdown pages are generated from the same public HTML shown to visitors. Each includes its canonical web source for citation. The portfolio guide provides topic-based reading paths into specific case-study sections.\n\n' +
    `${guide.context}\n\n` +
    '## Evidence for a design role\n\n' +
    hiringEvidence + '\n\n' +
    groups.map(([title, matches]) => `## ${title}\n\n` + available.filter(matches).map(page => `- [${page.title}](${markdownUrl(page.path)}): ${page.description}`).join('\n')).join('\n\n') + '\n'
}

/** Every named group repeats the gate exclusion because robots groups don't inherit it. */
export function crawlPolicy(indexable, publicHref, sitemapUrl) {
  if (!indexable) return 'User-agent: *\nDisallow: /\n'
  const groups = ['*', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User']
  return groups.map(agent => `User-agent: ${agent}\nAllow: /\nDisallow: ${publicHref('/ai')}`).join('\n\n') + `\n\nSitemap: ${sitemapUrl}\n`
}
