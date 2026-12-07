import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { pageDocument, sitemap, sitemapFiles } from './html.mjs'

const metadata = { title: 'Existing title & identity', description: 'Existing "summary" <verbatim>', canonical: 'https://isabelcsolis.com/case/example/', image: 'https://isabelcsolis.com/assets/example.jpg' }
const shell = '<html><head><title>Old</title><meta name="robots" content="noindex"><meta property="og:title" content="Old"></head><body><div id="root"></div></body></html>'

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
  const xml = sitemap([{ path: '/case/example' }, { path: '/ai', restricted: true }], () => metadata)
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
  assert.ok(gate.includes('type="password"'))
  assert.ok(gate.includes('content="noindex, nofollow"'))
  assert.ok(!gate.includes('Hi, I&#x27;m Ollie.'))
  await assert.rejects(access('dist/.prerender/entry-server.js'))
})

test('all original public media and resume bytes are preserved', async () => {
  const baseline = JSON.parse(await readFile('docs/baseline.json', 'utf8'))
  for (const [file, expected] of Object.entries(baseline.public_sha256)) {
    assert.equal(createHash('sha256').update(await readFile(file)).digest('hex'), expected, file)
    assert.equal(createHash('sha256').update(await readFile(file.replace(/^public\//, 'dist/'))).digest('hex'), expected, `built ${file}`)
  }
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
        const canonical = new URL(url)
        const root = new URL(html.match(/rel="canonical" href="([^"]+)"/)[1])
        assert.ok(canonical.pathname.startsWith(root.pathname))
        const route = canonical.pathname.slice(root.pathname.length)
        assert.notEqual(route, 'ai/')
        const document = await readFile(`dist/${route}index.html`, 'utf8')
        assert.ok(document.includes(`rel="canonical" href="${url}"`), url)
        assert.ok(document.includes('content="index, follow"'), url)
        urls.push(url)
      }
    }
    const locations = JSON.parse(await readFile('src/data/location-index.json', 'utf8'))
    const skills = JSON.parse(await readFile('src/data/skill-index.json', 'utf8'))
    assert.equal(urls.length, 19 + skills.length + 1 + locations.length + 1)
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
  assert.equal(skills.length, 9)
  const titles = new Set()
  for (const skill of skills) {
    const html = await readFile(`dist/skills/${skill.slug}/index.html`, 'utf8')
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, skill.slug)
    assert.ok(html.includes('Read the case study'), skill.slug)
    assert.ok(html.includes('Related skills'), skill.slug)
    assert.ok(html.includes(`/case/${skill.projectSlug}/`), skill.slug)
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
    for (const slug of city.projects) assert.ok(html.includes(`/case/${slug}/`), city.slug)
  }
  for (const slug of ['westlake', 'addison', 'plano', 'irving', 'coppell']) assert.ok(cities.some(city => city.slug === slug), slug)
  const homepage = await readFile('dist/index.html', 'utf8')
  for (const skill of JSON.parse(await readFile('src/data/skill-index.json', 'utf8'))) assert.ok(homepage.includes(`/skills/${skill.slug}/`))
})
