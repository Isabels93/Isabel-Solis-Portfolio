import { build } from 'vite'
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { pageDocument, sitemapFiles } from './html.mjs'

const temporary = path.resolve('.prerender')
const output = path.resolve('dist')
const shell = await readFile(path.join(output, 'index.html'), 'utf8')
const indexable = shell.includes('data-discovery="public"')
if (!shell.includes('<div id="root"></div>')) throw new Error('Cannot find the empty root in the client HTML shell')

try {
  await build({ publicDir: false, build: { ssr: 'src/entry-server.tsx', outDir: temporary, emptyOutDir: true, minify: false, sourcemap: false } })
  const { render, publicPages, aliases, pageMetadata, publicHref, structuredData } = await import(pathToFileURL(path.join(temporary, 'entry-server.js')).href)
  for (const route of [...publicPages.map(page => page.path), ...Object.keys(aliases)]) {
    const html = pageDocument(shell, await render(route), pageMetadata(route), indexable, structuredData(aliases[route] ?? route))
    const directory = path.join(output, route.slice(1))
    await mkdir(directory, { recursive: true })
    await writeFile(path.join(directory, 'index.html'), html)
  }
  await writeFile(path.join(output, '404.html'), pageDocument(shell, await render('/404'), pageMetadata('/404'), false))
  const sitemapUrl = new URL('sitemap.xml', pageMetadata('/').canonical).href
  await writeFile(path.join(output, 'robots.txt'), indexable
    ? `User-agent: *\nAllow: /\nDisallow: ${publicHref('/ai')}\nSitemap: ${sitemapUrl}\n`
    : 'User-agent: *\nDisallow: /\n')
  if (indexable) for (const [file, xml] of Object.entries(sitemapFiles(publicPages, pageMetadata))) {
    const destination = path.join(output, file)
    await mkdir(path.dirname(destination), { recursive: true })
    await writeFile(destination, xml)
  }
  console.log(`Prerendered ${publicPages.length} pages, ${Object.keys(aliases).length} aliases, and 404.html. Discovery: ${indexable ? 'public' : 'draft'}.`)
} finally {
  await rm(temporary, { recursive: true, force: true })
}
