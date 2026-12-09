import { build } from 'vite'
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { pageDocument, sitemapFiles, aliasDocument } from './html.mjs'
import { routePreloads } from './route-preloads.mjs'
import { readableMarkdown, readingIndex, crawlPolicy } from './readable.mjs'

const temporary = path.resolve('.prerender')
const output = path.resolve(process.argv[2] ?? 'dist')
const shell = await readFile(path.join(output, 'index.html'), 'utf8')
const manifest = JSON.parse(await readFile(path.join(output, '.vite/manifest.json'), 'utf8'))
const indexable = shell.includes('data-discovery="public"')
if (!shell.includes('<div id="root"></div>')) throw new Error('Cannot find the empty root in the client HTML shell')

try {
  await build({ publicDir: false, build: { ssr: 'src/entry-server.tsx', outDir: temporary, emptyOutDir: true, minify: false, sourcemap: false } })
  const { render, publicPages, aliases, pageMetadata, publicHref, structuredData, pageModuleForPath } = await import(pathToFileURL(path.join(temporary, 'entry-server.js')).href)
  for (const route of [...publicPages.map(page => page.path), ...Object.keys(aliases)]) {
    const content = await render(route)
    const metadata = pageMetadata(route)
    const document = pageDocument(routePreloads(shell, manifest, pageModuleForPath(aliases[route] ?? route)), content, metadata, indexable, structuredData(aliases[route] ?? route))
    const html = aliases[route] ? aliasDocument(document, publicHref(aliases[route])) : document
    const directory = path.join(output, route.slice(1))
    await mkdir(directory, { recursive: true })
    await writeFile(path.join(directory, 'index.html'), html)
    if (indexable && !metadata.restricted && !aliases[route]) {
      const page = publicPages.find(page => page.path === route)
      await writeFile(path.join(directory, 'index.md'), readableMarkdown(content, page, metadata.canonical, pageMetadata('/').canonical))
    }
  }
  await writeFile(path.join(output, '404.html'), pageDocument(routePreloads(shell, manifest, pageModuleForPath('/404')), await render('/404'), pageMetadata('/404'), false))
  const sitemapUrl = new URL('sitemap.xml', pageMetadata('/').canonical).href
  await writeFile(path.join(output, 'robots.txt'), crawlPolicy(indexable, publicHref, sitemapUrl))
  if (indexable) {
    const guide = JSON.parse(await readFile('src/data/portfolio-guide.json', 'utf8'))
    await writeFile(path.join(output, 'llms.txt'), readingIndex(publicPages, pageMetadata, guide, pageMetadata('/').canonical))
  }
  if (indexable) for (const [file, xml] of Object.entries(sitemapFiles(publicPages, pageMetadata))) {
    const destination = path.join(output, file)
    await mkdir(path.dirname(destination), { recursive: true })
    await writeFile(destination, xml)
  }
  console.log(`Prerendered ${publicPages.length} pages, ${Object.keys(aliases).length} aliases, and 404.html. Discovery: ${indexable ? 'public' : 'draft'}.`)
} finally {
  await rm(temporary, { recursive: true, force: true })
}
