import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { pageDocument, sitemap, sitemapFiles } from './html.mjs'
import { readableMarkdown, crawlPolicy } from './readable.mjs'
import { parse } from 'parse5'

const metadata = { title: 'Existing title & identity', description: 'Existing "summary" <verbatim>', canonical: 'https://isabelcsolis.com/portfolio/example/', image: 'https://isabelcsolis.com/assets/example.jpg' }
const shell = '<html><head><title>Old</title><meta name="robots" content="noindex"><meta property="og:title" content="Old"></head><body><div id="root"></div></body></html>'

test('About Ollie quick facts stay readable in the public document before JavaScript loads',async()=>{
  const html=await readFile('dist/about/index.html','utf8')
  const panel=html.match(/<aside[^>]*data-ollie-quick-facts=""[\s\S]*?<\/aside>/)?.[0]
  assert.ok(panel)
  for(const fact of ['Dallas-Fort Worth, TX','BFA Graphic Design','Masters UX Experience Design','10+ years']) assert.ok(panel.includes(fact),fact)
  assert.equal((panel.match(/<dt>/g)??[]).length,3)
  assert.equal((panel.match(/aria-controls="ollie-chat-panel"/g)??[]).length,3)
})

test('initial document escapes metadata, replaces old values once, and preserves narrative verbatim', () => {
  const content = '<h1>Authored $& content</h1>'
  const html = pageDocument(shell, content, metadata, true)
  assert.ok(html.includes(content))
  assert.ok(html.includes('Existing &quot;summary&quot; &lt;verbatim&gt;'))
  assert.equal((html.match(/<title>/g) ?? []).length, 1)
  assert.equal((html.match(/property="og:title"/g) ?? []).length, 1)
  assert.ok(html.includes('content="index, follow"'))
})

test('drafts and restricted pages remain noindex, sitemap excludes restricted content', () => {
  assert.ok(pageDocument(shell, '', metadata, false).includes('content="noindex, nofollow"'))
  const restricted = pageDocument(shell, '', { ...metadata, restricted: true }, true)
  assert.ok(restricted.includes('content="noindex, nofollow"'))
  assert.ok(!restricted.includes('rel="canonical"'))
  const xml = sitemap([{ path: '/portfolio/example' }, { path: '/ai', restricted: true }], () => metadata)
  assert.equal((xml.match(/<loc>/g) ?? []).length, 1)
  assert.ok(!xml.includes('/ai'))
})

test('production output includes real documents for every baseline route and a separate 404', async () => {
  const baseline = JSON.parse(await readFile('docs/baseline.json', 'utf8'))
  for (const route of baseline.routes) {
    const html = await readFile(`dist${route === '/' ? '' : route}/index.html`, 'utf8')
    assert.ok(!html.includes('<div id="root"></div>'), route)
    assert.ok(html.includes('<nav'), route)
    assert.equal((html.match(/<title>/g) ?? []).length, 1, route)
    if (route !== '/ai') assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1, route)
  }
  assert.ok((await readFile('dist/404.html', 'utf8')).includes('Page not found'))
  const gate = await readFile('dist/ai/index.html', 'utf8')
  assert.ok(!gate.includes('type="password"'))
  assert.ok(gate.includes('Open Ask Ollie'))
  assert.ok(!gate.includes('Password protected'))
  assert.ok(gate.includes('content="noindex, nofollow"'))
  assert.ok(gate.includes('Your conversation stays with you as you browse.'))
  await assert.rejects(access('dist/.prerender/entry-server.js'))
})

test('public media bytes are preserved, with the authorized resume replacement', async () => {
  const baseline = JSON.parse(await readFile('docs/baseline.json', 'utf8'))
  const resume = JSON.parse(await readFile('docs/resume-update.json', 'utf8'))
  assert.equal(baseline.public_sha256[resume.path], resume.baselineSha256)
  for (const [file, original] of Object.entries(baseline.public_sha256)) {
    const expected = file === resume.path ? resume.sha256 : original
    assert.equal(createHash('sha256').update(await readFile(file)).digest('hex'), expected, file)
    assert.equal(createHash('sha256').update(await readFile(file.replace(/^public\//, 'dist/'))).digest('hex'), expected, `built ${file}`)
  }
  assert.ok((await readFile(resume.path)).subarray(0, 5).toString() === '%PDF-')
  const home = await readFile('dist/index.html', 'utf8')
  assert.ok(home.includes('href="./assets/IsabelSolis-Resume.pdf"'))
})

test('robots and sitemap agree with the explicit build policy', async () => {
  const html = await readFile('dist/index.html', 'utf8')
  const robots = await readFile('dist/robots.txt', 'utf8')
  if (html.includes('data-discovery="public"')) {
    assert.ok(html.includes('content="index, follow"'))
    assert.ok(!html.includes('content="noindex, nofollow"'))
    assert.ok(robots.includes('Sitemap: https://isabelcsolis.com/'))
    assert.ok(!robots.includes('Disallow: /\n'))
    const index = await readFile('dist/sitemap.xml', 'utf8')
    assert.ok(index.includes('<sitemapindex'))
    const urls = []
    for (const [, location] of index.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const filename = new URL(location).pathname.match(/sitemaps\/[^/]+\.xml$/)?.[0]
      assert.ok(filename, location)
      const xml = await readFile(`dist/${filename}`, 'utf8')
      for (const [, url] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
        assert.ok(!url.includes('/password/'))
        assert.ok(!url.includes('/portfolio/ux/'))
        assert.ok(!/\/(?:approach|toolkit|case)\//.test(new URL(url).pathname), url)
        const canonical = new URL(url)
        const root = new URL(html.match(/rel="canonical" href="([^"]+)"/)[1])
        assert.ok(canonical.pathname.startsWith(root.pathname))
        const route = canonical.pathname.slice(root.pathname.length)
        assert.notEqual(route, 'ai/')
        const document = await readFile(`dist/${route}index.html`, 'utf8')
        assert.ok(document.includes(`rel="canonical" href="${url}"`), url)
        assert.ok(document.includes('content="index, follow"'), url)
        assert.ok(!/href="[^"#]*\/(?:approach|toolkit|case)\//.test(document), `${url}: retired internal link`)
        urls.push(url)
      }
    }
    const locations = JSON.parse(await readFile('src/data/location-index.json', 'utf8'))
    const skills = JSON.parse(await readFile('src/data/skill-index.json', 'utf8'))
    const approaches = JSON.parse(await readFile('src/data/approach-index.json', 'utf8'))
    const toolkit = JSON.parse(await readFile('src/data/toolkit-index.json', 'utf8'))
    const states = JSON.parse(await readFile('src/data/remote-state-index.json', 'utf8'))
    assert.equal(urls.length, 28 + skills.length + 2 + locations.length + 1 + approaches.length + toolkit.length + states.length)
    assert.equal(new Set(urls).size, urls.length)
  } else {
    assert.ok(html.includes('content="noindex, nofollow"'))
    assert.equal(robots, 'User-agent: *\nDisallow: /\n')
    await assert.rejects(access('dist/sitemap.xml'))
  }
})

test('sitemap index groups only canonical, public documents and does not invent dates', () => {
  const files = sitemapFiles([{ path: '/existing' }, { path: '/skills/example', group: 'skills' }, { path: '/restricted', restricted: true }], path => ({ canonical: 'https://example.com' + (path === '/' ? '/' : path + '/') }))
  assert.ok(files['sitemap.xml'].includes('https://example.com/sitemaps/pages.xml'))
  assert.ok(files['sitemap.xml'].includes('https://example.com/sitemaps/skills.xml'))
  assert.ok(!files['sitemap.xml'].includes('locations.xml'))
  assert.ok(!Object.values(files).join('').includes('restricted'))
  assert.ok(!Object.values(files).join('').includes('<lastmod>'))
  const dated = sitemap([{ path: '/new-page', modifiedOn: '2026-12-06' }], () => ({ canonical: 'https://example.com/new-page/' }))
  assert.ok(dated.includes('<lastmod>2026-12-06</lastmod>'))
})

test('each homepage skill has an evidence page, unique metadata, and service/breadcrumb data', async () => {
  const skills = JSON.parse(await readFile('src/data/skill-index.json', 'utf8'))
  assert.equal(skills.length, 12)
  const titles = new Set()
  for (const skill of skills) {
    const html = await readFile(`dist/skills/${skill.slug}/index.html`, 'utf8')
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, skill.slug)
    assert.ok(html.includes('Read the case study'), skill.slug)
    assert.ok(html.includes('Related skills'), skill.slug)
    assert.ok(html.includes(`/portfolio/${skill.projectSlug}/`), skill.slug)
    const title = html.match(/<title>([^<]+)<\/title>/)[1]
    assert.ok(!titles.has(title)); titles.add(title)
    const schema = JSON.parse(html.match(/<script id="page-schema"[^>]*>([\s\S]*?)<\/script>/)[1])
    assert.ok(schema['@graph'].some(item => item['@type'] === 'Service'))
    assert.ok(schema['@graph'].some(item => item['@type'] === 'BreadcrumbList'))
  }
})

test('structured data cannot terminate its JSON script element', () => {
  const html = pageDocument(shell, '', metadata, true, { name: '</script><script>bad()</script>' })
  const json = html.match(/<script id="page-schema"[^>]*>([\s\S]*?)<\/script>/)[1]
  assert.equal(JSON.parse(json).name, '</script><script>bad()</script>')
  assert.ok(!json.includes('<'))
})

test('front-end development replaces the HTML/CSS skill with a canonical evidence page and a preserved redirect', async () => {
  const route = '/skills/front-end-development/'
  const html = await readFile(`dist${route}index.html`, 'utf8')
  const markdown = await readFile(`dist${route}index.md`, 'utf8')
  for (const path of ['index.html', 'skills/index.html', 'sitemaps/skills.xml', 'llms.txt']) {
    const document = await readFile(`dist/${path}`, 'utf8')
    assert.ok(document.includes(route), path)
    assert.ok(!document.includes('href="/skills/html-css/"'), path)
  }
  const alias = await readFile('dist/skills/html-css/index.html', 'utf8')
  assert.ok(alias.includes(`location.replace("${route}"+location.search+location.hash)`))
  assert.ok(alias.includes(`rel="canonical" href="https://isabelcsolis.com${route}"`))
  assert.ok(html.includes('content="index, follow"'))
  assert.ok(html.includes('data-interface-study=""'))
  assert.ok(html.includes('data-framework-explorer=""'))
  assert.ok(!html.includes('—'))
  assert.ok(markdown.includes('Front-end development'))
  const frameworks = JSON.parse(await readFile('src/data/front-end-frameworks.json', 'utf8'))
  assert.equal(frameworks.length, 20)
  for (const item of frameworks) {
    assert.ok(html.includes(item.name))
    assert.ok(html.includes(`href="${item.href}"`))
    assert.equal(new URL(item.href).protocol, 'https:')
  }
  const projects = JSON.parse(await readFile('src/data/front-end-projects.json', 'utf8'))
  for (const project of projects) {
    for (const href of [project.live, project.repository, ...project.sources.map(item => item.href)]) assert.ok(html.includes(`href="${href}"`))
    for (const width of [800, 1440]) await access(`dist/assets/front-end-development/${project.image}-${width}.webp`)
  }
  assert.ok(html.includes('fictional data and simulated services'))
  assert.ok(html.includes('wider explorer shows how I’d evaluate'))
  for (const [, href, section] of html.matchAll(/href="(\/portfolio\/[^"#]+\/#([^"#]+))"/g)) {
    assert.ok((await readFile(`dist${href.split('#')[0]}index.html`, 'utf8')).includes(`id="${section}"`), href)
  }
})

test('AI-native SDLC is discoverable with crawlable evidence, credited responsive media, and accurate metadata', async () => {
  const route = '/skills/ai-native-sdlc/'
  for (const path of ['index.html', 'skills/index.html', 'recruiters/index.html', 'sitemaps/skills.xml', 'llms.txt']) {
    assert.ok((await readFile(`dist/${path}`, 'utf8')).includes(route), path)
  }
  const html = await readFile(`dist${route}index.html`, 'utf8')
  const markdown = await readFile(`dist${route}index.md`, 'utf8')
  assert.ok(html.includes('<title>AI-native SDLC &amp; Product Design | Isabel Solis</title>'))
  assert.ok(html.includes(`rel="canonical" href="https://isabelcsolis.com${route}"`))
  assert.ok(html.includes('content="index, follow"'))
  assert.ok(html.includes('property="og:description"'))
  assert.ok(html.includes('name="twitter:description"'))
  const copy = JSON.parse(await readFile('src/data/ai-native-sdlc.json', 'utf8'))
  assert.ok(!JSON.stringify(copy).includes('—'))
  for (const section of copy.sections) {
    assert.ok(html.includes(`id="${section.id}"`))
    assert.ok(markdown.includes(section.text.split('\n\n')[0]))
  }
  assert.ok(html.includes(`href="${route}#project-examples"`))
  assert.ok(html.includes('id="project-examples"'))
  const references = [...html.matchAll(/href="(\/portfolio\/[^"#]+\/#([^"#]+))"/g)]
  assert.ok(references.length >= 6)
  for (const [, href, section] of references) {
    const destination = href.split('#')[0]
    assert.ok((await readFile(`dist${destination}index.html`, 'utf8')).includes(`id="${section}"`), href)
  }
  const media = JSON.parse(await readFile('src/data/ai-native-sdlc-media.json', 'utf8'))
  assert.equal(media.length, 3)
  assert.equal(new Set(media.map(item => item.layout)).size, 3)
  for (const example of media) {
    assert.ok(html.includes(`data-design-system-example="${example.name}"`))
    assert.ok(html.includes(`href="${example.source}"`))
    assert.ok(html.includes(example.smallSrc))
    for (const asset of [example.src, example.smallSrc]) await access(`dist${asset}`)
  }
  const schema = JSON.parse(html.match(/<script id="page-schema"[^>]*>([\s\S]*?)<\/script>/)[1])
  assert.ok(schema['@graph'].some(item => item['@type'] === 'Service' && item.name === 'AI-native SDLC'))
  assert.ok(schema['@graph'].some(item => item['@type'] === 'Person' && item.knowsAbout.includes('AI-native SDLC')))
  assert.deepEqual(schema['@graph'].find(item => item['@type'] === 'BreadcrumbList').itemListElement.map(item => item.item), ['https://isabelcsolis.com/', 'https://isabelcsolis.com/skills/', `https://isabelcsolis.com${route}`])
})

test('all six About cards open crawlable process guides with working case-study references', async () => {
  const approaches = JSON.parse(await readFile('src/data/approach-index.json', 'utf8'))
  assert.deepEqual(approaches.map(item => item.slug), ['product-strategy', 'ux-research', 'interaction-design', 'systems-thinking', 'collaboration', 'prototyping-ai'])
  const about = await readFile('dist/about/index.html', 'utf8')
  const titles = new Set()
  for (const approach of approaches) {
    assert.ok(about.includes(`/about/${approach.slug}/`), approach.slug)
    const html = await readFile(`dist/about/${approach.slug}/index.html`, 'utf8')
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, approach.slug)
    assert.equal((html.match(/<aside\b/g) ?? []).length, 4, approach.slug)
    assert.ok(html.includes('What this approach produces'), approach.slug)
    assert.ok(html.includes('Back to What I Bring to the Table'), approach.slug)
    const title = html.match(/<title>([^<]+)<\/title>/)[1]
    assert.ok(!titles.has(title)); titles.add(title)
    const references = [...html.matchAll(/href="[^"]*\/portfolio\/([^/]+)\/"/g)].map(match => match[1])
    assert.ok(new Set(references).size >= 2, approach.slug)
    assert.ok(references.includes(approach.projectSlug), approach.slug)
    for (const slug of references) await access(`dist/portfolio/${slug}/index.html`)
    const schema = JSON.parse(html.match(/<script id="page-schema"[^>]*>([\s\S]*?)<\/script>/)[1])
    const breadcrumbs = schema['@graph'].find(item => item['@type'] === 'BreadcrumbList')
    assert.ok(breadcrumbs.itemListElement[1].item.endsWith('/about/'), approach.slug)
    assert.equal(breadcrumbs.itemListElement.at(-1).name, approach.label)
  }
  const root = await readFile('dist/index.html', 'utf8')
  if (root.includes('data-discovery="public"')) {
    const sitemap = await readFile('dist/sitemaps/approach.xml', 'utf8')
    assert.equal((sitemap.match(/<url>/g) ?? []).length, 6)
    for (const approach of approaches) assert.ok(sitemap.includes(`/about/${approach.slug}/`))
  }
})

test('every Toolkit item has a guide with links to real, stable case-study section targets', async () => {
  const toolkit = JSON.parse(await readFile('src/data/toolkit-index.json', 'utf8'))
  const sections = JSON.parse(await readFile('src/data/case-sections.json', 'utf8'))
  assert.equal(toolkit.length, 11)
  const about = await readFile('dist/about/index.html', 'utf8')
  assert.ok(about.includes('id="toolkit"'))
  const titles = new Set(), descriptions = new Set(), targets = new Set()
  for (const tool of toolkit) {
    assert.ok(about.includes(`/about/${tool.slug}/`), tool.slug)
    const html = await readFile(`dist/about/${tool.slug}/index.html`, 'utf8')
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, tool.slug)
    assert.equal((html.match(/<aside\b/g) ?? []).length, 3, tool.slug)
    assert.ok(html.includes('Where it fits in my workflow'), tool.slug)
    const title = html.match(/<title>([^<]+)<\/title>/)[1]
    assert.ok(!titles.has(title)); titles.add(title)
    assert.ok(!descriptions.has(tool.description)); descriptions.add(tool.description)
    const references = [...html.matchAll(/href="[^"]*\/portfolio\/([^/]+)\/#([^"]+)"/g)]
    assert.equal(references.length, 6, tool.slug)
    for (const [, slug, fragment] of references) {
      assert.ok(sections[slug]?.[fragment], `${tool.slug}: ${slug}#${fragment}`)
      const document = await readFile(`dist/portfolio/${slug}/index.html`, 'utf8')
      assert.equal(document.split(`id="${fragment}"`).length - 1, 1, `${slug}#${fragment}`)
      targets.add(`${slug}#${fragment}`)
    }
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)[1]
    assert.ok(!canonical.includes('#'), tool.slug)
    const schema = JSON.parse(html.match(/<script id="page-schema"[^>]*>([\s\S]*?)<\/script>/)[1])
    const crumbs = schema['@graph'].find(item => item['@type'] === 'BreadcrumbList').itemListElement
    assert.ok(crumbs[1].item.endsWith('/about/'))
    assert.equal(crumbs.at(-1).name, tool.label)
  }
  assert.ok(targets.size >= 15)
  for (const [slug, anchors] of Object.entries(sections)) {
    const html = await readFile(`dist/portfolio/${slug}/index.html`, 'utf8')
    for (const fragment of Object.keys(anchors)) assert.equal(html.split(`id="${fragment}"`).length - 1, 1)
  }
  const root = await readFile('dist/index.html', 'utf8')
  if (root.includes('data-discovery="public"')) {
    const xml = await readFile('dist/sitemaps/toolkit.xml', 'utf8')
    assert.equal((xml.match(/<url>/g) ?? []).length, 11)
  }
})

test('city coverage stays within the requested airport radius and curated release limit', async () => {
  const inventory = JSON.parse(await readFile('docs/dfw-radius-inventory.json', 'utf8'))
  const cities = JSON.parse(await readFile('src/data/locations.json', 'utf8'))
  const index = JSON.parse(await readFile('src/data/location-index.json', 'utf8'))
  assert.ok(cities.length >= 30 && cities.length <= 40)
  assert.equal(cities.length, index.length)
  const context = new Set(), briefs = new Set(), questions = new Set()
  for (const city of cities) {
    const point = inventory.places.find(place => place.slug === city.slug)
    assert.ok(point, city.slug)
    const rad = degrees => degrees * Math.PI / 180
    const a = rad(inventory.origin.latitude), b = rad(point.latitude)
    const haversine = Math.sin((b - a) / 2) ** 2 + Math.cos(a) * Math.cos(b) * Math.sin(rad(point.longitude - inventory.origin.longitude) / 2) ** 2
    assert.ok(3958.7613 * 2 * Math.asin(Math.sqrt(haversine)) <= 50, city.slug)
    for (const key of ['name', 'region', 'focus', 'latitude', 'longitude', 'milesFromAirport']) assert.equal(city[key], index.find(entry => entry.slug === city.slug)[key], `${city.slug} ${key}`)
    assert.ok(!context.has(city.context), city.slug); context.add(city.context)
    assert.ok(!briefs.has(city.brief), city.slug); briefs.add(city.brief)
    assert.ok(!questions.has(city.question), city.slug); questions.add(city.question)
    assert.ok(city.context.length > 100 && city.brief.length > 200, city.slug)
    assert.ok(city.sources.length > 0 && city.sources.every(source => source.url.startsWith('https://')), city.slug)
    const html = await readFile(`dist/areas/${city.slug}/index.html`, 'utf8')
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, city.slug)
    assert.ok(html.includes('willingness to commute'), city.slug)
    assert.ok(html.includes('Local references'), city.slug)
    assert.ok(html.includes('application/ld+json'), city.slug)
    const schema = JSON.parse(html.match(/<script id="page-schema"[^>]*>([\s\S]*?)<\/script>/)[1])
    assert.ok(schema['@graph'].some(item => item['@type'] === 'Service' && item.areaServed?.name === city.name), city.slug)
    assert.ok(!schema['@graph'].some(item => item['@type'] === 'LocalBusiness'), city.slug)
    for (const slug of city.skills) assert.ok(html.includes(`/skills/${slug}/`), city.slug)
    for (const slug of city.projects) assert.ok(html.includes(`/portfolio/${slug}/`), city.slug)
  }
  for (const slug of ['westlake', 'addison', 'plano', 'irving', 'coppell']) assert.ok(cities.some(city => city.slug === slug), slug)
  const homepage = await readFile('dist/index.html', 'utf8')
  for (const skill of JSON.parse(await readFile('src/data/skill-index.json', 'utf8'))) assert.ok(homepage.includes(`/skills/${skill.slug}/`))
})

test('canonical child URLs, visible breadcrumbs, schema, and selected parent navigation agree', async () => {
  const approaches = JSON.parse(await readFile('src/data/approach-index.json', 'utf8'))
  const toolkit = JSON.parse(await readFile('src/data/toolkit-index.json', 'utf8'))
  const baseline = JSON.parse(await readFile('docs/baseline.json', 'utf8'))
  const cases = baseline.routes.filter(route => route.startsWith('/case/')).map(route => route.replace('/case/', '/portfolio/'))
  const routes = [...approaches.map(item => `/about/${item.slug}`), ...toolkit.map(item => `/about/${item.slug}`), ...cases, '/portfolio/engineering', '/portfolio/brand', '/portfolio/design-systems', '/portfolio/design-systems-in-practice']
  for (const route of routes) {
    const html = await readFile(`dist${route}/index.html`, 'utf8')
    const parent = route.startsWith('/about/') ? '/about/' : '/portfolio/'
    const primary = html.match(/<nav aria-label="Primary"[\s\S]*?<\/nav>/)[0]
    const current = [...primary.matchAll(/<a\b[^>]*aria-current="page"[^>]*>/g)]
    assert.equal(current.length, 2, `${route}: desktop and mobile`)
    for (const [tag] of current) assert.ok(tag.includes(`href="${parent}"`), route)
    const schema = JSON.parse(html.match(/<script id="page-schema"[^>]*>([\s\S]*?)<\/script>/)[1])
    const crumbs = schema['@graph'].find(item => item['@type'] === 'BreadcrumbList').itemListElement
    assert.equal(crumbs.length, 3, route)
    assert.equal(new URL(crumbs[1].item).pathname, parent, route)
    assert.equal(new URL(crumbs[2].item).pathname, `${route}/`, route)
    assert.ok(html.match(/<nav aria-label="Breadcrumb"[\s\S]*?<\/nav>/)?.[0].includes(`href="${parent}"`), route)
  }
})

test('every retired archive, guide, and case-study URL redirects to its canonical page and preserves deep links', async () => {
  const approaches = JSON.parse(await readFile('src/data/approach-index.json', 'utf8'))
  const toolkit = JSON.parse(await readFile('src/data/toolkit-index.json', 'utf8'))
  const baseline = JSON.parse(await readFile('docs/baseline.json', 'utf8'))
  const aliases = [['/archive/about', '/about/'], ['/archive/blog', '/journal/'], ...approaches.map(item => [`/approach/${item.slug}`, `/about/${item.slug}/`]), ...toolkit.map(item => [`/toolkit/${item.slug}`, `/about/${item.slug}/`]), ...baseline.routes.filter(route => route.startsWith('/case/')).map(route => [route, `${route.replace('/case/', '/portfolio/')}/`])]
  for (const [oldPath, destination] of aliases) {
    const html = await readFile(`dist${oldPath}/index.html`, 'utf8')
    assert.ok(html.includes(`location.replace(${JSON.stringify(destination)}+location.search+location.hash)`), oldPath)
    assert.ok(html.includes('<nav'), `${oldPath}: readable no-JavaScript fallback`)
    assert.ok(!html.includes('http-equiv="refresh"'), `${oldPath}: retain native fragment navigation`)
    assert.ok(html.includes(`rel="canonical" href="https://isabelcsolis.com${destination}"`), oldPath)
    await access(`dist${destination}index.html`)
  }
})

function walkNodes(node, visit) {
  visit(node)
  for (const child of node.childNodes ?? []) walkNodes(child, visit)
}
function nodeText(node) {
  if (node.nodeName === '#text') return node.value
  if (node.tagName === 'br') return ' '
  return (node.childNodes ?? []).map(nodeText).join('')
}
const normalizeText = value => value.replace(/\u200b/g, '').replace(/\s+/g, ' ').trim()
async function publicDocuments() {
  const root = await readFile('dist/index.html', 'utf8')
  if (!root.includes('data-discovery="public"')) return []
  const index = await readFile('dist/sitemap.xml', 'utf8')
  const result = []
  for (const [, file] of index.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const xml = await readFile('dist' + new URL(file).pathname, 'utf8')
    for (const [, url] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const path = new URL(url).pathname
      result.push({ url, path, html: await readFile(`dist${path}index.html`, 'utf8') })
    }
  }
  return result
}

test('Markdown export preserves prose, links and section targets while removing controls and scripts', () => {
  const html = '<nav>Menu chrome</nav><h1>Example</h1><p>Research &amp; decisions with <a href="/portfolio/example/#evidence">project evidence</a>.</p><h2 id="evidence">Evidence</h2><section hidden data-readable-panel=""><p>Second tab is available to readers.</p></section><div aria-hidden="true">Decorative text</div><button>Drag control</button><script>privateJS()</script><footer>Footer chrome</footer>'
  const md = readableMarkdown(html, { title: 'Example', description: 'A real description' }, 'https://example.com/portfolio/example/', 'https://example.com/')
  assert.ok(md.includes('Research & decisions with [project evidence](https://example.com/portfolio/example/#evidence).'))
  assert.ok(md.includes('## Evidence'))
  assert.ok(md.includes('[Link to this section](https://example.com/portfolio/example/#evidence)'))
  assert.ok(md.includes('Second tab is available to readers.'))
  for (const omitted of ['Menu chrome', 'Footer chrome', 'privateJS', 'Drag control', 'Decorative text']) assert.ok(!md.includes(omitted), omitted)
})

test('public reading index covers every canonical page, and each Markdown copy preserves visible prose', async () => {
  const documents = await publicDocuments()
  await assert.rejects(access('dist/ai/index.md'))
  await assert.rejects(access('dist/case/webmd-search/index.md'))
  if (!documents.length) {
    await assert.rejects(access('dist/llms.txt'))
    await assert.rejects(access('dist/index.md'))
    return
  }
  const index = await readFile('dist/llms.txt', 'utf8')
  const references = [...index.matchAll(/\]\((https:\/\/[^)]+\/index\.md)\)/g)].map(match => match[1])
  assert.equal(references.length, documents.length)
  assert.equal(new Set(references).size, documents.length)
  let paragraphs = 0
  for (const { url, path, html } of documents) {
    const markdownURL = new URL('index.md', url).href
    assert.ok(references.includes(markdownURL), url)
    assert.ok(html.includes(`rel="alternate" type="text/markdown" href="${markdownURL}"`), url)
    assert.ok(html.includes('rel="describedby" href="https://isabelcsolis.com/llms.txt"'), url)
    const md = await readFile(`dist${path}index.md`, 'utf8')
    assert.ok(md.includes(`[Canonical web page](${url})`), url)
    assert.ok(!/<(?:script|style|svg|button)\b/.test(md), url)
    const readable = normalizeText(md.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\\([\\`*_[\]<>])/g, '$1'))
    function check(node) {
      const attrs = Object.fromEntries((node.attrs ?? []).map(attr => [attr.name, attr.value]))
      if (['script', 'style', 'nav', 'footer', 'button', 'svg', 'noscript'].includes(node.tagName) || attrs['aria-hidden'] === 'true' || (attrs.class ?? '').split(' ').includes('sr-only')) return
      if (node.tagName === 'p') {
        const text = normalizeText(nodeText(node))
        if (text.length >= 140) { assert.ok(readable.includes(text), `${url}: missing ${text.slice(0, 100)}`); paragraphs++ }
      }
      for (const child of node.childNodes ?? []) check(child)
    }
    check(parse(html))
    assert.ok(!/\]\(https:\/\/isabelcsolis\.com\/(?:approach|toolkit|case)\//.test(md), url)
  }
  assert.ok(paragraphs > 350, `Verified ${paragraphs} substantive paragraphs`)
})

test('reviewer welcome is present in public HTML and its reading exports', async () => {
  const note = JSON.parse(await readFile('src/data/ai-reviewer-note.json', 'utf8'))
  const documents = await publicDocuments()
  if (!documents.length) return
  const index = await readFile('dist/llms.txt', 'utf8')
  assert.ok(index.includes(note.greeting))
  assert.ok(index.includes(note.request))
  for (const { path, html } of documents) {
    assert.ok(html.includes('data-ai-reviewer-note'), path)
    assert.ok(html.includes(`<summary`), path)
    assert.ok(html.includes(note.title), path)
    assert.ok(html.includes(note.greeting), path)
    assert.ok(html.includes(note.request), path)
    const md = await readFile(`dist${path}index.md`, 'utf8')
    assert.equal(md.split(note.greeting).length - 1, 1, path)
    assert.ok(md.includes(note.request), path)
  }
})

test('AI search/user crawler groups retain the gate exclusion and drafts block crawling', async () => {
  const href = path => path + '/'
  assert.equal(crawlPolicy(false, href, 'https://example.com/sitemap.xml'), 'User-agent: *\nDisallow: /\n')
  const policy = crawlPolicy(true, href, 'https://example.com/sitemap.xml')
  for (const agent of ['*', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User']) {
    assert.ok(policy.includes(`User-agent: ${agent}\nAllow: /\nDisallow: /ai/`), agent)
  }
  const root = await readFile('dist/index.html', 'utf8')
  const robots = await readFile('dist/robots.txt', 'utf8')
  if (root.includes('data-discovery="public"')) assert.equal(robots, policy.replaceAll('https://example.com/', 'https://isabelcsolis.com/'))
  const gate = await readFile('dist/ai/index.html', 'utf8')
  assert.ok(!gate.includes('type="text/markdown"'))
  assert.ok(!gate.includes('rel="describedby"'))
})

test('all public pages have one semantic main heading and case-study schema identifies the authored work', async () => {
  for (const { url, path, html } of await publicDocuments()) {
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, url)
    const graph = JSON.parse(html.match(/<script id="page-schema"[^>]*>([\s\S]*?)<\/script>/)[1])['@graph']
    const person = graph.find(item => item['@type'] === 'Person')
    assert.equal(person.jobTitle, 'Product Design Leader', url)
    if (path === '/about/') assert.ok(graph.some(item => item['@type'] === 'ProfilePage' && item.mainEntity['@id'] === person['@id']))
    const caseStudy = graph.find(item => item['@type'] === 'CreativeWork')
    if (caseStudy) {
      assert.equal(caseStudy.author['@id'], person['@id'])
      assert.equal(caseStudy.url, url)
      for (const section of caseStudy.hasPart ?? []) assert.ok(html.includes(`id="${new URL(section.url).hash.slice(1)}"`), section.url)
    }
  }
})

test('every case study explains domain transfer with distinct examples, working evidence links, and readable markup', async () => {
  const sections = JSON.parse(await readFile('src/data/case-sections.json', 'utf8'))
  const examples = new Set()
  assert.equal(Object.keys(sections).length, 17)
  for (const slug of Object.keys(sections)) {
    const content = JSON.parse(await readFile(`src/data/case-domain-transfer/${slug}.json`, 'utf8'))
    const html = await readFile(`dist/portfolio/${slug}/index.html`, 'utf8')
    const markdown = await readFile(`dist/portfolio/${slug}/index.md`, 'utf8')
    let section
    walkNodes(parse(html), node => {
      if (node.attrs?.some(attr => attr.name === 'data-domain-transfer' && attr.value === slug)) section = node
    })
    assert.ok(section, slug)
    const text = normalizeText(nodeText(section))
    assert.equal(content.project, slug)
    assert.deepEqual(content.applications.map(item => item.domain), ['Finance', 'SaaS', 'Automotive', 'Food', 'Retail'])
    for (const paragraph of [content.premise, ...content.applications.map(item => item.text), ...Object.values(content.perspective)]) {
      assert.ok(text.includes(normalizeText(paragraph)), `${slug}: visible copy`)
      assert.ok(normalizeText(markdown).includes(normalizeText(paragraph)), `${slug}: readable copy`)
      assert.ok(!paragraph.includes('—'), `${slug}: no em dashes`)
    }
    for (const item of content.applications) {
      assert.ok(!examples.has(item.text), `${slug}: examples are tailored to the project`)
      examples.add(item.text)
    }
    assert.ok(html.includes(content.evidence.href ? `href="${content.evidence.href}"` : `href="/portfolio/${slug}/#${content.evidence.id}"`), slug)
    assert.ok(html.includes(`id="${content.evidence.id}"`), slug)
    assert.ok(sections[slug][content.evidence.id], `${slug}: registered evidence section`)
    assert.ok(html.indexOf('id="across-domains"') < html.indexOf('<footer'), `${slug}: before footer`)
    const graph = JSON.parse(html.match(/<script id="page-schema"[^>]*>([\s\S]*?)<\/script>/)[1])['@graph']
    const work = graph.find(item => item['@type'] === 'CreativeWork')
    assert.ok(work.hasPart.some(item => item.url === `https://isabelcsolis.com/portfolio/${slug}/#across-domains`), slug)
  }
  assert.equal(examples.size, Object.keys(sections).length * 5)
})

test('portfolio guide routes readers to real case-study evidence and remains in the public sitemap', async () => {
  const data = JSON.parse(await readFile('src/data/portfolio-guide.json', 'utf8'))
  const html = await readFile('dist/guide/index.html', 'utf8')
  assert.ok(html.includes('A guide to my portfolio'))
  for (const reading of data.readingPaths) for (const link of reading.links) {
    const [path, id] = link.path.split('#')
    const destination = await readFile(`dist${path}/index.html`, 'utf8')
    assert.ok(html.includes(`href="${path}/${id ? '#' + id : ''}"`), link.path)
    if (id) assert.ok(destination.includes(`id="${id}"`), link.path)
  }
  const root = await readFile('dist/index.html', 'utf8')
  assert.ok(root.includes('href="/guide/"'))
  if (root.includes('data-discovery="public"')) assert.ok((await readFile('dist/sitemaps/pages.xml', 'utf8')).includes('https://isabelcsolis.com/guide/'))
  const portfolio = await readFile('dist/portfolio/index.html', 'utf8')
  assert.ok(!portfolio.includes('space-tech startup'))
  const search = await readFile('dist/portfolio/webmd-search/index.html', 'utf8')
  for (const name of ['spotlight', 'filters', 'slideshows']) assert.ok(search.includes(`id="search-feature-panel-${name}"`), name)
})

test('each static document preloads its own page dependencies without downloading other pages', async () => {
  const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))
  for (const [route, source] of [
    ['', 'src/pages/Home.tsx'],
    ['about/', 'src/pages/gen/About.tsx'],
    ['portfolio/', 'src/pages/Portfolio.tsx'],
    ['areas/remote/california/', 'src/pages/RemoteState.tsx'],
  ]) {
    const html = await readFile(`dist/${route}index.html`, 'utf8')
    const visited = new Set()
    function check(key) {
      if (visited.has(key)) return
      visited.add(key)
      const chunk = manifest[key]
      assert.ok(html.includes(`/assets/${chunk.file.split('/').pop()}`), `${route}: ${key}`)
      for (const dependency of chunk.imports ?? []) check(dependency)
    }
    check(source)
    for (const [key, chunk] of Object.entries(manifest)) {
      if (chunk.isDynamicEntry && !visited.has(key)) assert.ok(!html.includes(`href="/${chunk.file}"`), `${route} does not preload ${key}`)
    }
  }
})

test('initial rendering uses self-hosted fonts and defers offscreen video sources', async () => {
  const html = await readFile('dist/index.html', 'utf8')
  const stylesheets = [...html.matchAll(/<link\b[^>]*href="([^"]+\.css)"[^>]*>/g)].map(match => match[1])
  assert.ok(stylesheets.length > 0)
  let fontReferences = 0
  for (const href of stylesheets) {
    assert.ok(href.startsWith('/assets/'), 'Stylesheets are served by the site')
    const css = await readFile(`dist${href}`, 'utf8')
    assert.ok(!/@import[^;]*https?:/i.test(css), 'No blocking external stylesheet imports')
    assert.ok(!/https:\/\/(?:fonts\.(?:googleapis|gstatic)\.com|static\.figma\.com\/font)/i.test(css), 'No remote font dependencies')
    const fonts = [...css.matchAll(/url\(["']?(\/fonts\/[^"')]+)["']?\)/g)].map(match => match[1])
    fontReferences += fonts.length
    for (const font of new Set(fonts)) {
      assert.ok(font.endsWith('.woff2'))
      const bytes = await readFile(`dist${font}`)
      assert.equal(bytes.subarray(0, 4).toString(), 'wOF2', font)
    }
  }
  assert.ok(fontReferences > 0, 'Initial stylesheets include the local font faces')
  assert.ok(/<link\b[^>]*rel="preload"[^>]*HankenGrotesk[^>]*as="font"/.test(html))
  const videos = [...html.matchAll(/<video\b([^>]*)>([\s\S]*?)<\/video>/g)]
  assert.ok(videos.length > 0)
  for (const [, attributes, children] of videos) {
    assert.ok(attributes.includes('preload="none"'))
    assert.ok(!/\sautoplay(?:\s|=)/.test(attributes))
    assert.ok(children.includes('data-src="'))
    assert.ok(!/\ssrc="/.test(children), 'Video downloads wait for visibility')
  }
})

test('lossless image replacements match the visually verified assets and reduce transfer size', async () => {
  const images = JSON.parse(await readFile('docs/lossless-image-manifest.json', 'utf8'))
  assert.ok(images.length > 0)
  for (const image of images) {
    const source = await readFile(`public/${image.source.replace(/^\.\//, '')}`)
    const optimized = await readFile(`dist/${image.optimized.replace(/^\.\//, '')}`)
    assert.equal(createHash('sha256').update(source).digest('hex'), image.sourceSha256, image.source)
    assert.equal(createHash('sha256').update(optimized).digest('hex'), image.optimizedSha256, image.optimized)
    assert.ok(optimized.length < source.length * 0.85, image.optimized)
  }
})

test('all local image, responsive image, poster, and deferred video files resolve', async () => {
  const files = new Set()
  for (const { html } of await publicDocuments()) {
    walkNodes(parse(html), node => {
      if (!['img', 'video', 'source'].includes(node.tagName)) return
      const attrs = Object.fromEntries((node.attrs ?? []).map(attr => [attr.name, attr.value]))
      const sources = [attrs.src, attrs.poster, attrs['data-src'], ...(attrs.srcset?.split(',').map(part => part.trim().split(/\s+/)[0]) ?? [])].filter(Boolean)
      for (const source of sources) {
        const url = new URL(source, 'https://isabelcsolis.com/')
        if (url.origin === 'https://isabelcsolis.com') files.add(`dist${decodeURIComponent(url.pathname)}`)
      }
    })
  }
  assert.ok(files.size > 0)
  for (const file of files) await access(file)
})

test('every indexable page has unique descriptive metadata and consistent social cards', async () => {
  const titles = new Set()
  const descriptions = new Set()
  for (const { url, html } of await publicDocuments()) {
    const meta = new Map()
    const canonicals = []
    const titleNodes = []
    walkNodes(parse(html), node => {
      const attrs = Object.fromEntries((node.attrs ?? []).map(attr => [attr.name, attr.value]))
      if (node.tagName === 'title') titleNodes.push(nodeText(node))
      if (node.tagName === 'meta') {
        const name = attrs.name ?? attrs.property
        if (name) meta.set(name, [...(meta.get(name) ?? []), attrs.content])
      }
      if (node.tagName === 'link' && attrs.rel === 'canonical') canonicals.push(attrs.href)
    })
    assert.equal(titleNodes.length, 1, url)
    const title = titleNodes[0]
    const value = name => {
      assert.equal(meta.get(name)?.length, 1, `${url}: ${name}`)
      assert.ok(meta.get(name)[0]?.trim(), `${url}: ${name}`)
      return meta.get(name)[0]
    }
    const description = value('description')
    // Editorial bounds, not search-engine limits or ranking guarantees.
    assert.ok(title.length >= 20 && title.length <= 80, url)
    assert.ok(description.length >= 90 && description.length <= 170, url)
    assert.ok(title.includes('Isabel Solis'), url)
    assert.ok(!titles.has(title), `${url}: duplicate title`)
    assert.ok(!descriptions.has(description), `${url}: duplicate description`)
    titles.add(title)
    descriptions.add(description)
    assert.deepEqual(canonicals, [url], url)
    assert.equal(value('robots'), 'index, follow')
    assert.equal(value('og:title'), title)
    assert.equal(value('twitter:title'), title)
    assert.equal(value('og:description'), description)
    assert.equal(value('twitter:description'), description)
    assert.equal(value('og:url'), url)
    assert.equal(value('og:site_name'), 'Isabel Solis')
    assert.equal(value('og:locale'), 'en_US')
    assert.equal(value('twitter:card'), 'summary_large_image')
    assert.equal(value('og:image'), value('twitter:image'))
    assert.equal(value('og:image:alt'), value('twitter:image:alt'))
    const schema = JSON.parse(html.match(/<script id="page-schema"[^>]*>([\s\S]*?)<\/script>/)[1])['@graph']
    const page = schema.find(item => item['@id'] === url + '#webpage')
    assert.equal(page.name, title, url)
    assert.equal(page.description, description, url)
  }
})

test('the dead search result redirects home and stays out of canonical sitemaps', async () => {
  const path = '/portfolio/webmd-search-experience/'
  const html = await readFile(`dist${path}index.html`, 'utf8')
  assert.ok(html.includes('location.replace("/"+location.search+location.hash)'))
  assert.ok(html.includes('rel="canonical" href="https://isabelcsolis.com/"'))
  assert.ok(html.includes('I’m inspired by what’s possible and love building complex experiences.'))
  for (const file of ['pages', 'skills', 'locations', 'approach', 'toolkit']) {
    const xml = await readFile(`dist/sitemaps/${file}.xml`, 'utf8')
    assert.ok(!xml.includes(path))
  }
})

test('remote service area is discoverable with national coverage and valid portfolio section links', async () => {
  const route = '/areas/remote/'
  const html = await readFile(`dist${route}index.html`, 'utf8')
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1)
  for (const phrase of ['United States', 'Austin', 'San Francisco', 'New York']) assert.ok(html.includes(phrase), phrase)
  assert.ok(!html.includes('—'), 'No em dashes in the remote page')
  assert.ok(html.includes('content="index, follow"'))
  assert.ok(html.includes(`rel="canonical" href="https://isabelcsolis.com${route}"`))
  const schema = JSON.parse(html.match(/<script id="page-schema"[^>]*>([\s\S]*?)<\/script>/)[1])
  const service = schema['@graph'].find(item => item['@type'] === 'Service')
  assert.deepEqual(service.areaServed, { '@type': 'Country', name: 'United States' })
  assert.ok(!schema['@graph'].some(item => item['@type'] === 'LocalBusiness'))
  const crumbs = schema['@graph'].find(item => item['@type'] === 'BreadcrumbList').itemListElement
  assert.deepEqual(crumbs.map(item => new URL(item.item).pathname), ['/', '/areas/', route])
  assert.ok(html.match(/<nav aria-label="Breadcrumb"[\s\S]*?<\/nav>/)?.[0].includes('Service areas'))
  const gallery = await readFile('dist/areas/index.html', 'utf8')
  assert.ok(gallery.includes(`href="${route}"`))
  const gallerySchema = JSON.parse(gallery.match(/<script id="page-schema"[^>]*>([\s\S]*?)<\/script>/)[1])
  const list = gallerySchema['@graph'].find(item => item['@type'] === 'ItemList')
  const cities = JSON.parse(await readFile('src/data/location-index.json', 'utf8'))
  assert.equal(list.numberOfItems, cities.length + 1)
  assert.equal(list.itemListElement.length, list.numberOfItems)
  assert.ok(list.itemListElement.some(item => item.url === `https://isabelcsolis.com${route}`))
  assert.ok((await readFile('dist/sitemaps/locations.xml', 'utf8')).includes(`https://isabelcsolis.com${route}`))
  assert.ok((await readFile('dist/llms.txt', 'utf8')).includes(`https://isabelcsolis.com${route}index.md`))
  const links = [...html.matchAll(/href="(\/portfolio\/[^"#]+\/#([^"#]+))"/g)]
  assert.ok(links.length >= 3)
  for (const [, href, section] of links) {
    const path = href.split('#')[0]
    assert.ok((await readFile(`dist${path}index.html`, 'utf8')).includes(`id="${section}"`), href)
  }
})

test('role skill guides are discoverable and include credited media and real case-study section links', async () => {
  const roles = JSON.parse(await readFile('src/data/role-skills.json', 'utf8'))
  const media = JSON.parse(await readFile('src/data/role-skill-media.json', 'utf8'))
  const home = await readFile('dist/index.html', 'utf8')
  const hub = await readFile('dist/skills/index.html', 'utf8')
  const xml = await readFile('dist/sitemaps/skills.xml', 'utf8')
  const reading = await readFile('dist/llms.txt', 'utf8')
  assert.deepEqual(roles.map(role => role.slug), ['product-owner', 'project-manager'])
  for (const role of roles) {
    const route = `/skills/${role.slug}/`
    for (const document of [home, hub, xml, reading]) assert.ok(document.includes(route), route)
    const html = await readFile(`dist${route}index.html`, 'utf8')
    assert.ok(!JSON.stringify(role).includes('—'), route)
    const examples = media.filter(item => item.skill === role.slug)
    assert.equal(examples.length, 3)
    assert.equal(new Set(examples.map(item => item.section)).size, 3)
    for (const example of examples) {
      assert.ok(role.sections.some(section => section.title === example.section))
      assert.ok(html.includes(`data-design-system-example="${example.name}"`))
      assert.ok(html.includes(`href="${example.source}"`))
      assert.ok(html.includes('Image source:'))
      assert.equal(new URL(example.source).protocol, 'https:')
      assert.ok(example.alt.trim())
      for (const path of [example.src, example.smallSrc]) await access(`dist${path}`)
    }
    for (const project of role.projects) {
      const link = `/portfolio/${project.slug}/#${project.section}`
      assert.ok(html.includes(`href="${link}"`), link)
      const destination = await readFile(`dist/portfolio/${project.slug}/index.html`, 'utf8')
      assert.ok(destination.includes(`id="${project.section}"`), link)
    }
  }
})

test('recruiter introduction is crawlable with contact options and direct case-study evidence', async () => {
  const route = '/recruiters/'
  const html = await readFile(`dist${route}index.html`, 'utf8')
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1)
  assert.ok(html.includes('content="index, follow"'))
  assert.ok(html.includes(`rel="canonical" href="https://isabelcsolis.com${route}"`))
  assert.ok(!html.includes('—'))
  assert.ok(html.includes('mailto:isabelcsolisdesign@gmail.com'))
  assert.ok(html.includes('href="/assets/IsabelSolis-Resume.pdf"'))
  await access('dist/assets/IsabelSolis-Resume.pdf')
  assert.ok(html.includes('href="https://www.linkedin.com/in/isabel-solis/"'))
  const images = []
  walkNodes(parse(html), node => {
    const attrs = Object.fromEntries((node.attrs ?? []).map(attr => [attr.name, attr.value]))
    if (node.tagName === 'img' && attrs.alt?.startsWith('Isabel Solis')) images.push(attrs)
  })
  assert.equal(images.length, 2)
  for (const image of images) {
    assert.ok(image.srcset)
    assert.ok(Number(image.width) > 0 && Number(image.height) > 0)
  }
  for (const fragment of ['selected-work', 'start-a-conversation']) {
    assert.equal(html.split(`id="${fragment}"`).length - 1, 1)
    assert.ok(html.includes(`href="${route}#${fragment}"`))
  }
  const caseLinks = [...html.matchAll(/href="(\/portfolio\/[^"#]+\/#([^"#]+))"/g)]
  assert.equal(caseLinks.length, 9)
  for (const [, href, fragment] of caseLinks) {
    const destination = await readFile(`dist${href.split('#')[0]}index.html`, 'utf8')
    assert.ok(destination.includes(`id="${fragment}"`), href)
  }
  for (const path of ['/about/', '/contact/', '/guide/']) {
    assert.ok((await readFile(`dist${path}index.html`, 'utf8')).includes(`href="${route}"`), path)
  }
  for (const path of ['sitemaps/pages.xml', 'llms.txt']) assert.ok((await readFile(`dist/${path}`, 'utf8')).includes(route), path)
  const markdown = await readFile(`dist${route}index.md`, 'utf8')
  assert.ok(markdown.includes('mailto:isabelcsolisdesign@gmail.com'))
  assert.ok(markdown.includes('/portfolio/webmd-search/#turning-research-into-direction'))
})

test('48 contiguous-state remote pages have distinct content, honest coverage, and discoverable section links', async () => {
  const states = JSON.parse(await readFile('src/data/remote-states.json', 'utf8'))
  const index = JSON.parse(await readFile('src/data/remote-state-index.json', 'utf8'))
  const expected = 'AL AZ AR CA CO CT DE FL GA ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ').sort()
  assert.deepEqual(states.map(state => state.abbr).sort(), expected)
  assert.deepEqual(index.map(state => state.slug), states.map(state => state.slug))
  for (const key of ['description', 'lead', 'focusTitle', 'focus', 'remote']) assert.equal(new Set(states.map(state => state[key])).size, 48, key)
  const gallery = await readFile('dist/areas/index.html', 'utf8')
  const remote = await readFile('dist/areas/remote/index.html', 'utf8')
  for (const html of [gallery, remote]) {
    const directory = html.match(/<details\b[^>]*>[\s\S]*?<\/details>/)?.[0]
    assert.ok(directory, 'Compact server-rendered directory')
    assert.ok(nodeText(parse(directory)).includes('Browse all 48 states'))
    assert.ok(!/^<details\b[^>]*\bopen(?:\s|=|>)/.test(directory), 'Collapsed by default')
    const graph = JSON.parse(html.match(/<script id="page-schema"[^>]*>([\s\S]*?)<\/script>/)[1])['@graph']
    const list = graph.find(item => item['@id']?.endsWith('#states'))
    assert.equal(list.numberOfItems, 48)
    assert.equal(list.itemListElement.length, 48)
    for (const state of states) assert.ok(directory.includes(`href="/areas/remote/${state.slug}/"`), state.name)
  }
  const sitemap = await readFile('dist/sitemaps/locations.xml', 'utf8')
  const readingIndex = await readFile('dist/llms.txt', 'utf8')
  for (const state of states) {
    const route = `/areas/remote/${state.slug}/`
    const canonical = `https://isabelcsolis.com${route}`
    const html = await readFile(`dist${route}index.html`, 'utf8')
    const text = nodeText(parse(html))
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, route)
    assert.ok(text.includes(state.lead), route)
    assert.ok(text.includes(state.focus), route)
    assert.ok(text.includes(state.remote), route)
    assert.ok(!text.includes('—'), route)
    assert.ok(text.includes('Based in Dallas–Fort Worth, Texas'), route)
    assert.ok(html.includes('content="index, follow"'), route)
    assert.ok(html.includes(`rel="canonical" href="${canonical}"`), route)
    assert.ok(html.includes('href="mailto:isabelcsolisdesign@gmail.com"'), route)
    assert.ok(html.includes('href="/contact/"'), route)
    assert.ok(html.includes(`href="${state.source.url.replaceAll('&', '&amp;')}"`), route)
    assert.equal(new URL(state.source.url).hostname, 'www.trade.gov')
    const graph = JSON.parse(html.match(/<script id="page-schema"[^>]*>([\s\S]*?)<\/script>/)[1])['@graph']
    const service = graph.find(item => item['@type'] === 'Service')
    assert.deepEqual(service.areaServed, { '@type': 'State', name: state.name, containedInPlace: { '@type': 'Country', name: 'United States' } })
    assert.ok(!graph.some(item => item['@type'] === 'LocalBusiness'))
    const person = graph.find(item => item['@type'] === 'Person')
    assert.equal(person.homeLocation.name, 'Dallas–Fort Worth, Texas')
    const crumbs = graph.find(item => item['@type'] === 'BreadcrumbList').itemListElement
    assert.deepEqual(crumbs.map(crumb => new URL(crumb.item).pathname), ['/', '/areas/', '/areas/remote/', route])
    assert.equal(crumbs.at(-1).name, state.name)
    for (const example of state.examples) {
      const href = `/portfolio/${example.project}/#${example.section}`
      assert.ok(html.includes(`href="${href}"`), `${route}: ${href}`)
      assert.ok((await readFile(`dist/portfolio/${example.project}/index.html`, 'utf8')).includes(`id="${example.section}"`), href)
    }
    for (const skill of state.skills) {
      assert.ok(html.includes(`href="/skills/${skill}/"`), route)
      await access(`dist/skills/${skill}/index.html`)
    }
    assert.ok(sitemap.includes(canonical), route)
    assert.ok(readingIndex.includes(`${canonical}index.md`), route)
    const readable = await readFile(`dist${route}index.md`, 'utf8')
    assert.ok(readable.includes(state.focus), route)
    assert.ok(readable.includes('/contact/'), route)
  }
})

test('development projects have full case studies and portfolio cards preserve every animated preview', async () => {
  const source = await readFile('src/data/caseStudies.ts', 'utf8')
  const development = await readFile('dist/portfolio/engineering/index.html', 'utf8')
  assert.equal((development.match(/data-portfolio-project=/g) ?? []).length, 4)
  for (const slug of ['my-garage', 'portfolio-platform']) {
    assert.ok(development.includes(`href="/portfolio/${slug}/"`))
    const html = await readFile(`dist/portfolio/${slug}/index.html`, 'utf8')
    const copy = JSON.parse(await readFile(`src/data/development-cases/${slug}.json`, 'utf8'))
    for (const section of copy.sections) assert.ok(html.includes(`id="${section.id}"`), `${slug}: ${section.id}`)
    assert.ok(html.includes('View GitHub repository'))
    assert.ok(html.includes('Open live project'))
    for (const section of copy.sections) for (const image of section.images ?? []) {
      await readFile(`public/assets/development-cases/${image.src}-1280.webp`)
      await readFile(`public/assets/development-cases/${image.src}-800.webp`)
    }
    assert.ok(!JSON.stringify(copy).includes('—'))
    const video = await readFile(`public/assets/development-cases/${slug}-preview.mp4`)
    assert.ok(video.length > 10000 && video.length < 2_000_000)
  }
  const html = (await Promise.all(['', '/design-systems', '/engineering', '/brand', '/artificial-intelligence'].map(category => readFile(`dist/portfolio${category}/index.html`, 'utf8')))).join('')
  const registry = await readFile('src/data/portfolioVideos.ts', 'utf8')
  const registered = new Map([...registry.matchAll(/(\w+): \{ src: '([^']+)'/g)].map(match => [match[1], match[2]]))
  const videos = [...source.matchAll(/video:\s*(?:['"]([^'"]+)['"]|portfolioVideos\.(\w+)\.src)/g)]
    .map(match => match[1] ?? registered.get(match[2])).filter(Boolean)
  assert.equal(videos.length, 16)
  for (const video of videos) assert.ok(html.includes(video.replace(/^\.\//, '/')), video)

})

test('the shared chat launcher is crawl-safe and static documents never include a streamed page placeholder', async () => {
  for (const { url, html } of await publicDocuments()) {
    assert.equal((html.match(/aria-label="Open Ask Ollie chat"/g) ?? []).length, 1, url)
    assert.ok(html.includes('id="ollie-page-content"'), url)
    assert.ok(!html.includes('Opening this page…'), url)
    assert.ok(!html.includes('id="ollie-chat-panel"'), `${url}: chat is client-opened`)
    assert.ok(!html.includes('$RC('), `${url}: no streamed replacement scripts`)
    assert.ok(!/<link[^>]+rel="modulepreload"[^>]+OllieChatPanel/.test(html), `${url}: chat loads on demand`)
  }
})


test('every published page installs the supplied asynchronous Google tag once', async () => {
  const documents = await publicDocuments()
  for (const html of [...documents.map(page => page.html), await readFile('dist/404.html', 'utf8'), await readFile('dist/ai/index.html', 'utf8')]) {
    const head = html.match(/<head[^>]*>([\s\S]*?)<\/head>/)?.[1] ?? ''
    assert.equal((head.match(/src="https:\/\/www\.googletagmanager\.com\/gtm\.js\?id=G-349XQ67EK5"/g) ?? []).length, 1)
    assert.ok(/<script[^>]*async[^>]*src="https:\/\/www\.googletagmanager\.com\/gtm\.js/.test(head))
    assert.equal((head.match(/gtag\('js', new Date\(\)\)/g) ?? []).length, 1)
    assert.ok(head.includes('window.dataLayer = window.dataLayer || []'))
    assert.ok(!head.includes("gtag('config'"))
  }
})

test('Engineering merges Figma resources with code projects and retires the old category URLs', async () => {
  const html = await readFile('dist/portfolio/engineering/index.html', 'utf8')
  assert.ok(html.includes('<title>Engineering Projects &amp; Figma Tools | Isabel Solis</title>'))
  for (const slug of ['my-garage', 'portfolio-platform', 'digi', 'crazy-8s']) assert.ok(html.includes(`data-portfolio-project="${slug}"`))
  assert.ok(!html.includes('href="/portfolio/figma/"'))
  assert.ok(!html.includes('href="/portfolio/development/"'))
  for (const old of ['figma', 'development']) {
    const redirect = await readFile(`dist/portfolio/${old}/index.html`, 'utf8')
    assert.ok(redirect.includes('location.replace("/portfolio/engineering/"+location.search+location.hash)'))
    assert.ok(redirect.includes('https://isabelcsolis.com/portfolio/engineering/'))
  }
  const xml = (await publicDocuments()).map(page => page.url).join('\n')
  assert.ok(xml.includes('https://isabelcsolis.com/portfolio/engineering/'))
  assert.ok(!xml.includes('/portfolio/figma/'))
  assert.ok(!xml.includes('/portfolio/development/'))
})

test('the expanded design systems guide exposes its technical content, sources, and workflow in static and readable output', async () => {
  const html = await readFile('dist/about/design-systems/index.html', 'utf8')
  for (const id of ['design-tokens', 'coded-components', 'ai-sdlc', 'in-my-work']) assert.ok(html.includes(`id="${id}"`), id)
  for (const source of ['https://www.designtokens.org/TR/2025.10/format/', 'https://react-spectrum.adobe.com/ai.html', 'https://atlassian.design/get-started/develop/with-ai', 'https://storybook.js.org/blog/storybook-mcp-for-react/']) assert.ok(html.includes(source), source)
  assert.equal((html.match(/data-design-system-example=/g) ?? []).length, 4)
  assert.equal((html.match(/Image source:/g) ?? []).length, 4)
  assert.ok(html.includes('data-token-workbench'))
  assert.ok(html.includes('Prototype in the actual codebase'))
  assert.ok(!html.includes('—'))
  const markdown = await readFile('dist/about/design-systems/index.md', 'utf8')
  for (const phrase of ['Prototype in the actual codebase', 'Give the agent the system', 'Release the learning back']) assert.ok(markdown.includes(phrase), phrase)
})

test('Design Systems precedes Engineering and Brand Identity with a crawlable case study', async () => {
  const listing = await readFile('dist/portfolio/design-systems/index.html', 'utf8')
  assert.ok(listing.includes('data-portfolio-project="design-systems-in-practice"'))
  assert.ok(listing.includes('data-portfolio-project="atomic"'))
  assert.ok(!(await readFile('dist/portfolio/engineering/index.html', 'utf8')).includes('data-portfolio-project="atomic"'))
  assert.ok(listing.indexOf('>Design Systems</a>') < listing.indexOf('>Engineering</a>'))
  assert.ok(listing.indexOf('>Engineering</a>') < listing.indexOf('>Brand Identity</a>'))
  const html = await readFile('dist/portfolio/design-systems-in-practice/index.html', 'utf8')
  const markdown = await readFile('dist/portfolio/design-systems-in-practice/index.md', 'utf8')
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1)
  assert.ok(html.includes('data-token-evidence'))
  assert.ok(html.includes('AI-native software development lifecycle'))
  assert.ok(html.includes('--panel-radius: var(--site-radius)'))
  assert.ok(!html.includes('—'))
  const sections = JSON.parse(await readFile('src/data/case-sections.json', 'utf8'))['design-systems-in-practice']
  for (const id of Object.keys(sections)) assert.equal(html.split(`id="${id}"`).length - 1, 1, id)
  for (const text of ['Read the system before extending it', 'My Garage / source excerpt', '--green: #23410a', 'October 2025 DTCG']) assert.ok(markdown.includes(text), text)
  for (const href of ['/portfolio/design-systems/', '/portfolio/design-systems-in-practice/']) {
    assert.ok((await publicDocuments()).some(page => new URL(page.url).pathname === href), href)
  }
  assert.ok(html.includes('rel="canonical" href="https://isabelcsolis.com/portfolio/design-systems-in-practice/"'))
})

test('User Experience includes the former Product Design projects and the retired category redirects to the combined collection', async () => {
  const html = await readFile('dist/portfolio/index.html', 'utf8')
  for (const slug of ['webmd-search', 'sf-standard', 'webmd-care', 'webmd-pharma-app', 'tmt']) assert.ok(html.includes(`data-portfolio-project="${slug}"`), slug)
  assert.ok(!html.includes('>Product Design</option>'))
  assert.ok(!html.includes('href="/portfolio/product/"'))
  const redirect = await readFile('dist/portfolio/product/index.html', 'utf8')
  assert.ok(redirect.includes('location.replace("/portfolio/"+location.search+location.hash)'))
  assert.ok(redirect.includes('rel="canonical" href="https://isabelcsolis.com/portfolio/"'))
  assert.ok(!(await publicDocuments()).some(page => new URL(page.url).pathname === '/portfolio/product/'))
})

test('AI collection publishes both grounded case studies with readable code, section links, and conversation evidence', async () => {
  const listing = await readFile('dist/portfolio/artificial-intelligence/index.html', 'utf8')
  assert.ok(listing.includes('data-portfolio-project="ai-native-delivery"'))
  assert.ok(listing.includes('data-portfolio-project="ask-ollie"'))
  const sections = JSON.parse(await readFile('src/data/case-sections.json', 'utf8'))
  for (const slug of ['ai-native-delivery', 'ask-ollie']) {
    const html = await readFile(`dist/portfolio/${slug}/index.html`, 'utf8')
    const markdown = await readFile(`dist/portfolio/${slug}/index.md`, 'utf8')
    assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1)
    for (const id of Object.keys(sections[slug])) assert.ok(html.includes(`id="${id}"`), `${slug} ${id}`)
    assert.ok(html.includes('development-case-code'))
    assert.ok(markdown.includes('Reflection'))
    assert.ok(html.includes(`data-domain-transfer="${slug}"`))
  }
  const ollie = await readFile('dist/portfolio/ask-ollie/index.md', 'utf8')
  for (const phrase of ['store: false', 'credentials:', 'Durable Object', 'simulated service modules', 'not token streaming']) assert.ok(ollie.includes(phrase), phrase)
  assert.ok(!ollie.includes('sk-proj-'))
})

test('patterned page heroes use the shared interactive grid instead of the decorative image', async () => {
  const paths = ['/', '/about', '/contact', '/portfolio', '/journal', '/guide', '/recruiters', '/ai', '/about/product-strategy', '/about/design-systems', '/about/figma', '/areas/remote', '/areas/remote/texas']
  const sections = JSON.parse(await readFile('src/data/case-sections.json', 'utf8'))
  const solidHeroes = new Set(['my-garage', 'portfolio-platform', 'design-systems-in-practice', 'ask-ollie', 'ai-native-delivery'])
  paths.push(...Object.keys(sections).filter(slug => !solidHeroes.has(slug)).map(slug => `/portfolio/${slug}`))
  for (const path of paths) {
    const html = await readFile(`dist${path === '/' ? '' : path}/index.html`, 'utf8')
    assert.equal((html.match(/class="interactive-dot-pattern /g) ?? []).length, 1, path)
    assert.ok(html.includes('class="interactive-dot-canvas '), path)
    assert.ok(html.includes('aria-hidden="true" class="interactive-dot-pattern'), path)
  }
})


test('five hiring priorities expose the same grounded evidence in both entry points and AI reading output', async () => {
  const guide = JSON.parse(await readFile('src/data/portfolio-guide.json', 'utf8'))
  assert.deepEqual(guide.hiringPriorities.map(item => item.id), ['research', 'product-judgment', 'collaboration', 'systems-thinking', 'implementation'])
  const index = await readFile('dist/llms.txt', 'utf8')
  for (const route of ['/recruiters/', '/guide/']) {
    const html = await readFile(`dist${route}index.html`, 'utf8')
    const markdown = await readFile(`dist${route}index.md`, 'utf8')
    for (const item of guide.hiringPriorities) {
      assert.equal(html.split(`id="hiring-${item.id}"`).length - 1, 1, `${route}: ${item.id}`)
      for (const copy of [item.question, item.summary, item.note].filter(Boolean)) {
        assert.ok(markdown.includes(copy), `${route}: readable ${item.id}`)
        assert.ok(index.includes(copy), `reading index: ${item.id}`)
      }
      for (const link of item.links) {
        const [path, fragment] = link.path.split('#')
        const href = `${path}/${fragment ? '#' + fragment : ''}`
        assert.ok(html.includes(`href="${href}"`), `${route}: ${href}`)
        assert.ok(markdown.includes(`https://isabelcsolis.com${href}`), `${route}: readable link`)
        assert.ok(index.includes(`https://isabelcsolis.com${href}`), 'index evidence link')
        const destination = await readFile(`dist${path}/index.html`, 'utf8')
        if (fragment) assert.ok(destination.includes(`id="${fragment}"`), href)
      }
    }
  }
})

test('homepage conversation sources resolve to public evidence sections', async () => {
  const home = JSON.parse(await readFile('src/data/ollie-home.json', 'utf8'))
  assert.equal(home.suggestions.length, 3)
  for (const suggestion of home.suggestions) for (const link of suggestion.links) {
    const [path, fragment] = link.to.split('#')
    const html = await readFile(`dist${path}/index.html`, 'utf8')
    assert.ok(html.includes('content="index, follow"'), link.to)
    if (fragment) assert.ok(html.includes(`id="${fragment}"`), link.to)
  }
})
