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
  // Keep automated browsing out of the production Analytics property.
  await context.route('https://www.googletagmanager.com/**', route => route.fulfill({ contentType: 'application/javascript', body: 'window.__googleTagLoadCount = (window.__googleTagLoadCount || 0) + 1;' }))
  await context.route(/https:\/\/(?:[^/]+\.)?(?:google-analytics\.com|analytics\.google\.com)\//, route => route.fulfill({ status: 204, body: '' }))
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  return { context, page, errors }
}


async function minimizeOllie(page) {
  await page.locator('#ollie-chat-panel').getByRole('button', { name: 'Minimize Ask Ollie chat' }).click()
  await page.locator('#ollie-chat-panel').waitFor({ state: 'detached' })
}

async function openOllie(page) {
  await page.locator('.ollie-layout--closing').waitFor({ state: 'detached' })
  // Allow the hydration-time desktop default to settle before using the launcher.
  await page.waitForFunction(() => typeof document.querySelector('.site-nav-links a')?.onclick === 'function')
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  if (!await page.locator('#ollie-chat-panel').count()) await page.getByRole('button', { name: 'Open Ask Ollie chat' }).click()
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

test('large titles share the homepage scale across routes while Ollie titles retain their smaller sizes',async t=>{
  for(const width of [390,1440]){
    const {page}=await session(t,{viewport:{width,height:1000}})
    await page.goto(base+'/',{waitUntil:'networkidle'})
    const expected=await page.locator('.home-hero-title').evaluate(el=>getComputedStyle(el).fontSize)
    const rootSize=await page.evaluate(()=>parseFloat(getComputedStyle(document.documentElement).fontSize))
    for(const path of ['/','/about/','/contact/','/recruiters/','/journal/','/portfolio/webmd-search/','/portfolio/ask-ollie/','/portfolio/design-systems-in-practice/','/about/design-systems/','/skills/front-end-development/','/skills/','/guide/','/areas/dallas/','/areas/remote/texas/']){
      await page.goto(base+path,{waitUntil:'networkidle'})
      const sizes=await page.locator('.site-display-title').evaluateAll(elements=>elements.map(el=>({title:el.textContent.trim(),size:getComputedStyle(el).fontSize})))
      assert.ok(sizes.length>0,path)
      for(const item of sizes)assert.equal(item.size,expected,`${width} ${path}: ${item.title}`)
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${width} ${path}`)
      const ollie=page.locator('[data-ollie-discovery] h2,[data-ollie-quick-facts] h2')
      for(const heading of await ollie.all())assert.equal(await heading.evaluate(el=>parseFloat(getComputedStyle(el).fontSize)),rootSize*1.5)
    }
    await page.goto(base+'/portfolio/',{waitUntil:'networkidle'})
    assert.equal(await page.locator('[data-ollie-category] h2').evaluate(el=>parseFloat(getComputedStyle(el).fontSize)),rootSize*1.75)
    assert.equal(await page.locator('[data-ollie-category] .site-display-title').count(),0)
  }
})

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

test('cold loads preserve the prerendered page while its initial module is delayed', async t => {
  for (const [path, chunk] of [['/', /\/assets\/Home-[^/]+\.js$/], ['/about/', aboutChunk], ['/portfolio/artificial-intelligence/', /\/assets\/Portfolio-[^/]+\.js$/]]) {
    const { page, errors } = await session(t)
    const gate = heldRequest()
    t.after(gate.release)
    await page.addInitScript(() => {
      window.__initialLoadingFallback = false
      new MutationObserver(() => {
        if (document.getElementById('root')?.textContent.includes('Opening this page…')) window.__initialLoadingFallback = true
      }).observe(document, { childList: true, subtree: true })
    })
    await page.route(chunk, async route => { await gate.promise; await route.continue().catch(() => {}) })
    await page.goto(base + path, { waitUntil: 'domcontentloaded' })
    await page.evaluate(() => { window.__originalHeading = document.querySelector('h1') })
    await page.waitForTimeout(800)
    assert.equal(await page.locator('h1').isVisible(), true, path)
    assert.equal(await page.evaluate(() => window.__initialLoadingFallback), false, path)
    gate.release()
    await page.waitForFunction(() => typeof document.querySelector('.site-nav-links a')?.onclick === 'function')
    assert.equal(await page.evaluate(() => document.querySelector('h1') === window.__originalHeading), true, `${path}: hydrate the existing heading`)
    assert.equal(await page.evaluate(() => window.__initialLoadingFallback), false, path)
    assert.deepEqual(errors, [])
  }
})

test('an initial module failure still provides recovery when automatic refresh is unavailable', async t => {
  const { page, errors } = await session(t)
  await page.addInitScript(() => {
    Object.defineProperty(window, 'sessionStorage', { get() { throw new Error('Storage blocked') } })
  })
  await page.route(aboutChunk, route => route.abort('failed'))
  await page.goto(base + '/about/', { waitUntil: 'domcontentloaded' })
  await expectRecovery(page)
  assert.equal(await page.getByRole('navigation', { name: 'Recovery navigation' }).isVisible(), true)
  assert.deepEqual(errors, [])
})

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
  const link = page.getByRole('navigation', { name: 'Portfolio categories' }).getByRole('link', { name: 'Design Systems', exact: true })
  await link.scrollIntoViewIfNeeded()
  const before = await page.evaluate(() => window.scrollY)
  await link.click()
  await page.waitForFunction(() => document.title === 'Design Systems Case Studies & AI-SDLC | Isabel Solis')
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
  assert.equal(await label.innerText(), 'Me')
  assert.equal(await label.evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(13, 153, 255)')
  assert.match(await page.locator('body').evaluate(el => getComputedStyle(el).cursor), /visitor-arrow\.svg/)
  const product = page.getByRole('navigation', { name: 'Portfolio categories' }).getByRole('link', { name: 'Design Systems', exact: true })
  await product.hover()
  assert.match(await product.evaluate(el => getComputedStyle(el).cursor), /visitor-pointer\.svg/)
  await label.waitFor({ state: 'visible' })
  await product.click()
  await page.waitForFunction(() => document.title === 'Design Systems Case Studies & AI-SDLC | Isabel Solis')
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

test('the homepage flow stays wordless while supporting connections and shared board undo', async t => {
  const { page, errors } = await session(t)
  await home(page)
  const flow = page.locator('[data-hero-flow]')
  const steps = flow.locator('[data-flow-step]')
  const undo = page.getByRole('button', { name: 'Undo (⌘Z)', exact: true })
  assert.equal(await page.locator('[data-hero-piece]').count(), 9)
  assert.equal(await flow.locator('[data-piece-kind="sticker"]').count(), 6)
  assert.equal(await flow.locator('[data-piece-kind="sticker"]').evaluateAll(logos => {
    const limit = parseFloat(getComputedStyle(document.documentElement).fontSize) * 2.25
    return logos.every(logo => logo.getBoundingClientRect().width <= limit + 1)
  }), true)
  assert.equal(await steps.count(), 3)
  assert.equal(await flow.evaluate(root => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    let node
    while ((node = walker.nextNode())) if (node.textContent.trim() && !node.parentElement.closest('.sr-only')) return false
    return true
  }), true)
  await flow.locator('[data-hero-piece="figma"] > [data-interactive]').click()
  await flow.locator('[data-hero-piece="claude"] > [data-interactive]').click()
  assert.equal(await flow.locator('[data-flow-connection="figma-claude"]').count(), 0)
  await undo.click()
  assert.equal(await flow.locator('[data-flow-connection="figma-claude"]').count(), 1)
  assert.equal(await flow.getByRole('group', { name: 'Diagram controls', exact: true }).count(), 0)
  await flow.locator('[data-flow-step="discover"]').click()
  await flow.locator('[data-flow-step="question"]').click()
  assert.equal(await flow.locator('[data-flow-connection="discover-question"]').count(), 1)
  await flow.locator('[data-flow-step="question"]').click()
  assert.equal(await flow.locator('[data-flow-connection="discover-question"]').count(), 0)
  await undo.click()
  assert.equal(await flow.locator('[data-flow-connection="discover-question"]').count(), 1)
  await flow.locator('[data-flow-step="question"]').focus()
  await page.keyboard.press('Delete')
  assert.equal(await steps.count(), 3)
  await page.getByRole('button', { name: 'Reset board', exact: true }).click()
  assert.equal(await steps.count(), 3)
  assert.equal(await flow.locator('[data-flow-connection]').count(), 11)
  assert.equal(await undo.isDisabled(), true)
  assert.deepEqual(errors, [])
})

test('flow wires follow pointer and keyboard moves on desktop and phones without overflow', async t => {
  for (const width of [390, 1440]) {
    const { page, errors } = await session(t, { viewport: { width, height: 1100 } })
    await home(page)
    await page.waitForFunction(() => {
      const canvas = document.querySelector('.hero-flow-canvas')
      return canvas?.dataset.flowLayout === (canvas.getBoundingClientRect().width < 600 ? 'narrow' : 'wide')
    })
    assert.equal(await page.locator('.hero-flow-canvas').evaluate(canvas => {
      const bounds = canvas.getBoundingClientRect(), narrow = canvas.dataset.flowLayout === 'narrow'
      if (!narrow) {
        const saved = [
          ['[data-flow-step="discover"]', .349, .480], ['[data-flow-step="visit"]', .708, .487], ['[data-flow-step="question"]', .531, .475],
          ['[data-hero-piece="avatar"]', .134, .480], ['[data-hero-piece="figma"]', .528, .25], ['[data-hero-piece="claude"]', .610, .253],
          ['[data-hero-piece="react"]', .703, .252], ['[data-hero-piece="chatgpt"]', .528, .701], ['[data-hero-piece="github"]', .609, .704],
          ['[data-hero-piece="angular"]', .707, .691], ['[data-hero-piece="ux-schedule"]', .888, .242], ['[data-hero-piece="ux-motion"]', .888, .716],
        ]
        return saved.every(([selector, x, y]) => { const box = canvas.querySelector(selector).getBoundingClientRect(); return Math.abs((box.x + box.width / 2 - bounds.x) / bounds.width - x) < .002 && Math.abs((box.y + box.height / 2 - bounds.y) / bounds.height - y) < .002 })
      }

      const saved = [
        ['[data-flow-step="discover"]', .295, .251], ['[data-flow-step="visit"]', .725, .242], ['[data-flow-step="question"]', .483, .361],
        ['[data-hero-piece="avatar"]', .522, .077], ['[data-hero-piece="figma"]', .251, .359], ['[data-hero-piece="claude"]', .337, .451],
        ['[data-hero-piece="react"]', .451, .583], ['[data-hero-piece="chatgpt"]', .742, .342], ['[data-hero-piece="github"]', .665, .412],
        ['[data-hero-piece="angular"]', .536, .497], ['[data-hero-piece="ux-schedule"]', .206, .550], ['[data-hero-piece="ux-motion"]', .729, .561],
      ]
      return saved.every(([selector, x, y]) => { const box = canvas.querySelector(selector).getBoundingClientRect(); return Math.abs((box.x + box.width / 2 - bounds.x) / bounds.width - x) < .002 && Math.abs((box.y + box.height / 2 - bounds.y) / bounds.height - y) < .002 })
    }), true, `${width}px initial branches match the saved arrangement`)
    {
      await page.waitForFunction(() => {
        const root = document.querySelector('[data-hero-flow]')
        const bottom = Math.max(...[...root.querySelectorAll('[data-flow-step], [data-hero-piece] > [data-interactive]')].map(node => node.getBoundingClientRect().bottom))
        return document.querySelector('.home-hero-title').getBoundingClientRect().top - bottom <= 5 * parseFloat(getComputedStyle(document.documentElement).fontSize)
      })
    }
    const step = page.locator('[data-flow-step="discover"]')
    await step.scrollIntoViewIfNeeded()
    const wire = page.locator('[data-flow-connection="discover-figma"] path').first()
    const original = await wire.getAttribute('d')
    const before = await step.boundingBox()
    await page.mouse.move(before.x + before.width / 2, before.y + before.height / 2)
    await page.mouse.down()
    await page.mouse.move(before.x + before.width / 2 + 18, before.y + before.height / 2 + 15, { steps: 5 })
    await page.mouse.up()
    assert.notEqual(await wire.getAttribute('d'), original)
    await step.focus()
    const moved = await wire.getAttribute('d')
    await page.keyboard.press('ArrowDown')
    assert.notEqual(await wire.getAttribute('d'), moved)
    const bounds = await page.locator('[data-hero-flow]').evaluate(root => {
      const canvas = root.querySelector('.hero-flow-canvas').getBoundingClientRect()
      return [...root.querySelectorAll('[data-flow-step]')].every(node => { const box = node.getBoundingClientRect(); return box.left >= canvas.left - 1 && box.right <= canvas.right + 1 })
    })
    assert.equal(bounds, true)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false)
    assert.deepEqual(errors, [])
  }
})

test('Isabel, tool logos and prototype outcomes stay connected when the artwork is dragged', async t => {
  for (const width of [390, 1440]) {
    const { page, errors } = await session(t, { viewport: { width, height: 1100 } })
    await home(page)
    // The desktop dock changes the canvas width during hydration. Aim the
    // pointer only after its layout and fonts have settled.
    if (width >= 1024) await openOllie(page)
    await page.evaluate(async () => {
      await document.fonts.ready
      await new Promise(resolve => {
        let previous = '', stable = 0
        const measure = () => {
          const boxes = [...document.querySelectorAll('[data-hero-piece]')].map(piece => {
            const box = piece.getBoundingClientRect()
            return [box.x, box.y, box.width, box.height].map(value => Math.round(value * 10))
          })
          const next = JSON.stringify(boxes)
          stable = next === previous ? stable + 1 : 0
          previous = next
          if (stable >= 4) resolve()
          else requestAnimationFrame(measure)
        }
        measure()
      })
    })
    for (const id of ['avatar', 'ux-schedule', 'ux-motion', 'figma', 'claude', 'chatgpt', 'github', 'react', 'angular']) {
      const wire = page.locator(id === 'avatar' ? '[data-flow-connection="avatar-discover"] path' : `[data-flow-connection$="-${id}"] path`).first()
      await page.waitForFunction(selector => document.querySelector(selector)?.getAttribute('d')?.length > 0, id === 'avatar' ? '[data-flow-connection="avatar-discover"] path' : `[data-flow-connection$="-${id}"] path`)
      const original = await wire.getAttribute('d')
      const piece = page.locator(`[data-hero-piece="${id}"] > [data-interactive]`)
      await piece.scrollIntoViewIfNeeded()
      const box = await piece.boundingBox()
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
      await page.mouse.down()
      await page.mouse.move(box.x + box.width / 2 + 18, box.y + box.height / 2 + 12, { steps: 5 })
      await page.mouse.up()
      assert.ok(Math.abs(await piece.evaluate(element => parseFloat(element.style.left)) - 18) <= 1, `${width}px: ${id} moved` )
      await page.waitForFunction(({ id, original }) => document.querySelector(id === 'avatar' ? '[data-flow-connection="avatar-discover"] path' : `[data-flow-connection$="-${id}"] path`)?.getAttribute('d') !== original, { id, original })
    }
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false)
    assert.deepEqual(errors, [])
  }
})

test('flow signals respect reduced motion and pause outside the viewport', async t => {
  const { page, errors } = await session(t, { reducedMotion: 'no-preference' })
  await home(page)
  const flow = page.locator('[data-hero-flow]')
  await page.waitForFunction(() => document.querySelector('[data-hero-flow]')?.dataset.animate === 'true')
  assert.equal(await flow.locator('.hero-flow-signal').first().evaluate(el => getComputedStyle(el).animationPlayState), 'running')
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
  await page.waitForFunction(() => document.querySelector('[data-hero-flow]')?.dataset.animate === 'false')
  assert.equal(await flow.locator('.hero-flow-signal').first().evaluate(el => getComputedStyle(el).animationPlayState), 'paused')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  assert.equal(await flow.locator('.hero-flow-signal').first().evaluate(el => getComputedStyle(el).animationName), 'none')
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

test('portfolio cards open their case studies while development controls stay independent', async t => {
  const { page, errors } = await session(t, { reducedMotion: 'no-preference' })
  await page.goto(base + '/portfolio/engineering/', { waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => typeof document.querySelector('.site-nav-links a')?.onclick === 'function')
  const card = page.locator('[data-portfolio-project="my-garage"]')
  await card.locator('summary').click()
  assert.equal(await card.locator('details').evaluate(el => el.open), true)
  assert.ok(page.url().endsWith('/portfolio/engineering/'))
  assert.equal(await card.getByRole('link', { name: /Open live project/ }).getAttribute('href'), 'https://my-garage-good-sam.vercel.app')
  const heading = await card.locator('.portfolio-project-heading').boundingBox()
  await page.mouse.click(heading.x + heading.width / 2, heading.y + heading.height / 2)
  await page.waitForURL('**/portfolio/my-garage/')
  await page.locator('#designing-the-vehicle-flow').waitFor()
  assert.equal(await page.locator('.development-case-focus article').count(), 2)
  await page.waitForFunction(() => { const video = document.querySelector('.case-hero-media video'); return video?.videoWidth === 854 && video.videoHeight === 480 && !video.paused })
  const image = page.locator('.development-case-figures img').first()
  await image.scrollIntoViewIfNeeded()
  await image.evaluate(el => el.decode())
  await image.click()
  await page.getByRole('dialog', { name: /Image viewer/ }).waitFor()
  assert.ok((await page.getByRole('dialog').locator('img').getAttribute('src')).endsWith('garage-add-1280.webp'))
  await page.keyboard.press('Escape')
  await page.goBack()
  await page.waitForURL('**/portfolio/engineering/')
  await page.getByRole('link', { name: 'View Case Study: Isabel Solis Portfolio', exact: true }).click()
  await page.waitForURL('**/portfolio/portfolio-platform/')
  await page.locator('#reviewing-navigation').waitFor()
  assert.deepEqual(errors, [])
})

test('portfolio layouts and new case studies fit mobile through wide desktop without overflow', async t => {
  const { page, errors } = await session(t)
  for (const width of [320, 390, 768, 1024, 1440, 1920, 2560, 5120]) {
    await page.setViewportSize({ width, height: 1000 })
    for (const path of ['/portfolio/', '/portfolio/engineering/', '/portfolio/my-garage/', '/portfolio/portfolio-platform/']) {
      await page.goto(base + path, { waitUntil: 'networkidle' })
      const measure = await page.evaluate(() => ({ width: innerWidth, document: document.documentElement.scrollWidth, contentWidth: document.getElementById('ollie-page-content').getBoundingClientRect().width, columns: document.querySelector('.portfolio-project-grid') ? getComputedStyle(document.querySelector('.portfolio-project-grid')).gridTemplateColumns.split(' ').length : null }))
      assert.ok(measure.document <= measure.width + 1, `${path} at ${width}: ${JSON.stringify(measure)}`)
      if (measure.columns) assert.equal(measure.columns, measure.contentWidth < 768 ? 1 : 2, `${path} at ${width}`)
    }
  }
  assert.deepEqual(errors, [])
})

test('Ask Ollie opens without navigation, resizes within limits, and keeps the conversation across pages', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t)
  await home(page)
  await page.evaluate(() => window.scrollTo(0, 40))
  const scroll = await page.evaluate(() => scrollY)
  assert.equal(await page.locator('.site-nav-links > a').count(), 4)
  assert.equal(await page.getByRole('navigation', { name: 'Primary', exact: true }).getByRole('link', { name: /Ask Ollie/ }).count(), 0)
  await openOllie(page)
  const panel = page.locator('#ollie-chat-panel')
  await panel.getByRole('heading', { name: 'Ask Ollie', exact: true }).waitFor()
  assert.equal(new URL(page.url()).pathname, '/')
  assert.equal(await page.evaluate(() => scrollY), scroll)
  const handle = panel.getByRole('separator', { name: 'Resize Ask Ollie panel' })
  await handle.focus()
  await page.keyboard.press('End')
  assert.ok(Math.abs((await panel.boundingBox()).width - 748) <= 2)
  await page.keyboard.press('Home')
  assert.equal((await panel.boundingBox()).width, 340)
  const grip = await handle.boundingBox()
  await page.mouse.move(grip.x + grip.width / 2, 300)
  await page.mouse.down()
  await page.mouse.move(10, 300)
  await page.mouse.up()
  assert.ok((await panel.boundingBox()).width <= 749)
  await panel.getByRole('textbox', { name: 'Message Ollie' }).fill('How does Isabel work with engineers?')
  await panel.getByRole('button', { name: 'Send message' }).click()
  await panel.getByRole('link', { name: 'Front-end development', exact: true }).waitFor()
  assert.match(await panel.innerText(), /actual product codebase/)
  await panel.getByRole('link', { name: 'Front-end development', exact: true }).click()
  await page.waitForURL('**/skills/front-end-development/')
  assert.equal(await panel.isVisible(), true)
  assert.match(await panel.innerText(), /actual product codebase/)
  await minimizeOllie(page)
  await openOllie(page)
  assert.match(await panel.innerText(), /How does Isabel work with engineers/)
  await panel.getByRole('button', { name: 'New chat' }).click()
  assert.equal(await panel.locator('.ollie-message').count(), 1)
  await page.keyboard.press('Escape')
  await panel.waitFor({ state: 'detached' })
  assert.equal(await panel.count(), 0)
  assert.deepEqual(errors, [])
})

test('Ask Ollie uses the current project and returns source excerpts without sending visitor questions externally', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t)
  const external = []
  page.on('request', request => { if (request.method() === 'POST' && !request.url().startsWith(base)) external.push(request.url()) })
  await page.goto(base + '/portfolio/my-garage/', { waitUntil: 'networkidle' })
  await openOllie(page)
  const panel = page.locator('#ollie-chat-panel')
  await panel.getByRole('button', { name: 'What was the challenge?', exact: true }).click()
  await panel.getByRole('link', { name: 'Read My Garage', exact: true }).waitFor()
  assert.match(await panel.innerText(), /A vehicle record and a protection product/)
  await panel.getByRole('textbox', { name: 'Message Ollie' }).fill('How does this apply to other industries?')
  await panel.getByRole('button', { name: 'Send message' }).click()
  await page.waitForFunction(() => document.querySelectorAll('.ollie-message--assistant').length === 3)
  assert.equal(await panel.locator('a[href="/portfolio/my-garage/#across-domains"]').count(), 1)
  assert.deepEqual(external, [])
  assert.deepEqual(errors, [])
})

test('Ask Ollie fits narrow screens, traps focus, and returns to the page with its draft intact', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  await home(page)
  await page.getByRole('button', { name: 'Open menu', exact: true }).click()
  assert.equal(await page.locator('#mobile-menu').getByRole('link', { name: /Ask Ollie/ }).count(), 0)
  await page.getByRole('button', { name: 'Close menu', exact: true }).click()
  await openOllie(page)
  const panel = page.getByRole('dialog', { name: 'Ask Ollie', exact: true })
  await panel.waitFor()
  assert.equal(new URL(page.url()).pathname, '/')
  assert.equal(await page.locator('#ollie-page-content').evaluate(el => el.inert), true)
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390)
  await panel.getByRole('textbox', { name: 'Message Ollie' }).fill('A question I’m still writing')
  await panel.getByRole('button', { name: 'New chat', exact: true }).focus()
  await page.keyboard.press('Shift+Tab')
  assert.equal(await panel.getByRole('button', { name: 'Send message' }).evaluate(el => el === document.activeElement), true)
  await minimizeOllie(page)
  assert.equal(await page.locator('#ollie-page-content').evaluate(el => el.inert), false)
  assert.notEqual(await page.evaluate(() => document.body.style.overflow), 'hidden')
  await openOllie(page)
  assert.equal(await panel.getByRole('textbox', { name: 'Message Ollie' }).inputValue(), 'A question I’m still writing')
  for (const width of [320, 768, 1024, 1920, 5120]) {
    await page.setViewportSize({ width, height: 800 })
    const box = await page.locator('#ollie-chat-panel').boundingBox()
    assert.ok(box.width <= width && box.width >= Math.min(320, width))
    assert.ok(box.x >= 0)
    assert.ok(await page.locator('#ollie-chat-panel').getByRole('button', { name: 'Send message' }).isVisible())
  }
  assert.deepEqual(errors, [])
})

test('a failed chat download leaves the page usable and direct Ask Ollie links open the shared panel', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t)
  await page.route(/\/assets\/OllieChatPanel-[^/]+\.js$/, route => route.abort('failed'))
  await home(page)
  await openOllie(page)
  await page.getByText('Chat couldn’t load. You can keep browsing and try again.').waitFor()
  await page.getByRole('button', { name: 'Close chat', exact: true }).click()
  await aboutLink(page).click()
  await expectAbout(page)
  assert.deepEqual(errors, [])
  const second = await session(t)
  await second.page.goto(base + '/ai/', { waitUntil: 'networkidle' })
  await second.page.locator('#ollie-chat-panel').getByRole('heading', { name: 'Ask Ollie', exact: true }).waitFor()
  assert.equal(await second.page.getByRole('heading', { level: 1 }).count(), 1)
  await minimizeOllie(second.page)
  assert.equal(await second.page.locator('#ollie-chat-panel').count(), 0)
  assert.deepEqual(second.errors, [])
})

test('Ask Ollie uses a full-screen touch layout in portrait, landscape, and small tablets', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  await home(page)
  await openOllie(page)
  await page.getByRole('dialog', { name: 'Ask Ollie', exact: true }).waitFor()
  for (const [width, height] of [[320,568],[390,844],[430,932],[844,390],[932,430],[768,1024],[1023,768],[390,340],[844,320]]) {
    await page.setViewportSize({ width, height })
    await page.waitForFunction(() => {
      const panel = document.getElementById('ollie-chat-panel')
      return panel?.getAttribute('role') === 'dialog' && Math.abs(panel.getBoundingClientRect().width - innerWidth) < 1 && Math.abs(panel.getBoundingClientRect().height - visualViewport.height) < 1 && panel.classList.contains('ollie-panel--short') === (visualViewport.height < 480)
    })
    const layout = await page.evaluate(() => {
      const panel = document.getElementById('ollie-chat-panel')
      const composer = panel.querySelector('.ollie-composer').getBoundingClientRect()
      const send = panel.querySelector('.ollie-send').getBoundingClientRect()
      const close = panel.querySelector('.ollie-icon-button').getBoundingClientRect()
      const log = panel.querySelector('.ollie-chat-log').getBoundingClientRect()
      return { left: panel.getBoundingClientRect().left, composerBottom: composer.bottom, viewportBottom: visualViewport.height + visualViewport.offsetTop, send: [send.width, send.height], close: [close.width, close.height], logHeight: log.height, overflow: panel.scrollWidth > panel.clientWidth }
    })
    assert.equal(layout.left, 0, `${width} × ${height}`)
    assert.ok(layout.composerBottom <= layout.viewportBottom, `${width} × ${height}: composer stays visible`)
    assert.ok(layout.logHeight >= 60, `${width} × ${height}: conversation remains usable`)
    assert.deepEqual(layout.send, [44,44])
    assert.deepEqual(layout.close, [44,44])
    assert.equal(layout.overflow, false)
    assert.equal(await page.locator('.ollie-resize-handle').count(), 0)
  }
  await page.getByRole('textbox', { name: 'Message Ollie' }).fill('Is Isabel available for remote work?')
  await page.getByRole('button', { name: 'Send message' }).click()
  await page.locator('#ollie-chat-panel').getByRole('link', { name: 'Contact Isabel', exact: true }).waitFor()
  await page.locator('#ollie-chat-panel').getByRole('link', { name: 'Contact Isabel', exact: true }).click()
  await page.waitForURL('**/contact/')
  await page.locator('#ollie-chat-panel').waitFor({ state: 'detached' })
  assert.equal(await page.locator('#ollie-chat-panel').count(), 0)
  assert.equal(await page.locator('#ollie-page-content').evaluate(el => el.inert), false)
  assert.equal(await page.evaluate(() => window.scrollY), 0)
  assert.deepEqual(errors, [])
})

test('mobile chat keeps room for messages and locks the page when only the keyboard viewport shrinks', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  // Unlike resizing the whole browser, an iOS keyboard can shrink and pan only
  // the visual viewport while layout dimensions stay unchanged.
  await page.addInitScript(() => {
    let visible = null
    Object.defineProperty(visualViewport, 'height', { configurable: true, get: () => visible?.height ?? innerHeight })
    Object.defineProperty(visualViewport, 'offsetTop', { configurable: true, get: () => visible?.top ?? 0 })
    window.__ollieVisibleViewport = (height, top = 0) => {
      visible = { height, top }
      visualViewport.dispatchEvent(new Event('resize'))
      visualViewport.dispatchEvent(new Event('scroll'))
    }
  })
  await home(page)
  await page.evaluate(() => scrollTo({ top: 900, behavior: 'instant' }))
  const before = await page.evaluate(() => ({ scroll: scrollY, bodyPosition: document.body.style.position, htmlOverflow: document.documentElement.style.overflow }))
  assert.ok(before.scroll > 0)
  await openOllie(page)
  const panel = page.getByRole('dialog', { name: 'Ask Ollie', exact: true })
  const input = panel.getByRole('textbox', { name: 'Message Ollie' })
  await input.fill('Tell me about My Garage')
  await page.evaluate(() => window.__ollieVisibleViewport(350, 48))
  await page.waitForFunction(() => document.getElementById('ollie-chat-panel')?.getBoundingClientRect().top === 48)
  const layout = await panel.evaluate(el => {
    const box = el.getBoundingClientRect(), header = el.querySelector('header').getBoundingClientRect()
    const log = el.querySelector('.ollie-chat-log').getBoundingClientRect(), composer = el.querySelector('.ollie-composer').getBoundingClientRect()
    return { top: box.top, height: box.height, header: header.height, log: log.height, composerBottom: composer.bottom, fieldHeight: el.querySelector('textarea').getBoundingClientRect().height }
  })
  assert.equal(await page.evaluate(() => innerHeight), 844)
  assert.equal(layout.height, 350)
  assert.ok(layout.header <= 60)
  assert.ok(layout.log >= 350 * .55, 'Messages retain most of the visible keyboard viewport')
  assert.ok(layout.composerBottom <= 398)
  assert.equal(layout.fieldHeight, 44)
  assert.equal(await panel.locator('.ollie-context').count(), 0)
  assert.equal(await panel.getByRole('button', { name: 'New chat', exact: true }).isVisible(), true)
  assert.equal(await panel.locator('.ollie-suggestions').isVisible(), false)
  assert.equal(await panel.locator('.ollie-footnote').isVisible(), false)
  assert.equal(await page.evaluate(() => document.body.style.position), 'fixed')
  assert.equal(await page.evaluate(() => document.body.style.top), `${-before.scroll}px`)
  assert.equal(await page.locator('.ollie-mobile-backdrop').evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(33, 24, 47)')
  await page.evaluate(() => scrollTo({ top: 600, behavior: 'instant' }))
  assert.equal(await page.evaluate(() => scrollY), 0, 'The document cannot scroll behind the dialog')
  await panel.getByRole('button', { name: 'Send message', exact: true }).click()
  await panel.getByRole('link', { name: 'Read My Garage', exact: true }).waitFor()
  const log = panel.getByRole('log', { name: 'Conversation with Ollie', exact: true })
  assert.equal(await log.evaluate(el => el.scrollHeight > el.clientHeight), true)
  await log.evaluate(el => { el.scrollTop = 0 })
  const rect = await log.boundingBox()
  await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2)
  await page.mouse.wheel(0, 180)
  await page.waitForFunction(() => document.querySelector('.ollie-chat-log').scrollTop > 0)
  assert.equal(await page.evaluate(() => scrollY), 0)
  await input.fill('First line\nSecond line\nThird line\nFourth line\nFifth line')
  const grown = await input.evaluate(el => el.getBoundingClientRect().height)
  assert.ok(grown > 44 && grown <= 350 * .25, 'A multiline draft grows within its visible-height cap')
  await page.evaluate(() => window.__ollieVisibleViewport(844))
  await minimizeOllie(page)
  assert.equal(await page.evaluate(() => scrollY), before.scroll)
  assert.equal(await page.evaluate(() => document.body.style.position), before.bodyPosition)
  assert.equal(await page.evaluate(() => document.documentElement.style.overflow), before.htmlOverflow)
  assert.equal(await page.locator('.ollie-mobile-backdrop').count(), 0)
  assert.equal(await page.locator('#ollie-page-content').evaluate(el => el.inert), false)
  await openOllie(page)
  assert.equal(await input.inputValue(), 'First line\nSecond line\nThird line\nFourth line\nFifth line')
  await input.fill('How does this apply to other industries?')
  await panel.getByRole('button', { name: 'Send message', exact: true }).click()
  await panel.locator('a[href="/portfolio/my-garage/#across-domains"]').click()
  await page.waitForURL('**/portfolio/my-garage/#across-domains')
  await panel.waitFor({ state: 'detached' })
  await page.waitForFunction(() => scrollY > 500 && document.getElementById('across-domains')?.getBoundingClientRect().top < 150)
  assert.deepEqual(errors, [])
})

test('desktop chat reserves space and pages reflow as its inner edge moves', { timeout: 60_000 }, async t => {
  const { page, errors } = await session(t)
  for (const viewport of [1280, 1440, 1920, 2560]) {
    await page.setViewportSize({ width: viewport, height: 1000 })
    for (const path of ['/', '/portfolio/', '/about/', '/recruiters/', '/skills/front-end-development/', '/journal/', '/portfolio/my-garage/']) {
      await page.goto(base + path, { waitUntil: 'networkidle' })
      await openOllie(page)
      const panel = page.locator('#ollie-chat-panel')
      const handle = panel.getByRole('separator', { name: 'Resize Ask Ollie panel' })
      await handle.waitFor()
      for (const limit of ['Home', 'End']) {
        await handle.focus()
        await page.keyboard.press(limit)
        const layout = await page.evaluate(() => {
          const content = document.getElementById('ollie-page-content').getBoundingClientRect()
          const panel = document.getElementById('ollie-chat-panel').getBoundingClientRect()
          const grid = document.querySelector('.portfolio-project-grid')
          const hero = document.querySelector('.case-hero-layout, .fe-hero-grid')
          const nav = document.querySelector('.site-nav')
          const links = nav.querySelector('.site-nav-links')
          return { content: { left: content.left, right: content.right, width: content.width }, panelLeft: panel.left, overflow: document.documentElement.scrollWidth > innerWidth,
            columns: grid ? getComputedStyle(grid).gridTemplateColumns.split(' ').length : null,
            heroColumns: hero ? getComputedStyle(hero).gridTemplateColumns.split(' ').length : null,
            navFits: getComputedStyle(links).display === 'none' || links.getBoundingClientRect().right <= content.right,
            navToggle: getComputedStyle(nav.querySelector('.site-nav-toggle')).display !== 'none' }
        })
        assert.ok(Math.abs(layout.content.right - layout.panelLeft) <= 1, `${viewport} ${path} ${limit}: no overlap`)
        assert.equal(layout.content.left, 0)
        assert.equal(layout.overflow, false, `${viewport} ${path} ${limit}: no horizontal overflow`)
        assert.equal(layout.navFits, true, `${viewport} ${path}: menu fits`)
        if (layout.columns) assert.equal(layout.columns, layout.content.width < 768 ? 1 : 2)
        if (layout.heroColumns) assert.equal(layout.heroColumns, layout.content.width < 1024 ? 1 : 2)
        if (layout.content.width < 768) assert.equal(layout.navToggle, true)
      }
      await minimizeOllie(page)
      const restored = await page.locator('#ollie-page-content').boundingBox()
      assert.ok(Math.abs(restored.width - await page.evaluate(() => document.body.getBoundingClientRect().width)) < 1)
    }
  }
  assert.deepEqual(errors, [])
})

test('desktop Ask Ollie starts open without stealing focus and stays minimized between pages', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t)
  await home(page)
  const panel = page.locator('#ollie-chat-panel')
  await panel.getByRole('heading', { name: 'Ask Ollie', exact: true }).waitFor()
  assert.equal(await panel.getByRole('textbox', { name: 'Message Ollie' }).evaluate(el => el === document.activeElement), false)
  assert.equal(await page.getByRole('button', { name: 'Open Ask Ollie chat' }).count(), 0)
  const edges = await page.evaluate(() => ({ content: document.getElementById('ollie-page-content').getBoundingClientRect().right, chat: document.getElementById('ollie-chat-panel').getBoundingClientRect().left }))
  assert.ok(Math.abs(edges.content - edges.chat) < 1)
  await minimizeOllie(page)
  await aboutLink(page).click()
  await expectAbout(page)
  assert.equal(await panel.count(), 0)
  await page.getByRole('button', { name: 'Open Ask Ollie chat' }).click()
  await panel.getByRole('textbox', { name: 'Message Ollie' }).waitFor()
  assert.deepEqual(errors, [])
})

test('phones and small touch tablets show the page first with Ask Ollie ready to open', { timeout: 30_000 }, async t => {
  for (const [width, height] of [[390,844],[844,390],[768,1024]]) {
    const { page, errors } = await session(t, { viewport: { width, height }, isMobile: true, hasTouch: true })
    await home(page)
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    assert.equal(await page.locator('#ollie-chat-panel').count(), 0)
    assert.equal(await page.locator('#ollie-page-content').evaluate(el => el.inert), false)
    await page.getByRole('button', { name: 'Open Ask Ollie chat' }).click()
    await page.getByRole('dialog', { name: 'Ask Ollie', exact: true }).waitFor()
    assert.deepEqual(errors, [])
  }
})

test('Ask Ollie welcomes visitors in sequence while keeping controls ready and respecting reduced motion', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t, { reducedMotion: 'no-preference' })
  await home(page)
  const panel = page.locator('#ollie-chat-panel.ollie-panel--ready')
  await panel.waitFor()
  const sequence = await panel.evaluate(el => ({
    shell: getComputedStyle(el).animationName,
    welcome: getComputedStyle(el.querySelector('.ollie-message--welcome')).animationDelay,
    suggestions: [...el.querySelectorAll('.ollie-suggestions button')].map(button => parseFloat(getComputedStyle(button).animationDelay)),
    inputDisabled: el.querySelector('textarea').disabled,
  }))
  assert.equal(sequence.shell, 'ollie-panel-arrive')
  assert.equal(parseFloat(sequence.welcome), .22)
  assert.deepEqual(sequence.suggestions, [.36,.43,.5])
  assert.equal(sequence.inputDisabled, false)
  const input = panel.getByRole('textbox', { name: 'Message Ollie' })
  await input.fill('Is Isabel available for remote work?')
  assert.equal(await panel.locator('.ollie-composer-area').evaluate(el => getComputedStyle(el).animationName), 'none')
  await panel.getByRole('button', { name: 'Send message' }).click()
  await panel.getByRole('link', { name: 'Contact Isabel', exact: true }).waitFor()
  await minimizeOllie(page)
  await openOllie(page)
  assert.equal(await panel.locator('.ollie-message--welcome,.ollie-message--new').count(), 0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  assert.equal(await panel.evaluate(el => getComputedStyle(el).animationName), 'none')
  assert.equal(await panel.locator('.ollie-panel-header img').evaluate(el => getComputedStyle(el).animationName), 'none')
  assert.deepEqual(errors, [])
})

test('Ollie types greetings and replies with rotating dog activities and no redundant reveal control', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t, { reducedMotion: 'no-preference' })
  const gate = heldRequest()
  t.after(gate.release)
  await page.route('**/portfolio/my-garage/index.md', async route => { await gate.promise; await route.continue().catch(() => {}) })
  await page.goto(base + '/portfolio/my-garage/', { waitUntil: 'domcontentloaded' })
  const panel = page.locator('#ollie-chat-panel')
  const greeting = panel.locator('.ollie-message--assistant').first()
  await greeting.locator('[data-ollie-typed-text]').waitFor()
  const original = await greeting.locator('[data-ollie-typed-text]').innerText()
  const full = await greeting.locator('p.sr-only').innerText()
  assert.ok(original.length < full.length)
  await page.waitForFunction(length => document.querySelector('[data-ollie-typed-text]').textContent.length > length, original.length)
  assert.equal(await greeting.locator('[data-ollie-typed-text]').getAttribute('aria-hidden'), 'true')
  await panel.getByRole('textbox', { name: 'Message Ollie' }).fill('What was the challenge?')
  await panel.getByRole('button', { name: 'Send message' }).click()
  const activity = panel.locator('.ollie-dog-activity')
  await activity.waitFor()
  const first = await activity.innerText()
  assert.match(first, /Sniffing|Fetching|Pawing|Following|Digging|Wagging|Chasing|Perking/)
  await page.waitForFunction(first => document.querySelector('.ollie-dog-activity')?.textContent !== first, first)
  assert.equal(await panel.getByRole('button', { name: 'Send message' }).isDisabled(), true)
  gate.release()
  const response = panel.locator('.ollie-message--assistant').nth(1)
  await response.locator('[data-ollie-typed-text]').waitFor()
  assert.ok((await response.locator('[data-ollie-typed-text]').innerText()).length < (await response.locator('p.sr-only').innerText()).length)
  assert.equal(await response.locator('a').count(), 0)
  assert.equal(await panel.getByRole('button', { name: 'Show full message' }).count(), 0)
  await response.getByRole('link', { name: 'Read My Garage', exact: true }).waitFor()
  assert.match(await response.locator('[data-ollie-typed-text]').innerText(), /A vehicle record and a protection product/)
  await panel.getByRole('textbox', { name: 'Message Ollie' }).fill('Another question')
  assert.equal(await panel.getByRole('button', { name: 'Send message' }).isEnabled(), true)
  await minimizeOllie(page)
  await openOllie(page)
  assert.equal(await panel.locator('[data-ollie-typing="true"]').count(), 0)
  assert.deepEqual(errors, [])
})

test('New chat cancels a typing reply and reduced motion reveals complete text without character announcements', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t, { reducedMotion: 'no-preference' })
  await home(page)
  const panel = page.locator('#ollie-chat-panel')
  await panel.getByRole('textbox', { name: 'Message Ollie' }).fill('Is Isabel available for remote work?')
  await panel.getByRole('button', { name: 'Send message' }).click()
  await panel.locator('.ollie-message--assistant[data-ollie-typing="true"]').nth(0).waitFor()
  await panel.getByRole('button', { name: 'New chat' }).click()
  assert.equal(await panel.locator('.ollie-message').count(), 1)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.waitForFunction(() => !document.querySelector('[data-ollie-typing="true"]'))
  assert.equal(await panel.locator('.ollie-message').count(), 1)
  await panel.getByRole('textbox', { name: 'Message Ollie' }).fill('How does Isabel work with engineers?')
  await panel.getByRole('button', { name: 'Send message' }).click()
  await panel.getByRole('link', { name: 'Front-end development', exact: true }).waitFor()
  assert.equal(await panel.locator('[data-ollie-typing="true"]').count(), 0)
  assert.equal(await panel.locator('.ollie-message--assistant').last().locator('[data-ollie-typed-text]').getAttribute('aria-hidden'), 'true')
  assert.deepEqual(errors, [])
})

test('portfolio categories switch from complete tabs to a native picker without scrolling or losing selection', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t)
  await page.goto(base + '/portfolio/', { waitUntil: 'networkidle' })
  const tabs = page.getByRole('navigation', { name: 'Portfolio categories', exact: true })
  const picker = page.getByRole('combobox', { name: 'Project category', exact: true })
  assert.equal(await tabs.isVisible(), true)
  assert.equal(await picker.isVisible(), false)
  assert.equal(await tabs.evaluate(el => el.scrollWidth <= el.clientWidth), true)
  const handle = page.getByRole('separator', { name: 'Resize Ask Ollie panel' })
  await handle.focus()
  await page.keyboard.press('End')
  await picker.waitFor()
  assert.equal(await tabs.isVisible(), false)
  assert.equal(await picker.locator('option').count(), 5)
  await page.evaluate(() => window.scrollTo({ top: 80, behavior: 'instant' }))
  const before = await page.evaluate(() => scrollY)
  await picker.selectOption('design-systems')
  await page.waitForURL('**/portfolio/design-systems/')
  assert.equal(await picker.inputValue(), 'design-systems')
  assert.ok(Math.abs(await page.evaluate(() => scrollY) - before) < 2)
  await page.getByRole('button', { name: 'Minimize Ask Ollie chat' }).click()
  await tabs.waitFor()
  assert.equal(await tabs.getByRole('link', { name: 'Design Systems', exact: true }).getAttribute('aria-current'), 'page')
  assert.equal(await picker.isVisible(), false)
  assert.equal(await tabs.evaluate(el => el.scrollWidth <= el.clientWidth), true)
  assert.deepEqual(errors, [])
})

test('every portfolio category stays accessible on phones with no horizontal category scrollbar', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  await page.goto(base + '/portfolio/', { waitUntil: 'networkidle' })
  const picker = page.getByRole('combobox', { name: 'Project category', exact: true })
  for (const [width, height] of [[320,568],[390,844],[844,390]]) {
    await page.setViewportSize({ width, height })
    await picker.waitFor()
    assert.equal(await picker.locator('option').count(), 5)
    const layout = await picker.evaluate(el => ({ height: el.getBoundingClientRect().height, width: el.getBoundingClientRect().width, parentWidth: el.closest('.portfolio-category-controls').clientWidth, documentWidth: document.documentElement.scrollWidth, viewport: innerWidth }))
    assert.ok(layout.height >= 44)
    assert.ok(layout.width <= layout.parentWidth)
    assert.ok(layout.documentWidth <= layout.viewport)
    assert.equal(await page.getByRole('navigation', { name: 'Portfolio categories', exact: true }).isVisible(), false)
  }
  for (const [category, route] of [['artificial-intelligence','/portfolio/artificial-intelligence/'],['design-systems','/portfolio/design-systems/'],['engineering','/portfolio/engineering/'],['brand','/portfolio/brand/'],['ux','/portfolio/']]) {
    await picker.selectOption(category)
    await page.waitForURL(base + route)
    // The URL updates before React commits the controlled selection.
    await page.waitForFunction(value => document.getElementById('portfolio-category')?.value === value, category)
    assert.equal(await picker.inputValue(), category)
  }
  assert.deepEqual(errors, [])
})

test('the home logo refreshes the current homepage and still routes home from other pages', { timeout: 30_000 }, async t => {
  for (const options of [{}, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }]) {
    const { page, errors } = await session(t, options)
    await home(page)
    let documents = 0
    page.on('request', request => { if (request.isNavigationRequest() && request.frame() === page.mainFrame()) documents++ })
    await page.evaluate(() => { window.__homeLogoMarker = 'old document'; history.replaceState(null, '', '/#welcome') })
    const logo = page.getByRole('navigation', { name: 'Primary', exact: true }).getByRole('link', { name: 'Home', exact: true })
    await Promise.all([page.waitForEvent('domcontentloaded'), logo.click()])
    await page.waitForFunction(() => typeof document.querySelector('.site-nav a[aria-label="Home"]')?.onclick === 'function')
    assert.equal(documents, 1)
    assert.equal(await page.evaluate(() => window.__homeLogoMarker), undefined)
    assert.equal(new URL(page.url()).pathname, '/')
    assert.equal(new URL(page.url()).hash, '')
    await page.goto(base + '/about/', { waitUntil: 'networkidle' })
    const before = documents
    await page.getByRole('navigation', { name: 'Primary', exact: true }).getByRole('link', { name: 'Home', exact: true }).click()
    await page.getByRole('heading', { level: 1, name: /I’m Isabel/ }).waitFor()
    assert.equal(new URL(page.url()).pathname, '/')
    assert.equal(documents, before)
    assert.deepEqual(errors, [])
  }
})

test('minimizing Ollie moves toward its launcher while the page expands and can reverse mid-exit', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t, { reducedMotion: 'no-preference' })
  await home(page)
  const panel = page.locator('#ollie-chat-panel')
  await panel.getByRole('textbox', { name: 'Message Ollie' }).fill('Keep my draft')
  const startWidth = await page.locator('#ollie-page-content').evaluate(el => el.getBoundingClientRect().width)
  await panel.getByRole('button', { name: 'Minimize Ask Ollie chat' }).click()
  assert.equal(await page.locator('.ollie-layout--closing').count(), 1)
  assert.equal(await panel.count(), 1)
  await page.waitForTimeout(130)
  const midway = await page.evaluate(() => ({
    width: document.getElementById('ollie-page-content').getBoundingClientRect().width,
    panel: document.getElementById('ollie-chat-panel').getBoundingClientRect().width,
    inert: document.getElementById('ollie-chat-panel').inert,
    animation: document.getElementById('ollie-chat-panel').getAnimations().some(animation => animation.playState === 'running'),
  }))
  assert.ok(midway.width > startWidth)
  assert.ok(midway.panel < 440)
  assert.equal(midway.inert, true)
  assert.equal(midway.animation, true)
  await panel.waitFor({ state: 'detached' })
  assert.equal(await page.getByRole('button', { name: 'Open Ask Ollie chat' }).evaluate(el => el === document.activeElement), true)
  await openOllie(page)
  assert.equal(await panel.getByRole('textbox', { name: 'Message Ollie' }).inputValue(), 'Keep my draft')
  await panel.getByRole('button', { name: 'Minimize Ask Ollie chat' }).click()
  // Activate the destination while the exit is still running, without waiting for its transition to settle.
  await page.locator('.ollie-launcher').evaluate(el => el.click())
  await page.locator('.ollie-layout--closing').waitFor({ state: 'detached' })
  await page.waitForTimeout(500)
  assert.equal(await panel.count(), 1)
  assert.equal(await panel.getByRole('textbox', { name: 'Message Ollie' }).inputValue(), 'Keep my draft')
  assert.equal(await panel.evaluate(el => el.inert), false)
  assert.deepEqual(errors, [])
})

test('mobile Ollie animates back to the launcher and releases the page after closing', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' })
  await home(page)
  await openOllie(page)
  await page.getByRole('dialog', { name: 'Ask Ollie', exact: true }).getByRole('button', { name: 'Minimize Ask Ollie chat' }).click()
  assert.equal(await page.locator('#ollie-chat-panel').count(), 1)
  assert.equal(await page.locator('#ollie-page-content').evaluate(el => el.inert), true)
  assert.equal(await page.evaluate(() => document.body.style.position), 'fixed')
  await page.locator('#ollie-chat-panel').waitFor({ state: 'detached' })
  assert.equal(await page.locator('#ollie-page-content').evaluate(el => el.inert), false)
  assert.notEqual(await page.evaluate(() => document.body.style.position), 'fixed')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await openOllie(page)
  await minimizeOllie(page)
  assert.equal(await page.locator('#ollie-chat-panel').count(), 0)
  assert.deepEqual(errors, [])
})

test('Ollie ambience eases from active motion into a quiet drift without restarting or blocking input', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t, { reducedMotion: 'no-preference' })
  await home(page)
  const panel = page.locator('#ollie-chat-panel')
  const ambience = panel.locator('[data-ollie-ambience]')
  await ambience.waitFor()
  assert.equal(await ambience.getAttribute('aria-hidden'), 'true')
  assert.equal(await ambience.evaluate(el => getComputedStyle(el).pointerEvents), 'none')
  await panel.getByRole('textbox', { name: 'Message Ollie' }).fill('Is Isabel available for remote work?')
  await panel.getByRole('button', { name: 'Send message' }).click()
  await page.waitForFunction(() => document.querySelector('[data-ollie-ambience]')?.dataset.ollieAmbience === 'active')
  await page.evaluate(() => { window.__ollieField = document.querySelector('.ollie-color-field').getAnimations()[0] })
  assert.equal(await page.evaluate(() => window.__ollieField.playbackRate), 1)
  const reply = panel.locator('.ollie-message--assistant').nth(1)
  await reply.locator('[data-ollie-typed-text]').waitFor()
  await page.waitForFunction(() => document.querySelector('[data-ollie-ambience]')?.dataset.ollieAmbience === 'idle')
  const time = await page.evaluate(() => window.__ollieField.currentTime)
  await page.waitForFunction(() => window.__ollieField.playbackRate <= .3)
  assert.equal(await page.evaluate(() => document.querySelector('.ollie-color-field').getAnimations()[0] === window.__ollieField), true)
  assert.ok(await page.evaluate(time => window.__ollieField.currentTime > time, time))
  const quiet = await ambience.evaluate(el => ({ opacity: parseFloat(getComputedStyle(el).opacity), filter: getComputedStyle(el.querySelector('.ollie-color-field')).filter }))
  assert.ok(quiet.opacity <= .22)
  assert.equal(quiet.filter, 'none')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  // MediaQueryList change events arrive asynchronously in Chromium.
  await page.waitForFunction(() => [...document.querySelectorAll('.ollie-color-field')].every(field => field.getAnimations().length === 0))
  assert.equal(await ambience.evaluate(el => [...el.children].flatMap(field => field.getAnimations()).length), 0)
  await page.emulateMedia({ reducedMotion: 'no-preference', forcedColors: 'active' })
  assert.equal(await ambience.evaluate(el => getComputedStyle(el).display), 'none')
  assert.deepEqual(errors, [])
})


test('Ollie retains its invisible exit frame until the panel is detached', { timeout: 30_000 }, async t => {
  for (const options of [{ reducedMotion: 'no-preference' }, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' }, { reducedMotion: 'reduce' }]) {
    const { page, errors } = await session(t, options)
    await home(page)
    await openOllie(page)
    await page.getByRole('textbox', { name: 'Message Ollie' }).waitFor()
    await page.locator('#ollie-chat-panel').evaluate(panel => {
      window.__ollieExitCancellations = []
      const animate = panel.animate.bind(panel)
      panel.animate = (...args) => {
        const animation = animate(...args)
        const cancel = animation.cancel.bind(animation)
        animation.cancel = () => {
          window.__ollieExitCancellations.push({ connected: panel.isConnected, state: animation.playState })
          cancel()
        }
        return animation
      }
    })
    await minimizeOllie(page)
    await page.waitForFunction(() => window.__ollieExitCancellations.length > 0)
    assert.equal(await page.evaluate(() => window.__ollieExitCancellations.some(item => item.connected)), false)
    assert.equal(await page.getByRole('button', { name: 'Open Ask Ollie chat' }).evaluate(el => el === document.activeElement), true)
    await openOllie(page)
    assert.equal(await page.locator('#ollie-chat-panel').evaluate(el => el.inert), false)
    assert.deepEqual(errors, [])
  }
})

test('Ollie replaces a single opener while browsing and stops openers when a conversation starts', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t)
  await home(page)
  await openOllie(page)
  const panel = page.locator('#ollie-chat-panel')
  const input = panel.getByRole('textbox', { name: 'Message Ollie' })
  await input.fill('Keep this question')
  const go = async path => {
    await page.evaluate(path => { history.pushState(null, '', path); dispatchEvent(new PopStateEvent('popstate')) }, path)
    await page.waitForFunction(path => document.querySelector('link[rel="canonical"]')?.href.endsWith(path), path)
  }
  await go('/about/')
  await page.waitForTimeout(800)
  assert.equal(await panel.locator('[data-ollie-context="/about"]').count(), 0)
  assert.equal(await input.inputValue(), 'Keep this question')
  await input.fill('')
  const about = panel.locator('[data-ollie-context="/about"]')
  await about.waitFor()
  assert.match(await about.innerText(), /I’ve had a front-row seat/)
  assert.equal(await panel.locator('.ollie-message').count(), 1)
  await go('/portfolio/')
  await go('/portfolio/webmd-search/')
  const search = panel.locator('[data-ollie-context="/portfolio/webmd-search"]')
  await search.waitFor()
  assert.match(await search.innerText(), /15 participants/)
  assert.equal(await panel.locator('.ollie-message').count(), 1)
  assert.equal(await panel.locator('[data-ollie-context="/portfolio"]').count(), 0)
  await go('/about/')
  await panel.locator('[data-ollie-context="/about"]').waitFor()
  assert.equal(await panel.locator('.ollie-message').count(), 1)
  await minimizeOllie(page)
  await go('/skills/design-systems/')
  await page.waitForTimeout(800)
  assert.equal(await panel.count(), 0)
  await openOllie(page)
  await panel.locator('[data-ollie-context="/skills/design-systems"]').waitFor()
  assert.equal(await panel.locator('.ollie-message').count(), 1)
  await input.fill('Is Isabel available for remote work?')
  await input.press('Enter')
  // Navigation while the first response is pending must not queue an opener.
  await go('/portfolio/webmd-care/')
  await panel.getByRole('link', { name: 'Working remotely', exact: true }).waitFor()
  const conversation = await panel.locator('.ollie-message').allTextContents()
  await go('/journal/')
  await page.waitForTimeout(800)
  assert.deepEqual(await panel.locator('.ollie-message').allTextContents(), conversation)
  assert.equal(await panel.locator('[data-ollie-context="/journal"],[data-ollie-context="/portfolio/webmd-care"]').count(), 0)
  await minimizeOllie(page)
  await go('/skills/design-systems/')
  await openOllie(page)
  await page.waitForTimeout(800)
  assert.deepEqual(await panel.locator('.ollie-message').allTextContents(), conversation)
  await panel.getByRole('button', { name: 'New chat' }).click()
  assert.equal(await panel.locator('.ollie-message').count(), 1)
  assert.match(await panel.innerText(), /I’d look at a design system/)
  await go('/about/')
  await panel.locator('[data-ollie-context="/about"]').waitFor()
  assert.equal(await panel.locator('.ollie-message').count(), 1)
  assert.deepEqual(errors, [])
})

test('a direct mobile case-study visit gets a relevant typed greeting when Ollie is opened', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' })
  await page.goto(base + '/portfolio/my-garage/', { waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => typeof document.querySelector('.site-nav-links a')?.onclick === 'function')
  assert.equal(await page.locator('#ollie-chat-panel').count(), 0)
  await openOllie(page)
  const panel = page.locator('#ollie-chat-panel')
  const greeting = panel.locator('[data-ollie-context="/portfolio/my-garage"]')
  await greeting.locator('[data-ollie-typed-text]').waitFor()
  assert.match(await greeting.locator('p.sr-only').innerText(), /Hi, I’m Ollie\. I’d try adding a vehicle/)
  assert.match(await greeting.locator('p.sr-only').innerText(), /simulated/)
  // A different page replaces even an unfinished welcome instead of queuing it.
  await page.evaluate(() => { history.pushState(null, '', '/portfolio/webmd-search/'); dispatchEvent(new PopStateEvent('popstate')) })
  await panel.locator('[data-ollie-context="/portfolio/webmd-search"]').waitFor()
  assert.equal(await panel.locator('.ollie-message').count(), 1)
  assert.equal(await greeting.count(), 0)
  await panel.getByRole('textbox', { name: 'Message Ollie' }).fill('How was this built?')
  assert.equal(await panel.getByRole('button', { name: 'Send message' }).isEnabled(), true)
  assert.deepEqual(errors, [])
})

test('home skills connect all twelve guides to practical examples with accessible tabs', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t)
  await home(page)
  const skills = page.locator('#skills')
  await skills.scrollIntoViewIfNeeded()
  assert.equal(await skills.locator('a[href*="/skills/"]').count(), 12)
  const tabs = skills.getByRole('tab')
  assert.equal(await tabs.count(), 3)
  await tabs.nth(0).focus()
  await page.keyboard.press('ArrowRight')
  assert.equal(await tabs.nth(1).getAttribute('aria-selected'), 'true')
  await skills.getByRole('tabpanel').getByRole('link', { name: 'View Atomic case study', exact: true }).waitFor()
  await page.keyboard.press('End')
  assert.equal(await tabs.nth(2).getAttribute('aria-selected'), 'true')
  const deliver = skills.getByRole('tabpanel')
  assert.match(await deliver.innerText(), /product’s codebase/)
  assert.match(await deliver.innerText(), /data is simulated/)
  assert.equal(await deliver.locator('.home-skill-links a').count(), 4)
  await page.keyboard.press('Home')
  assert.equal(await tabs.nth(0).getAttribute('aria-selected'), 'true')
  assert.equal(await skills.getByRole('tabpanel').getByRole('link', { name: 'View WebMD Search case study', exact: true }).getAttribute('href'), '/portfolio/webmd-search/')
  await minimizeOllie(page)
  for (const width of [320,390,768,1024,1440,1920]) {
    await page.setViewportSize({ width, height: 1000 })
    for (const tab of await tabs.all()) {
      await tab.click()
      const fit = await skills.evaluate(el => ({ width: el.clientWidth, scroll: el.scrollWidth, page: document.documentElement.scrollWidth, viewport: innerWidth }))
      assert.ok(fit.scroll <= fit.width + 1, `skills at ${width}: ${JSON.stringify(fit)}`)
      assert.ok(fit.page <= fit.viewport + 1)
      assert.equal(await skills.getByRole('tabpanel').count(), 1)
      assert.equal(await skills.getByRole('tabpanel').locator('.home-skill-links a').count(), 4)
    }
  }
  await skills.getByRole('tabpanel').getByRole('link', { name: 'View My Garage case study', exact: true }).click()
  await page.waitForURL('**/portfolio/my-garage/')
  assert.deepEqual(errors, [])
})


test('the shared Google tag initializes once and stays mounted across client navigation', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t)
  await home(page)
  await page.waitForFunction(() => window.__googleTagLoadCount === 1)
  const installed = await page.evaluate(() => ({
    scripts: [...document.head.querySelectorAll('script[src*="googletagmanager.com/"]')].map(script => ({ src: script.src, async: script.async })),
    commands: window.dataLayer.map(command => [...command].map(value => value instanceof Date ? 'date' : value)),
    gtag: typeof window.gtag,
  }))
  assert.deepEqual(installed.scripts, [{ src: 'https://www.googletagmanager.com/gtm.js?id=G-349XQ67EK5', async: true }])
  assert.equal(installed.gtag, 'function')
  assert.deepEqual(installed.commands, [['js', 'date']])
  await aboutLink(page).evaluate(link => link.click())
  await expectAbout(page)
  assert.equal(await page.evaluate(() => window.__googleTagLoadCount), 1)
  assert.equal(await page.evaluate(() => window.dataLayer.filter(command => command[0] === 'js').length), 1)
  assert.deepEqual(errors, [])
})

test('Ollie video previews defer downloads and respect reduced motion', { timeout: 30_000 }, async t => {
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const { page, errors } = await session(t, { reducedMotion })
    const requests = new Set()
    page.on('request', request => requests.add(new URL(request.url()).pathname))
    await page.goto(base + '/portfolio/artificial-intelligence/', { waitUntil: 'domcontentloaded' })
    const card = page.locator('[data-portfolio-project="ask-ollie"]')
    await card.scrollIntoViewIfNeeded()
    const preview = card.locator('video')
    await page.waitForFunction(() => document.querySelector('[data-portfolio-project="ask-ollie"] video')?.poster.includes('/portfolio-videos/ollie-tablet-'))
    const still = card.locator('img').first()
    await still.evaluate(image => image.decode())
    assert.ok((await still.evaluate(image => image.currentSrc)).includes('/portfolio-videos/ollie-tablet-'))
    if (reducedMotion === 'reduce') {
      assert.equal(await preview.locator('source').getAttribute('src'), null)
      assert.equal([...requests].some(path => /ollie-tablet-.*\.mp4$/.test(path)), false)
    } else {
      await page.waitForFunction(() => {
        const video = document.querySelector('[data-portfolio-project="ask-ollie"] video')
        return video?.videoWidth === 854 && video.videoHeight === 480 && !video.paused
      })
    }
    assert.equal(requests.has('/assets/ai-cases/ask-ollie-conversation.gif'), false)
    await openOllie(page)
    const avatar = page.locator('.ollie-panel-avatar img')
    await avatar.evaluate(image => image.decode())
    assert.ok((await avatar.evaluate(image => image.currentSrc)).endsWith(reducedMotion === 'reduce' ? 'ollie-nav.webp' : 'ollie-ai-avatar-192.webp'))
    assert.equal(requests.has('/assets/ollie-ai-avatar.gif'), false)
    await page.goto(base + '/portfolio/', { waitUntil: 'domcontentloaded' })
    await page.waitForFunction(() => typeof document.querySelector('.site-nav-links a')?.onclick === 'function')
    const offscreen = page.locator('[data-portfolio-project="webmd-pharma-app"] video')
    assert.equal(await offscreen.getAttribute('poster'), null)
    assert.equal(await offscreen.locator('source').getAttribute('src'), null)
    assert.deepEqual(errors, [])
  }
})

test('alternate case-study videos use one native-size player with keyboard navigation', { timeout: 45_000 }, async t => {
  const { page, errors } = await session(t, { viewport: { width: 390, height: 844 } })
  for (const path of ['/portfolio/webmd-pharma/']) {
    const requests = []
    const collect = request => { if (request.url().endsWith('.mp4')) requests.push(request.url()) }
    page.on('request', collect)
    await page.goto(base + path, { waitUntil: 'networkidle' })
    const gallery = page.locator('[data-case-video-gallery]')
    await gallery.scrollIntoViewIfNeeded()
    const tabs = gallery.getByRole('tab')
    await tabs.first().focus()
    await tabs.first().press('ArrowRight')
    assert.equal(await tabs.nth(1).getAttribute('aria-selected'), 'true')
    assert.equal(await tabs.nth(1).evaluate(el => el === document.activeElement), true)
    const second = await gallery.locator('video source').getAttribute('data-src')
    await tabs.nth(1).press('Home')
    assert.equal(await tabs.first().getAttribute('aria-selected'), 'true')
    assert.notEqual(await gallery.locator('video source').getAttribute('data-src'), second)
    await tabs.nth(1).click()
    assert.equal(await gallery.locator('video').count(), 1)
    assert.equal(await gallery.locator('video source').getAttribute('data-src'), second)
    await page.waitForFunction(() => Boolean(document.querySelector('[data-case-video-gallery] video')?.poster))
    assert.equal(await gallery.locator('video source').getAttribute('src'), null)
    assert.equal(requests.length, 0, 'reduced motion loads posters without movies')
    const ratio = await gallery.locator('video').evaluate(el => el.clientWidth / el.clientHeight)
    assert.ok(Math.abs(ratio - 16 / 9) < .02)
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    page.off('request', collect)
  }
  assert.deepEqual(errors, [])
})

test('shared video previews and posters preserve full devices across case studies and listings', { timeout: 60_000 }, async t => {
  const { page, errors } = await session(t)
  const paths = ['/portfolio/', '/portfolio/design-systems/', '/portfolio/webmd-search/', '/portfolio/sf-standard/', '/portfolio/webmd-care/', '/portfolio/my-garage/', '/journal/', '/about/']
  for (const width of [320,768,1440]) {
    await page.setViewportSize({ width, height: 1000 })
    for (const path of paths) {
      await page.goto(base + path, { waitUntil: 'domcontentloaded' })
      await page.waitForFunction(() => typeof document.querySelector('.site-nav-links a')?.onclick === 'function')
      const media = await page.locator('video').evaluateAll(videos => videos.filter(video => video.getBoundingClientRect().width > 0).map(video => ({
        source: video.querySelector('source')?.getAttribute('data-src') ?? video.querySelector('source')?.getAttribute('src'),
        fit: getComputedStyle(video).objectFit,
        position: getComputedStyle(video).objectPosition,
        shared: video.classList.contains('video-preview-fill'),
        width: video.offsetWidth,
        frame: video.parentElement.clientWidth - parseFloat(getComputedStyle(video.parentElement).paddingLeft) - parseFloat(getComputedStyle(video.parentElement).paddingRight),
        poster: video.getAttribute('poster'),
      })))
      assert.ok(media.length > 0, `${path} has preview media`)
      for (const item of media) {
        assert.equal(item.shared, true, `${path}: ${item.source}`)
        const expectedFit = item.source?.includes('about-ollie.mp4') ? 'cover' : 'contain'
        assert.equal(item.fit, expectedFit, `${path} at ${width}: ${item.source}`)
        assert.equal(item.position, '50% 50%')
        assert.ok(Math.abs(item.width - item.frame) <= 2, `${path} at ${width}: ${JSON.stringify(item)}`)
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), path)
    }
  }
  assert.deepEqual(errors, [])
})

test('Engineering combines development and Figma projects and preserves old category bookmarks', { timeout: 30_000 }, async t => {
  const { page, errors } = await session(t, { viewport: { width: 1920, height: 1000 } })
  await page.goto(base + '/portfolio/engineering/', { waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => typeof document.querySelector('.site-nav-links a')?.onclick === 'function')
  const categories = page.getByRole('navigation', { name: 'Portfolio categories', exact: true })
  assert.deepEqual(await categories.getByRole('link').allTextContents(), ['User Experience', 'Artificial Intelligence', 'Design Systems', 'Engineering', 'Brand Identity'])
  assert.equal(await categories.getByRole('link', { name: 'Engineering', exact: true }).getAttribute('aria-current'), 'page')
  assert.deepEqual(await page.locator('[data-portfolio-project]').evaluateAll(cards => cards.map(card => card.dataset.portfolioProject)), ['my-garage', 'portfolio-platform', 'digi', 'crazy-8s'])
  assert.equal(await page.locator('[data-portfolio-project="crazy-8s"]').getByRole('link').getAttribute('href'), 'https://www.figma.com/community')
  await minimizeOllie(page)
  await page.setViewportSize({ width: 390, height: 844 })
  const picker = page.getByRole('combobox', { name: 'Project category', exact: true })
  await picker.waitFor()
  assert.equal(await picker.locator('option').count(), 5)
  await picker.selectOption('design-systems')
  await page.waitForURL('**/portfolio/design-systems/')
  await page.waitForFunction(() => document.getElementById('portfolio-category')?.value === 'design-systems')
  await picker.selectOption('engineering')
  await page.waitForURL('**/portfolio/engineering/')
  await page.waitForFunction(() => document.querySelectorAll('[data-portfolio-project]').length === 4)
  for (const old of ['figma', 'development']) {
    await page.goto(base + `/portfolio/${old}/?source=legacy#projects`, { waitUntil: 'domcontentloaded' })
    await page.waitForURL(base + '/portfolio/engineering/?source=legacy#projects')
    await page.locator('[data-portfolio-project="digi"]').waitFor()
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://isabelcsolis.com/portfolio/engineering/')
  }
  assert.deepEqual(errors, [])
})

test('the design systems guide keeps token controls, workflow disclosures, and credited media usable at page widths with the chat dock', async t => {
  const { page, errors } = await session(t)
  await page.goto(base + '/about/design-systems/', { waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => typeof document.querySelector('.site-nav-links a')?.onclick === 'function')
  for (const width of [390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 })
    if (width >= 1024) await openOllie(page)
    else if (await page.locator('#ollie-chat-panel').count()) await minimizeOllie(page)
    const workbench = page.locator('[data-token-workbench]')
    await workbench.getByRole('button', { name: 'Dark', exact: true }).click()
    await workbench.getByRole('button', { name: 'Compact', exact: true }).click()
    assert.equal(await workbench.getByRole('button', { name: 'Dark', exact: true }).getAttribute('aria-pressed'), 'true')
    assert.equal(await workbench.locator('[role=status]').innerText(), 'Dark theme · compact spacing')
    assert.equal(await page.locator('[data-token-preview]').evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(36, 33, 57)')
    const compactRatio = await page.locator('[data-token-preview]').evaluate(el => parseFloat(getComputedStyle(el).paddingTop) / parseFloat(getComputedStyle(document.documentElement).fontSize))
    assert.ok(Math.abs(compactRatio - .75) < .001)
    await workbench.getByRole('button', { name: 'Light', exact: true }).click()
    await workbench.getByRole('button', { name: 'Comfortable', exact: true }).click()
    assert.equal(await workbench.locator('[role=status]').innerText(), 'Light theme · comfortable spacing')
    const bounds = await page.locator('#ollie-page-content').evaluate(el => {
      const parent = el.getBoundingClientRect()
      return [...el.querySelectorAll('.ds-page main section, .ds-workbench, .ds-project, .ds-demo')].map(node => {
        const rect = node.getBoundingClientRect()
        return { left: rect.left, right: rect.right, parentLeft: parent.left, parentRight: parent.right }
      })
    })
    assert.ok(bounds.every(rect => rect.left >= rect.parentLeft - 1 && rect.right <= rect.parentRight + 1), `Content overflow at ${width}px`)
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1), `Page overflow at ${width}px`)
  }
  const secondStep = page.locator('.ds-workflow details').nth(1)
  await secondStep.locator('summary').focus()
  await page.keyboard.press('Enter')
  assert.equal(await secondStep.getAttribute('open'), '')
  assert.match(await secondStep.innerText(), /package version in the repository/)
  await page.keyboard.press('Enter')
  assert.equal(await secondStep.getAttribute('open'), null)
  await page.setViewportSize({ width: 390, height: 844 })
  if (await page.locator('#ollie-chat-panel').count()) await minimizeOllie(page)
  const examples = page.locator('[data-design-system-example]')
  assert.equal(await examples.count(), 4)
  for (const example of await examples.all()) {
    await example.scrollIntoViewIfNeeded()
    await example.locator('img').evaluate(img => img.decode())
    assert.ok(await example.locator('a').getAttribute('href'))
  }
  assert.equal(await page.locator('h1').count(), 1)
  assert.deepEqual(errors, [])
})

test('design systems jump links stay on the guide and smoothly reach their sections despite the site base URL', async t => {
  const { page, errors } = await session(t, { reducedMotion: 'no-preference', viewport: { width: 390, height: 844 } })
  await page.goto(base + '/about/design-systems/', { waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => typeof document.querySelector('.site-nav-links a')?.onclick === 'function')
  await page.evaluate(() => { window.__sectionLinkDocument = true })
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 1000 })
    if (width >= 1024) await openOllie(page)
    for (const [label, id] of [['Explore tokens', 'design-tokens'], ['Inside the code', 'coded-components'], ['The AI-SDLC workflow', 'ai-sdlc'], ['In my work', 'in-my-work']]) {
      const link = page.getByRole('navigation', { name: 'In this guide' }).getByRole('link', { name: label, exact: true })
      assert.equal(await link.evaluate(el => new URL(el.href).pathname), '/about/design-systems/')
      await link.click()
      await page.waitForFunction(targetId => Math.abs(document.getElementById(targetId).getBoundingClientRect().top) < 2, id)
      assert.equal(new URL(page.url()).pathname, '/about/design-systems/')
      assert.equal(new URL(page.url()).hash, '#' + id)
      assert.equal(await page.evaluate(() => window.__sectionLinkDocument), true, 'Section navigation must not reload the document')
      assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'smooth')
    }
    await page.getByRole('link', { name: 'Explore the component layer' }).click()
    await page.waitForFunction(() => Math.abs(document.getElementById('coded-components').getBoundingClientRect().top) < 2)
    assert.equal(new URL(page.url()).pathname, '/about/design-systems/')
    assert.equal(new URL(page.url()).hash, '#coded-components')
  }
  assert.deepEqual(errors, [])
})

test('the Design Systems category opens its case study with usable source comparisons and mobile-safe layouts', async t => {
  const { page, errors } = await session(t, { viewport: { width: 1920, height: 1000 } })
  await page.goto(base + '/portfolio/design-systems/', { waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => typeof document.querySelector('.site-nav-links a')?.onclick === 'function')
  const categories = page.getByRole('navigation', { name: 'Portfolio categories', exact: true })
  assert.deepEqual(await categories.getByRole('link').allTextContents(), ['User Experience', 'Artificial Intelligence', 'Design Systems', 'Engineering', 'Brand Identity'])
  assert.equal(await categories.evaluate(el => el.scrollWidth <= el.clientWidth), true)
  assert.equal(await page.locator('[data-portfolio-project]').count(), 2)
  assert.equal(await page.locator('[data-portfolio-project="atomic"] .portfolio-project-primary').getAttribute('href'), '/portfolio/atomic/')
  await page.getByRole('link', { name: 'View Case Study: Design Systems in Practice', exact: true }).click()
  await page.waitForURL('**/portfolio/design-systems-in-practice/')
  await page.locator('[data-token-evidence]').waitFor()
  for (const width of [1920, 1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 1000 })
    if (width < 1024 && await page.locator('#ollie-chat-panel').count()) await minimizeOllie(page)
    const demo = page.locator('[data-token-evidence]')
    await demo.getByRole('button', { name: 'My Garage', exact: true }).click()
    assert.equal(await demo.locator('[role=status]').innerText(), 'Showing My Garage values')
    assert.equal(await demo.locator('.ds-evidence-action').evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(35, 65, 10)')
    await demo.getByRole('button', { name: 'Portfolio', exact: true }).click()
    assert.equal(await demo.locator('.ds-evidence-action').evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(74, 58, 255)')
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1), `Overflow at ${width}px`)
    const bounds = await page.locator('#ollie-page-content').evaluate(el => {
      const parent = el.getBoundingClientRect()
      return [...el.querySelectorAll('.ds-case main section, .ds-workbench, .ds-project')].every(node => {
        const box = node.getBoundingClientRect(); return box.left >= parent.left - 1 && box.right <= parent.right + 1
      })
    })
    assert.ok(bounds, `Content outside allocated column at ${width}px`)
  }
  const jump = page.getByRole('navigation', { name: 'In this case study' }).getByRole('link', { name: 'Inside the AI-SDLC' })
  await jump.click()
  await page.waitForFunction(() => location.hash === '#ai-assisted-delivery' && document.activeElement?.id === 'ai-assisted-delivery' && document.querySelector('.ds-workflow').getBoundingClientRect().top < innerHeight)
  const step = page.locator('.ds-workflow details').nth(1)
  await step.locator('summary').press('Enter')
  await page.waitForFunction(() => document.querySelectorAll('.ds-workflow details')[1]?.open === true)
  assert.equal(await step.getAttribute('open'), '')
  const figure = page.locator('[data-design-system-example="storybook-mcp"]')
  await figure.scrollIntoViewIfNeeded()
  await figure.locator('img').evaluate(img => img.decode())
  await figure.locator('img').click()
  assert.equal(await page.getByRole('dialog', { name: /^Image viewer:/ }).count(), 1)
  await page.keyboard.press('Escape')
  assert.equal(await page.getByRole('dialog', { name: /^Image viewer:/ }).count(), 0)
  assert.deepEqual(errors, [])
})

test('the combined User Experience collection preserves product projects and redirects old category bookmarks', async t => {
  const { page, errors } = await session(t, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  await page.goto(base + '/portfolio/product/?from=bookmark#portfolio-results', { waitUntil: 'domcontentloaded' })
  await page.waitForURL(base + '/portfolio/?from=bookmark#portfolio-results')
  const picker = page.getByRole('combobox', { name: 'Project category', exact: true })
  assert.equal(await picker.inputValue(), 'ux')
  assert.deepEqual(await picker.locator('option').allTextContents(), ['User Experience', 'Artificial Intelligence', 'Design Systems', 'Engineering', 'Brand Identity'])
  for (const slug of ['webmd-search', 'sf-standard', 'webmd-care', 'webmd-pharma-app', 'tmt']) assert.equal(await page.locator(`[data-portfolio-project="${slug}"]`).count(), 1)
  await page.locator('[data-portfolio-project="webmd-care"]').getByRole('link', { name: /^View Case Study:/ }).click()
  await page.waitForURL('**/portfolio/webmd-care/')
  assert.equal(await page.locator('h1').count(), 1)
  assert.deepEqual(errors, [])
})

test('Artificial Intelligence opens two detailed case studies and preserves usable code and conversation layouts', async t => {
  const { page, errors } = await session(t)
  await page.goto(base + '/portfolio/artificial-intelligence/', { waitUntil: 'domcontentloaded' })
  await page.locator('[data-portfolio-project="ask-ollie"]').waitFor()
  assert.deepEqual(await page.locator('[data-portfolio-project]').evaluateAll(items => items.map(item => item.dataset.portfolioProject)), ['ask-ollie', 'ai-native-delivery'])
  await page.getByRole('link', { name: 'View Case Study: Ask Ollie', exact: true }).click()
  await page.waitForURL('**/portfolio/ask-ollie/')
  await page.locator('#conversation-intent').waitFor()
  assert.equal(await page.locator('h1').count(), 1)
  assert.equal(await page.locator('.development-case-code').count(), 3)
  assert.equal(await page.locator('.development-case-conversation').count(), 2)
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `Ollie case at ${width}`)
  }
  await page.goto(base + '/portfolio/ai-native-delivery/#my-garage-example', { waitUntil: 'domcontentloaded' })
  await page.locator('#my-garage-example').waitFor()
  assert.equal(await page.locator('.development-case-steps li').count(), 6)
  assert.equal(await page.locator('h1').count(), 1)
  assert.deepEqual(errors, [])
})

test('shared and legacy patterned heroes render their grid without blocking navigation or overflowing on mobile', async t => {
  const { page, errors } = await session(t)
  for (const path of ['/portfolio/', '/about/', '/portfolio/webmd-search/', '/contact/', '/journal/', '/ai/', '/about/figma/', '/areas/remote/texas/']) {
    await page.goto(base + path, { waitUntil: 'domcontentloaded' })
    const canvas = page.locator('.interactive-dot-canvas')
    await canvas.waitFor()
    await page.waitForFunction(() => {
      const canvas = document.querySelector('.interactive-dot-canvas')
      return canvas?.height > 150 && canvas.getContext('2d').getImageData(0, 0, 1, 1).data[3] === 255
    })
    assert.equal(await canvas.count(), 1, path)
    assert.equal(await canvas.evaluate(element => getComputedStyle(element).pointerEvents), 'none', path)
    assert.equal(await canvas.evaluate(element => getComputedStyle(element.parentElement).zIndex), '-1', path)
    assert.equal(await canvas.evaluate(element => element.getContext('2d').getImageData(0, 0, 1, 1).data[3]), 255, path)
    await page.setViewportSize({ width: 390, height: 844 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, path)
    await page.setViewportSize({ width: 1440, height: 1000 })
  }
  assert.deepEqual(errors, [])
})

test('shared control feedback preserves the board toolbar and Ollie palette', async t => {
  const { page, errors } = await session(t, { reducedMotion: 'no-preference' })
  await home(page)
  await openOllie(page)
  const board = page.getByRole('button', { name: 'Select (V)', exact: true })
  // Inspect the protected toolbar after its existing color transition settles.
  await page.waitForFunction(() => getComputedStyle(document.querySelector('[aria-label="Select (V)"]')).backgroundColor === 'rgb(13, 153, 255)')
  assert.deepEqual(await board.evaluate(el => { const b = el.getBoundingClientRect(), c = getComputedStyle(el); return { width: b.width, height: b.height, background: c.backgroundColor } }), { width: 36, height: 36, background: 'rgb(13, 153, 255)' })
  const panel = page.locator('#ollie-chat-panel')
  assert.deepEqual(await panel.evaluate(el => { const c = getComputedStyle(el); return ['--ollie-base','--ollie-surface','--ollie-accent','--ollie-user','--ollie-action'].map(name => c.getPropertyValue(name).trim()) }), ['#21182f','#302440','#d4bdff','#6550d9','#c2aaff'])
  const newChat = panel.getByRole('button', { name: 'New chat', exact: true })
  assert.equal(await newChat.evaluate(el => getComputedStyle(el).backgroundColor), 'rgba(0, 0, 0, 0)')
  for (const selector of ['.ollie-icon-button','.ollie-new-chat','.ollie-send']) {
    const box = await panel.locator(selector).boundingBox()
    assert.ok(box.width >= 44 && box.height >= 44, selector)
  }
  const send = panel.getByRole('button', { name: 'Send message', exact: true })
  assert.equal(await send.isDisabled(), true)
  const disabledFill = await send.evaluate(el => getComputedStyle(el).backgroundColor)
  await send.hover()
  assert.equal(await send.evaluate(el => getComputedStyle(el).backgroundColor), disabledFill)
  await minimizeOllie(page)
  const nav = page.locator('.site-nav-links').getByRole('link', { name: 'Portfolio', exact: true })
  const before = await nav.boundingBox()
  await nav.hover()
  await page.waitForTimeout(220)
  assert.deepEqual(await nav.boundingBox(), before, 'navigation hover does not shift or scale the target')
  await page.keyboard.press('Tab')
  await nav.focus()
  assert.equal(await nav.evaluate(el => getComputedStyle(el).outlineStyle), 'solid')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const social = page.getByRole('link', { name: 'LinkedIn', exact: true }).last()
  await social.scrollIntoViewIfNeeded()
  await social.hover()
  assert.deepEqual(await social.evaluate(el => { const c = getComputedStyle(el); return { translate: c.translate, scale: c.scale, duration: c.transitionDuration } }), { translate: 'none', scale: 'none', duration: '0s' })
  assert.deepEqual(errors, [])
})

test('mobile pagination keeps full hit areas and usable selection without overflowing', async t => {
  const { page } = await session(t, { viewport: { width: 390, height: 844 } })
  await home(page)
  const dots = page.getByRole('button', { name: /^Show testimonial from/ })
  assert.ok(await dots.count() > 1)
  for (const dot of await dots.all()) {
    await dot.scrollIntoViewIfNeeded()
    const box = await dot.boundingBox()
    assert.ok(box.width >= 44 && box.height >= 44)
    assert.ok(box.x >= 0 && box.x + box.width <= 391)
  }
  const second = dots.nth(1)
  await second.click()
  assert.equal(await second.getAttribute('aria-current'), 'true')
  assert.equal(await dots.first().getAttribute('aria-current'), null)
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false)
  const board = page.getByRole('button', { name: 'Select (V)', exact: true })
  const box = await board.boundingBox()
  assert.equal(box.width, 36)
  assert.equal(box.height, 36)
})

test('Back to top stays bottom left while Ollie uses the bottom right', async t => {
  const { page, errors } = await session(t, { viewport: { width: 1024, height: 900 }, reducedMotion: 'no-preference' })
  await home(page)
  await openOllie(page)
  await page.evaluate(() => scrollTo({ top: 900, behavior: 'instant' }))
  const back = page.getByRole('button', { name: 'Back to top', exact: true })
  await back.waitFor()
  const original = await back.boundingBox()
  assert.equal(original.x, 24)
  assert.equal(Math.round(original.y + original.height), 876)
  await page.getByRole('button', { name: 'Minimize Ask Ollie chat', exact: true }).click()
  await page.waitForTimeout(130)
  assert.equal((await back.boundingBox()).x, original.x, 'no sideways animation while chat closes')
  await page.locator('#ollie-chat-panel').waitFor({ state: 'detached' })
  assert.equal((await back.boundingBox()).x, original.x)
  const launcher = await page.getByRole('button', { name: 'Open Ask Ollie chat', exact: true }).boundingBox()
  assert.ok(launcher.x > 512)
  assert.equal(Math.round(launcher.y + launcher.height), 876)
  await openOllie(page)
  assert.equal((await back.boundingBox()).x, original.x)
  await minimizeOllie(page)
  await back.click()
  await page.waitForFunction(() => scrollY < 1)
  await page.setViewportSize({ width: 390, height: 844 })
  await page.evaluate(() => scrollTo({ top: 900, behavior: 'instant' }))
  await back.waitFor()
  const mobile = await back.boundingBox()
  const mobileLauncher = await page.getByRole('button', { name: 'Open Ask Ollie chat', exact: true }).boundingBox()
  assert.equal(mobile.x, 16)
  assert.equal(Math.round(mobile.y + mobile.height), 828)
  assert.equal(Math.round(mobileLauncher.y + mobileLauncher.height), 828)
  assert.ok(mobileLauncher.x > mobile.x + mobile.width)
  assert.deepEqual(errors, [])
})


test('hiring evidence stays readable beside Ollie and its jump links reach focusable priorities', async t => {
  const { page, errors } = await session(t)
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 })
    for (const route of ['/recruiters/', '/guide/']) {
      await page.goto(base + route, { waitUntil: 'domcontentloaded' })
      await page.waitForFunction(() => typeof document.querySelector('.site-nav-links a')?.onclick === 'function')
      const evidence = page.locator('[data-hiring-evidence]')
      assert.equal(await evidence.locator('article').count(), 5)
      assert.equal(await evidence.getByRole('link').count(), 10)
      await page.getByRole('navigation', { name: 'Hiring priorities' }).getByRole('link', { name: 'Systems thinking', exact: true }).click()
      await page.waitForFunction(() => location.hash === '#hiring-systems-thinking' && document.activeElement?.id === 'hiring-systems-thinking')
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${route}: ${width}px`)
      assert.ok(await evidence.locator('article').evaluateAll(articles => {
        const parent = document.getElementById('ollie-page-content').getBoundingClientRect()
        return articles.every(el => { const b = el.getBoundingClientRect(); return b.left >= parent.left - 1 && b.right <= parent.right + 1 })
      }), `${route}: cards fit the page column`)
    }
  }
  await page.goto(base + '/recruiters/', { waitUntil: 'domcontentloaded' })
  await page.locator('#hiring-research').getByRole('link', { name: 'WebMD Search: findings that shaped the design', exact: true }).click()
  await page.waitForFunction(() => location.pathname === '/portfolio/webmd-search/' && location.hash === '#turning-research-into-direction' && document.activeElement?.id === 'turning-research-into-direction')
  assert.deepEqual(errors, [])
})

test('hiring summaries and case-study links are available without JavaScript', async t => {
  const { page } = await session(t, { javaScriptEnabled: false })
  for (const route of ['/recruiters/', '/guide/']) {
    await page.goto(base + route, { waitUntil: 'domcontentloaded' })
    const evidence = page.locator('[data-hiring-evidence]')
    assert.equal(await evidence.locator('article').count(), 5)
    assert.equal(await evidence.getByRole('link').count(), 10)
    assert.match(await evidence.innerText(), /fictional records and simulated services/)
  }
  await page.locator('#hiring-implementation').getByRole('link', { name: 'Ask Ollie: the live assistant’s architecture and stack', exact: true }).click()
  assert.match(page.url(), /\/portfolio\/ask-ollie\/#architecture-and-stack$/)
  assert.equal(await page.getByRole('heading', { name: 'Connect a static portfolio to a bounded AI service', exact: true }).count(), 1)
})

test('homepage Ollie prompts explore product value and open grounded local-guide conversations', async t => {
  const { readFile } = await import('node:fs/promises')
  const homeCopy = JSON.parse(await readFile('src/data/ollie-home.json', 'utf8'))
  const { page, errors } = await session(t)
  await home(page)
  await openOllie(page)
  const panel = page.locator('#ollie-chat-panel')
  assert.match(await panel.locator('.ollie-message').innerText(), /Health tech, SaaS, and data-heavy products/)
  assert.equal(await panel.locator('.ollie-suggestions button').count(), 3)
  assert.equal(await panel.getByRole('button', { name: 'How does Isabel work with engineers?', exact: true }).count(), 0)
  assert.equal(await panel.getByRole('button', { name: 'Is Isabel available for remote work?', exact: true }).count(), 0)
  for (const suggestion of homeCopy.suggestions) {
    await panel.getByRole('button', { name: suggestion.question, exact: true }).click()
    await panel.getByRole('link', { name: suggestion.links[0].label, exact: true }).waitFor()
    const reply = panel.locator('.ollie-message--assistant').last()
    assert.ok((await reply.innerText()).includes(suggestion.localAnswer))
    await panel.getByRole('button', { name: 'New chat', exact: true }).click()
  }
  assert.deepEqual(errors, [])
})
