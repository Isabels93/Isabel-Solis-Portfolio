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

test('the retired HTML/CSS URL opens the front-end guide and the state study handles recovery without stale updates', async t => {
  const { page, errors } = await session(t)
  await page.goto(base + '/skills/html-css/?review=1#development-work', { waitUntil: 'domcontentloaded' })
  await page.waitForURL('**/skills/front-end-development/?review=1#development-work')
  await page.waitForFunction(() => typeof document.querySelector('.site-nav-links a')?.onclick === 'function')
  const study = page.locator('[data-interface-study]')
  assert.equal(await page.locator('#codebase-design').evaluate(el => getComputedStyle(el).color), 'rgb(255, 255, 255)')
  await study.getByRole('button', { name: 'Empty', exact: true }).click()
  await study.getByRole('heading', { name: 'A place for your first vehicle.' }).waitFor()
  await study.getByRole('button', { name: 'Add a sample vehicle' }).click()
  await study.getByRole('heading', { name: 'Ready for the next trip.' }).waitFor()
  await study.getByRole('button', { name: 'Error', exact: true }).click()
  await study.getByRole('button', { name: 'Try again' }).click()
  await study.getByRole('heading', { name: 'Finding your vehicle.' }).waitFor()
  await study.getByRole('heading', { name: 'Ready for the next trip.' }).waitFor()
  await study.getByRole('button', { name: 'Error', exact: true }).click()
  await study.getByRole('button', { name: 'Try again' }).click()
  await study.getByRole('button', { name: 'Empty', exact: true }).click()
  await page.waitForTimeout(800)
  assert.equal(await study.getByRole('button', { name: 'Empty', exact: true }).getAttribute('aria-pressed'), 'true')
  assert.equal(await study.getByRole('heading', { name: 'A place for your first vehicle.' }).isVisible(), true)
  assert.deepEqual(errors, [])
})

test('framework exploration supports searching, keyboard disclosure, and filters without scroll jumps', async t => {
  const { page, errors } = await session(t)
  await page.goto(base + '/skills/front-end-development/', { waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => typeof document.querySelector('.site-nav-links a')?.onclick === 'function')
  const explorer = page.locator('[data-framework-explorer]')
  await explorer.getByRole('button', { name: 'Browse all 20 technologies' }).click()
  assert.equal(await explorer.locator('details:visible').count(), 20)
  const search = explorer.getByRole('searchbox')
  await search.fill('Nuxt')
  assert.equal(await explorer.locator('details:visible').count(), 1)
  await explorer.locator('summary:visible').focus()
  await page.keyboard.press('Enter')
  assert.equal(await explorer.locator('details:visible').getAttribute('open'), '')
  assert.match(await explorer.getByRole('link', { name: /Official documentation/ }).getAttribute('href'), /nuxt\.com/)
  await search.fill('')
  const filter = explorer.getByRole('button', { name: 'Application frameworks', exact: true })
  await filter.scrollIntoViewIfNeeded()
  const y = await page.evaluate(() => scrollY)
  await filter.click()
  assert.ok(Math.abs(await page.evaluate(() => scrollY) - y) < 2)
  assert.equal(await explorer.locator('details:visible').count(), 5)
  await search.fill('no-such-framework')
  await explorer.getByText('No matches yet. Try a framework name or choose another category.').waitFor()
  assert.deepEqual(errors, [])
})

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
  await page.getByRole('heading', { level: 1, name: 'Portfolio', exact: true }).waitFor()
  gate.release()
  await page.waitForTimeout(300)
  assert.equal(new URL(page.url()).pathname, '/portfolio/')
  assert.equal(await page.getByRole('heading', { level: 1 }).innerText(), 'Portfolio')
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
  await page.getByRole('heading', { level: 1, name: 'Portfolio', exact: true }).waitFor()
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

test('the visitor label follows the mouse, keeps colored hand pointers, and never blocks navigation', async t => {
  const { page, errors } = await session(t, { reducedMotion: 'no-preference' })
  await page.goto(base + '/portfolio/', { waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => document.documentElement.classList.contains('visitor-cursor-enabled'))
  const label = page.locator('[data-visitor-cursor]')
  assert.equal(await label.getAttribute('aria-hidden'), 'true')
  assert.equal(await label.evaluate(el => getComputedStyle(el).pointerEvents), 'none')
  await page.mouse.move(900, 220)
  await label.waitFor({ state: 'visible' })
  assert.equal(await label.innerText(), 'Visitor')
  assert.equal(await label.evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(13, 153, 255)')
  assert.match(await page.locator('body').evaluate(el => getComputedStyle(el).cursor), /visitor-arrow\.svg/)
  const product = page.getByRole('navigation', { name: 'Portfolio categories' }).getByRole('link', { name: 'Product Design', exact: true })
  await product.hover()
  assert.match(await product.evaluate(el => getComputedStyle(el).cursor), /visitor-pointer\.svg/)
  await label.waitFor({ state: 'visible' })
  await product.click()
  await page.waitForFunction(() => document.title === 'Product Design Case Studies | Isabel Solis')
  assert.equal(await page.locator('[data-visitor-cursor]').count(), 1)
  await page.mouse.move(1410, 990)
  await label.waitFor({ state: 'visible' })
  const bounds = await label.boundingBox()
  assert.ok(bounds.x >= 0 && bounds.y >= 0 && bounds.x + bounds.width <= 1440 && bounds.y + bounds.height <= 1000)
  await page.keyboard.press('Tab')
  await label.waitFor({ state: 'hidden' })
  await page.mouse.move(900, 220)
  await label.waitFor({ state: 'visible' })
  await page.evaluate(() => window.dispatchEvent(new Event('blur')))
  await label.waitFor({ state: 'hidden' })
  assert.deepEqual(errors, [])
})

test('the visitor cursor preserves canvas dragging, text entry, and image-viewer controls', async t => {
  const { page, errors } = await session(t, { reducedMotion: 'no-preference' })
  await home(page)
  const label = page.locator('[data-visitor-cursor]')
  const portrait = page.locator('[data-hero-piece="avatar"] > [data-interactive]')
  await page.locator('[data-hero-artwork]').evaluate(el => Promise.all(el.getAnimations().filter(animation => animation.effect?.getTiming().iterations !== Infinity).map(animation => animation.finished.catch(() => {}))))
  await portrait.hover()
  const before = await portrait.boundingBox()
  await page.mouse.move(before.x + before.width / 2, before.y + before.height / 2)
  assert.equal(await portrait.evaluate(el => getComputedStyle(el).cursor), 'grab')
  await page.mouse.down()
  await page.mouse.move(before.x + before.width / 2 + 40, before.y + before.height / 2 + 20, { steps: 5 })
  await page.mouse.up()
  await page.waitForFunction(before => { const r = document.querySelector('[data-hero-piece="avatar"] > [data-interactive]').getBoundingClientRect(); return Math.abs(r.x - before.x - 40) < 2 && Math.abs(r.y - before.y - 20) < 2 }, before)
  const after = await portrait.boundingBox()
  assert.ok(Math.abs(after.x - before.x - 40) < 2)
  assert.ok(Math.abs(after.y - before.y - 20) < 2)
  await label.waitFor({ state: 'visible' })
  await page.mouse.move(900, 450)
  await page.keyboard.press('/')
  const input = page.getByRole('textbox', { name: 'Say something', exact: true })
  await input.waitFor()
  await input.hover()
  assert.equal(await input.evaluate(el => getComputedStyle(el).cursor), 'text')
  await input.fill('A visitor can still type')
  await input.press('Enter')
  await page.getByText('A visitor can still type', { exact: true }).waitFor()
  await page.goto(base + '/portfolio/sf-standard/#research-and-early-thinking', { waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => typeof document.querySelector('.site-nav-links a')?.onclick === 'function')
  await page.locator('#research-and-early-thinking').scrollIntoViewIfNeeded()
  const image = page.locator('img[data-case-study-media="true"]').first()
  await image.scrollIntoViewIfNeeded()
  await image.hover()
  assert.match(await image.evaluate(el => getComputedStyle(el).cursor), /visitor-pointer\.svg/)
  await image.click()
  const close = page.getByRole('button', { name: 'Close image viewer', exact: true })
  await close.hover()
  assert.match(await close.evaluate(el => getComputedStyle(el).cursor), /visitor-pointer\.svg/)
  await label.waitFor({ state: 'visible' })
  await close.click()
  assert.equal(await page.getByRole('dialog').count(), 0)
  assert.deepEqual(errors, [])
})

test('touch, reduced motion, and forced colors keep the decorative visitor label hidden', async t => {
  const { page, errors } = await session(t, { reducedMotion: 'no-preference' })
  await home(page)
  const label = page.locator('[data-visitor-cursor]')
  await page.mouse.move(900, 220)
  await label.waitFor({ state: 'visible' })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.mouse.move(910, 230)
  await label.waitFor({ state: 'hidden' })
  await page.emulateMedia({ reducedMotion: 'no-preference', forcedColors: 'active' })
  await page.mouse.move(920, 240)
  await label.waitFor({ state: 'hidden' })
  await page.waitForFunction(() => !document.documentElement.classList.contains('visitor-cursor-enabled'))
  const mobile = await session(t, { isMobile: true, hasTouch: true, reducedMotion: 'no-preference', viewport: { width: 390, height: 844 } })
  await home(mobile.page)
  await mobile.page.touchscreen.tap(100, 200)
  assert.equal(await mobile.page.locator('[data-visitor-cursor]').isVisible(), false)
  assert.equal(await mobile.page.evaluate(() => document.documentElement.classList.contains('visitor-cursor-enabled')), false)
  await mobile.page.getByRole('button', { name: 'Open menu', exact: true }).tap()
  await mobile.page.locator('#mobile-menu').waitFor({ state: 'visible' })
  assert.deepEqual(errors, [])
  assert.deepEqual(mobile.errors, [])
})
