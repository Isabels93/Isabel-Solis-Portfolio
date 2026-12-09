import assert from 'node:assert/strict'
import { before, after, test } from 'node:test'
import { spawn } from 'node:child_process'
import { chromium } from 'playwright-core'

const base = process.env.NAVIGATION_TEST_URL ?? 'http://127.0.0.1:8451'
const aboutChunk = /\/assets\/About-[^/]+\.js$/
let server, browser

before(async () => {
  if (!process.env.NAVIGATION_TEST_URL) {
    server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', '8451', '--strictPort'], { stdio: 'ignore' })
    const deadline = Date.now() + 10_000
    while (true) {
      try { if ((await fetch(base)).ok) break } catch { /* preview is starting */ }
      if (Date.now() > deadline || server.exitCode !== null) throw new Error('Production preview did not start')
      await new Promise(resolve => setTimeout(resolve, 100))
    }
  }
  const executablePath = process.env.CHROME_PATH
  browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : process.platform === 'darwin' ? { channel: 'chrome' } : {}) })
})

after(async () => {
  await browser?.close()
  server?.kill('SIGTERM')
})

async function session(t, options = {}) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce', ...options })
  t.after(() => context.close())
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  return { context, page, errors }
}

async function home(page) {
  await page.goto(base, { waitUntil: 'domcontentloaded' })
  // Wait for hydration of the actual navigation link, not just its prerendered HTML.
  await page.waitForFunction(() => typeof document.querySelector('.site-nav-links a')?.onclick === 'function')
}
const aboutLink = page => page.locator('.site-nav-links').getByRole('link', { name: /About Me/ })
const expectAbout = async page => {
  await page.getByRole('heading', { level: 1, name: /Good design questions/ }).waitFor()
  await page.waitForFunction(() => typeof document.querySelector('.site-nav-links a')?.onclick === 'function')
}
const expectRecovery = page => page.getByRole('heading', { name: 'This page couldn’t finish loading.' }).waitFor()

function heldRequest() {
  let release
  const promise = new Promise(resolve => { release = resolve })
  return { promise, release }
}

test('hovering a destination warms its code without navigating or repeating the request', async t => {
  const { page, errors } = await session(t)
  let requests = 0
  page.on('request', request => { if (aboutChunk.test(request.url())) requests++ })
  await home(page)
  assert.equal(requests, 0)
  await aboutLink(page).hover()
  await page.waitForFunction(() => performance.getEntriesByType('resource').some(r => /\/About-[^/]+\.js$/.test(r.name)))
  assert.equal(new URL(page.url()).pathname, '/')
  assert.match(await page.getByRole('heading', { level: 1 }).innerText(), /I’m Isabel/)
  await aboutLink(page).click()
  await expectAbout(page)
  assert.equal(requests, 1)
  assert.deepEqual(errors, [])
})

test('data saver avoids speculative page downloads', async t => {
  const { context, page } = await session(t)
  await context.addInitScript(() => Object.defineProperty(navigator, 'connection', { value: { saveData: true, effectiveType: '4g' } }))
  let requests = 0
  page.on('request', request => { if (aboutChunk.test(request.url())) requests++ })
  await home(page)
  await aboutLink(page).hover()
  await aboutLink(page).focus()
  await page.waitForTimeout(200)
  assert.equal(requests, 0)
  await aboutLink(page).click()
  await expectAbout(page)
  assert.equal(requests, 1)
})

test('a delayed page keeps the current content and navigation visible until it is ready', async t => {
  const { page, errors } = await session(t)
  const gate = heldRequest()
  t.after(gate.release)
  await page.route(aboutChunk, async route => { await gate.promise; await route.continue().catch(() => {}) })
  await home(page)
  await aboutLink(page).click()
  await page.getByRole('status').filter({ hasText: 'Opening page…' }).waitFor()
  assert.match(await page.getByRole('heading', { level: 1 }).innerText(), /I’m Isabel/)
  assert.equal(await page.locator('.site-nav-links').isVisible(), true)
  gate.release()
  await expectAbout(page)
  await page.waitForFunction(() => document.title === 'About Isabel Solis | Product Design Leader')
  assert.equal(await page.getByRole('status').filter({ hasText: 'Opening page…' }).count(), 0)
  assert.deepEqual(errors, [])
})

test('a missing deployment chunk recovers once and preserves the query and section link', async t => {
  const { page, errors } = await session(t)
  let chunks = 0, documents = 0
  await page.route(aboutChunk, route => ++chunks === 1 ? route.fulfill({ status: 404, contentType: 'text/plain', body: 'Not found' }) : route.continue())
  await home(page)
  page.on('request', request => { if (request.isNavigationRequest() && request.frame() === page.mainFrame()) documents++ })
  await page.evaluate(() => {
    history.pushState(null, '', '/about/?source=recovery#toolkit')
    dispatchEvent(new PopStateEvent('popstate'))
  })
  await expectAbout(page)
  try {
    await page.waitForFunction(() => document.querySelector('.about-hero-portrait img')?.complete && window.scrollY > 300)
  } catch (error) {
    console.error('Recovery state', await page.evaluate(() => ({ url: location.href, scroll: scrollY, ready: document.readyState, sectionTop: document.getElementById('toolkit')?.getBoundingClientRect().top, imageComplete: document.querySelector('.about-hero-portrait img')?.complete })))
    throw error
  }
  assert.equal(new URL(page.url()).search, '?source=recovery')
  assert.equal(new URL(page.url()).hash, '#toolkit')
  assert.equal(documents, 1)
  assert.ok(chunks >= 2)
  assert.deepEqual(errors, [])
})

test('a persistent failure provides native recovery links and does not loop reloads', async t => {
  const { page, errors } = await session(t)
  let unavailable = true, documents = 0
  await page.route(aboutChunk, route => unavailable ? route.abort('failed') : route.continue())
  await home(page)
  page.on('request', request => { if (request.isNavigationRequest() && request.frame() === page.mainFrame()) documents++ })
  await aboutLink(page).click()
  await expectRecovery(page)
  await page.waitForTimeout(400)
  assert.equal(documents, 1)
  assert.equal(await page.getByRole('link', { name: 'Try again', exact: true }).getAttribute('href'), base + '/about/')
  unavailable = false
  await page.getByRole('link', { name: 'Try again', exact: true }).click()
  await expectAbout(page)
  assert.equal(documents, 2)
  assert.deepEqual(errors, [])
})

test('blocked session storage gives a usable fallback without attempting automatic reloads', async t => {
  const { context, page, errors } = await session(t)
  await context.addInitScript(() => Object.defineProperty(window, 'sessionStorage', { get() { throw new Error('Storage unavailable') } }))
  await page.route(aboutChunk, route => route.abort('failed'))
  await home(page)
  let documents = 0
  page.on('request', request => { if (request.isNavigationRequest() && request.frame() === page.mainFrame()) documents++ })
  await aboutLink(page).click()
  await expectRecovery(page)
  assert.equal(documents, 0)
  await page.getByRole('navigation', { name: 'Recovery navigation' }).getByRole('link', { name: 'Contact', exact: true }).click()
  await page.waitForURL(base + '/contact/')
  assert.equal(documents, 1)
  assert.deepEqual(errors, [])
})

test('going offline during navigation shows recovery content instead of navigating to a browser error', async t => {
  const { context, page, errors } = await session(t)
  await home(page)
  await context.setOffline(true)
  let documents = 0
  page.on('request', request => { if (request.isNavigationRequest() && request.frame() === page.mainFrame()) documents++ })
  await aboutLink(page).click()
  await expectRecovery(page)
  assert.equal(documents, 0)
  assert.deepEqual(errors, [])
})

test('a stalled import recovers after the loading deadline', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t)
  const gate = heldRequest()
  t.after(gate.release)
  let chunks = 0
  await page.route(aboutChunk, async route => {
    if (++chunks === 1) await gate.promise
    await route.continue().catch(() => {})
  })
  await home(page)
  await aboutLink(page).click()
  await page.getByRole('status').filter({ hasText: 'Opening page…' }).waitFor()
  assert.match(await page.getByRole('heading', { level: 1 }).innerText(), /I’m Isabel/)
  await expectAbout(page)
  assert.ok(chunks >= 2)
  gate.release()
  assert.deepEqual(errors, [])
})

test('a rendering exception is caught without removing all page content', async t => {
  const { page, errors } = await session(t)
  await page.route(aboutChunk, route => route.fulfill({ contentType: 'application/javascript', body: 'export default function BrokenPage(){throw new Error("Injected render failure")}' }))
  await home(page)
  await aboutLink(page).click()
  await expectRecovery(page)
  assert.equal(await page.getByRole('navigation', { name: 'Recovery navigation' }).isVisible(), true)
  assert.deepEqual(errors, [])
})

test('a second destination wins while the first page request is still pending', async t => {
  const { page, errors } = await session(t)
  const gate = heldRequest()
  t.after(gate.release)
  await page.route(aboutChunk, async route => { await gate.promise; await route.continue().catch(() => {}) })
  await home(page)
  await aboutLink(page).click()
  await page.getByRole('status').filter({ hasText: 'Opening page…' }).waitFor()
  await page.locator('.site-nav-links').getByRole('link', { name: /Portfolio/ }).click()
  await page.getByRole('heading', { level: 1, name: /The work, and the thinking/ }).waitFor()
  gate.release()
  await page.waitForTimeout(300)
  assert.equal(new URL(page.url()).pathname, '/portfolio/')
  assert.match(await page.getByRole('heading', { level: 1 }).innerText(), /The work, and the thinking/)
  assert.deepEqual(errors, [])
})

test('a failed abandoned request does not refresh the newer destination', async t => {
  const { page, errors } = await session(t)
  const gate = heldRequest()
  t.after(gate.release)
  await page.route(aboutChunk, async route => { await gate.promise; await route.abort('failed').catch(() => {}) })
  await home(page)
  let documents = 0
  page.on('request', request => { if (request.isNavigationRequest() && request.frame() === page.mainFrame()) documents++ })
  await aboutLink(page).click()
  await page.getByRole('status').filter({ hasText: 'Opening page…' }).waitFor()
  await page.locator('.site-nav-links').getByRole('link', { name: /Portfolio/ }).click()
  await page.getByRole('heading', { level: 1, name: /The work, and the thinking/ }).waitFor()
  gate.release()
  await page.waitForTimeout(500)
  assert.equal(documents, 0)
  assert.equal(new URL(page.url()).pathname, '/portfolio/')
  assert.equal(await page.evaluate(() => sessionStorage.getItem('portfolio-page-recovery:/portfolio/')), null)
  assert.deepEqual(errors, [])
})

test('portfolio category changes preserve scroll and About section links still scroll', async t => {
  const { page, errors } = await session(t)
  await page.goto(base + '/portfolio/', { waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => typeof document.querySelector('.portfolio-category-tabs a')?.onclick === 'function')
  const link = page.getByRole('navigation', { name: 'Portfolio categories' }).getByRole('link', { name: 'Product Design', exact: true })
  await link.scrollIntoViewIfNeeded()
  const before = await page.evaluate(() => window.scrollY)
  await link.click()
  await page.waitForFunction(() => document.title === 'Product Design Case Studies | Isabel Solis')
  assert.ok(Math.abs((await page.evaluate(() => window.scrollY)) - before) <= 1)
  await page.goto(base + '/about/', { waitUntil: 'domcontentloaded' })
  await expectAbout(page)
  await page.getByRole('link', { name: 'My toolkit', exact: true }).click()
  await page.waitForFunction(() => location.hash === '#toolkit' && window.scrollY > 500)
  assert.deepEqual(errors, [])
})
