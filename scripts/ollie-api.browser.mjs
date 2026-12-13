import {test,before,after} from 'node:test'
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {chromium} from 'playwright-core'
let server,browser
const origin='http://127.0.0.1:8453'
before(async()=>{
 server=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','8453','--strictPort'],{env:{...process.env,VITE_OLLIE_API_URL:'https://ollie.test',PORTFOLIO_DISCOVERY:'public'},stdio:'ignore'})
 const deadline=Date.now()+15000
 while(true){try{if((await fetch(origin)).ok)break}catch{}if(Date.now()>deadline||server.exitCode!==null)throw new Error('Test server unavailable');await new Promise(r=>setTimeout(r,100))}
 browser=await chromium.launch({headless:true,...(process.platform==='darwin'?{channel:'chrome'}:{})})
})
after(async()=>{await browser?.close();server?.kill('SIGTERM')})

test('About quick facts preserve public details and start shared conversations only on click',async t=>{
 for(const width of [1440,390]){
  const context=await browser.newContext({viewport:{width,height:1000},reducedMotion:'reduce',hasTouch:width<500});t.after(()=>context.close())
  await context.route('https://www.googletagmanager.com/**',r=>r.fulfill({contentType:'application/javascript',body:''}))
  const requests=[]
  await context.route('https://ollie.test/chat',r=>{
   requests.push(r.request().postDataJSON())
   return r.fulfill({contentType:'application/json',body:JSON.stringify({text:`Background reply ${requests.length}.`,links:[{to:'/about',label:'About Isabel'}]})})
  })
  const page=await context.newPage();await page.goto(origin+'/about/',{waitUntil:'domcontentloaded'})
  const panel=page.locator('#ollie-chat-panel')
  if(width<500) await page.getByRole('button',{name:'Open Ask Ollie chat',exact:true}).click()
  await panel.locator('textarea').fill('My unfinished question')
  await panel.getByRole('button',{name:'Minimize Ask Ollie chat',exact:true}).click()
  await panel.waitFor({state:'detached'})
  const facts=page.locator('[data-ollie-quick-facts]');await facts.scrollIntoViewIfNeeded()
  if(width>=1024){
   const columns=await page.locator('#design-mindset').evaluate(el=>[...el.children].map(item=>({height:item.getBoundingClientRect().height,top:item.getBoundingClientRect().top})))
   assert.ok(Math.abs(columns[0].height-columns[1].height)<=1)
   assert.ok(Math.abs(columns[0].top-columns[1].top)<=1)
  }
  assert.ok(await facts.evaluate(el=>el.scrollHeight<=el.clientHeight+1))
  assert.match(await facts.innerText(),/Dallas-Fort Worth, TX/)
  assert.match(await facts.innerText(),/BFA Graphic Design/)
  assert.match(await facts.innerText(),/Masters UX Experience Design/)
  assert.match(await facts.innerText(),/10\+ years/)
  assert.equal(await facts.getByRole('button').count(),3)
  await facts.hover();assert.equal(requests.length,0)
  for(let i=0;i<3;i++){
   const action=facts.getByRole('button').nth(i)
   const response=page.waitForResponse('https://ollie.test/chat')
   await action.click();await response
   await panel.locator('[data-ollie-typed-text]').filter({hasText:`Background reply ${i+1}.`}).waitFor()
   assert.deepEqual(requests[i].context,{path:'/about'})
   assert.equal(requests[i].path,'/about')
   assert.equal(requests[i].messages.length,1+i*2)
   assert.equal(await panel.locator('textarea').inputValue(),'My unfinished question')
   await panel.getByRole('button',{name:'Minimize Ask Ollie chat',exact:true}).click()
  }
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
 }
})

test('category conversation cards mix into the portfolio grid and employer actions keep the right context',async t=>{
 for(const width of [1440,390]){
  const context=await browser.newContext({viewport:{width,height:1000},reducedMotion:'reduce',hasTouch:width<500});t.after(()=>context.close())
  await context.route('https://www.googletagmanager.com/**',r=>r.fulfill({contentType:'application/javascript',body:''}))
  const requests=[]
  await context.route('https://ollie.test/chat',r=>{
   requests.push(r.request().postDataJSON())
   return r.fulfill({contentType:'application/json',body:JSON.stringify({text:`Verified test reply ${requests.length}.`,links:[],recommendations:[{to:'/portfolio/webmd-search',label:'WebMD Search'}]})})
  })
  const page=await context.newPage()
  for(const [route,category,position,question,path,section] of [
   ['/portfolio/','ux',2,/research change the direction/,'/portfolio/webmd-search','turning-research-into-direction'],
   ['/portfolio/artificial-intelligence/','artificial-intelligence',1,/conversation design/,'/portfolio/ask-ollie',undefined],
   ['/portfolio/design-systems/','design-systems',1,/design tokens/,'/portfolio/design-systems-in-practice','tokens-in-practice'],
   ['/portfolio/engineering/','engineering',3,/simulated services/,'/portfolio/my-garage','building-the-demo'],
   ['/portfolio/brand/','brand',1,/history inform/,'/portfolio/gin-house',undefined],
  ]){
   await page.goto(origin+route,{waitUntil:'domcontentloaded'})
   const panel=page.locator('#ollie-chat-panel')
   if(await panel.isVisible()) await panel.getByRole('button',{name:'Minimize Ask Ollie chat',exact:true}).click()
   const card=page.locator(`[data-ollie-category="${category}"]`)
   await card.waitFor()
   assert.equal(await page.locator('[data-ollie-category]').count(),1)
   assert.equal(await page.locator('[data-ollie-discovery]').count(),0)
   assert.equal(await card.getByRole('button').count(),3)
   assert.equal(await card.evaluate(el=>[...el.parentElement.parentElement.children].indexOf(el.parentElement)),position)
   assert.equal(await card.getByRole('link',{name:/case study/i}).count(),0)
   const before=requests.length
   await card.hover();assert.equal(requests.length,before)
   const reply=page.waitForResponse('https://ollie.test/chat')
   await card.getByRole('button',{name:question}).click();await reply
   await panel.locator('[data-ollie-typed-text]').filter({hasText:`Verified test reply ${requests.length}.`}).waitFor()
   assert.deepEqual(requests.at(-1).context,{path,...(section?{section}:{})})
   assert.equal(new URL(page.url()).pathname,route)
   assert.equal(await page.locator('[data-ollie-category]').count(),1)
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
  }
  await page.goto(origin+'/',{waitUntil:'domcontentloaded'})
  await page.waitForFunction(()=>typeof document.querySelector('.site-nav-links a')?.onclick==='function')
  const panel=page.locator('#ollie-chat-panel')
  if(await panel.isVisible()) await panel.getByRole('button',{name:'Minimize Ask Ollie chat',exact:true}).click()
  for(const [company,path] of [['Good Sam','/about'],['Homegenius','/portfolio/homegenius'],['WebMD','/portfolio/webmd-search'],['Associa','/portfolio/associa']]){
   const action=page.getByRole('button',{name:`Ask Ollie about Isabel’s experience at ${company}`,exact:true})
   // Bring the whole sticky card into view so later cards do not cover its footer action.
   await action.evaluate(el=>el.closest('.origin-top')?.scrollIntoView({block:'center',behavior:'instant'}))
   await Promise.all([page.waitForResponse('https://ollie.test/chat'),action.click()])
   await panel.locator('[data-ollie-typed-text]').filter({hasText:`Verified test reply ${requests.length}.`}).waitFor()
   assert.deepEqual(requests.at(-1).context,{path})
   assert.ok(requests.at(-1).messages.at(-1).content.includes(company))
   await panel.getByRole('button',{name:'Minimize Ask Ollie chat',exact:true}).click()
   await panel.waitFor({state:'detached'})
  }
  assert.equal(requests.length,9)
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
 }
})

test('in-page Ollie controls share context, replies and drafts without making hover requests',async t=>{
 for(const width of [1440,390]){
  const context=await browser.newContext({viewport:{width,height:1000},reducedMotion:'reduce',hasTouch:width<500});t.after(()=>context.close())
  const requests=[]
  await context.route('https://www.googletagmanager.com/**',r=>r.fulfill({contentType:'application/javascript',body:''}))
  await context.route('https://ollie.test/chat',r=>{
   requests.push(r.request().postDataJSON())
   return r.fulfill({contentType:'application/json',body:JSON.stringify({text:'Research informed the search decisions. This response is controlled test evidence.',links:[{to:'/portfolio/webmd-search',label:'WebMD Search'}],recommendations:[{to:'/portfolio/webmd-search',label:'WebMD Search'},{to:'https://untrusted.example',label:'Unsafe recommendation'}]})})
  })
  const page=await context.newPage();await page.goto(origin+'/',{waitUntil:'domcontentloaded'})
  if(width<500) await page.getByRole('button',{name:'Open Ask Ollie chat',exact:true}).click()
  const panel=page.locator('#ollie-chat-panel');await panel.waitFor()
  await panel.locator('textarea').fill('An unfinished question')
  const minimize=panel.getByRole('button',{name:/Minimize/});await minimize.click()
  const discovery=page.locator('[data-ollie-discovery]')
  const action=discovery.getByRole('button',{name:/Discuss Health tech with Ollie/})
  await action.scrollIntoViewIfNeeded();await action.hover();await action.focus()
  assert.equal(requests.length,0)
  await action.click()
  await panel.getByText('Research informed the search decisions. This response is controlled test evidence.').first().waitFor()
  assert.deepEqual(requests[0].context,{path:'/portfolio/webmd-search',section:'turning-research-into-direction'})
  assert.equal(await panel.locator('textarea').inputValue(),'An unfinished question')
  await discovery.locator('[data-ollie-recommendations="conversation"]').waitFor()
  assert.equal(await discovery.locator('.ollie-recommendation-card').count(),1)
  assert.equal(await discovery.getByText('Unsafe recommendation').count(),0)
  await panel.getByRole('button',{name:'Clear selected topic',exact:true}).click()
  const followup=page.waitForResponse('https://ollie.test/chat')
  await panel.getByRole('button',{name:'Send message',exact:true}).click()
  await followup
  await page.waitForFunction(()=>document.querySelectorAll('#ollie-chat-panel [data-ollie-typing="true"]').length===0)
  assert.equal(requests[1].context,undefined)
  assert.equal(requests[1].messages.length,3)
  assert.equal(requests[1].messages.at(-1).content,'An unfinished question')
  await minimize.click()
  await discovery.getByRole('link',{name:'Read WebMD Search',exact:true}).click()
  await page.waitForURL('**/portfolio/webmd-search/')
  await page.locator('#turning-research-into-direction').waitFor()
  const sectionAction=page.getByRole('button',{name:'Ask Ollie about WebMD Search · Turning Research Into Direction',exact:true})
  const sectionReply=page.waitForResponse('https://ollie.test/chat')
  await sectionAction.click()
  await sectionReply
  assert.equal(requests.length,3)
  assert.equal(requests[2].context.section,'turning-research-into-direction')
  assert.equal(requests[2].messages.length,5)
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
  await panel.getByRole('button',{name:'New chat',exact:true}).click()
  assert.equal(await panel.getByRole('button',{name:'Clear selected topic'}).count(),0)
  await page.goto(origin+'/portfolio/',{waitUntil:'domcontentloaded'})
  if(await panel.isVisible()) await panel.getByRole('button',{name:'Minimize Ask Ollie chat',exact:true}).click()
  const card=page.locator('[data-portfolio-project="webmd-search"]')
  await card.scrollIntoViewIfNeeded();await card.hover()
  assert.equal(requests.length,3)
  const cardReply=page.waitForResponse('https://ollie.test/chat')
  await card.getByRole('button',{name:'Ask Ollie about WebMD Search',exact:true}).click()
  await cardReply
  assert.deepEqual(requests[3].context,{path:'/portfolio/webmd-search'})
  assert.equal(new URL(page.url()).pathname,'/portfolio/')
 }
})
test('Ollie sends conversation context, explains in chat, and displays a budget cutoff without losing the page',async t=>{
 const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});t.after(()=>context.close())
 await context.route('https://www.googletagmanager.com/**',r=>r.fulfill({contentType:'application/javascript',body:''}))
 const requests=[]
 await context.route('https://ollie.test/chat',async route=>{
  requests.push(route.request().postDataJSON())
  if(requests.length===3)return route.fulfill({status:429,contentType:'application/json',body:JSON.stringify({code:'budget_limit',text:'I’ve reached my AI conversation allowance for now. You can still explore Isabel’s work.',links:[{to:'/contact',label:'Contact Isabel'}]})})
  const text=requests.length===1?'Isabel carries design-system decisions into working code. Her recent projects use shared tokens and reusable React patterns.':'In My Garage, she used shared CSS values for its action treatment and feedback states. That gives each screen a consistent foundation.'
  return route.fulfill({contentType:'application/json',body:JSON.stringify({text,links:[{to:'/portfolio/design-systems-in-practice',label:'Design systems in practice'},{to:'https://untrusted.example',label:'Not a verified source'}]})})
 })
 const page=await context.newPage();await page.goto(origin+'/about/design-systems/',{waitUntil:'domcontentloaded'})
 const panel=page.locator('#ollie-chat-panel');await panel.waitFor();await panel.locator('textarea').fill('What does idable know about design systems?');await panel.getByRole('button',{name:'Send message',exact:true}).click()
 await panel.getByText(/Isabel carries design-system decisions into working code/).first().waitFor()
 assert.equal(requests.length,1);assert.equal(requests[0].path,'/about/design-systems');assert.equal(requests[0].messages.at(-1).content,'What does idable know about design systems?')
 assert.equal(await panel.getByRole('link',{name:'Not a verified source'}).count(),0)
 await panel.locator('textarea').fill('How did she use that in My Garage?');await panel.getByRole('button',{name:'Send message',exact:true}).click()
 await panel.getByText(/In My Garage, she used shared CSS values/).first().waitFor()
 assert.equal(requests[1].messages.length,3);assert.equal(requests[1].messages[1].role,'assistant');assert.match(requests[1].messages[1].content,/shared tokens/)
 await panel.locator('textarea').fill('Tell me more');await panel.getByRole('button',{name:'Send message',exact:true}).click()
 await panel.getByText(/reached my AI conversation allowance/).first().waitFor()
 assert.equal(await panel.getByRole('link',{name:'Contact Isabel'}).count(),1)
 assert.equal(await page.locator('h1').count(),1)
 assert.equal(requests.length,3)
})

test('each homepage suggestion uses the AI backend when configured and excludes the greeting from history', async t=>{
 const {readFile}=await import('node:fs/promises')
 const home=JSON.parse(await readFile('src/data/ollie-home.json','utf8'))
 const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});t.after(()=>context.close())
 await context.route('https://www.googletagmanager.com/**',r=>r.fulfill({contentType:'application/javascript',body:''}))
 const requests=[]
 await context.route('https://ollie.test/chat',r=>{
  requests.push(r.request().postDataJSON())
  return r.fulfill({contentType:'application/json',body:JSON.stringify({text:'This controlled response comes from the AI backend integration test.',links:[]})})
 })
 const page=await context.newPage();await page.goto(origin+'/',{waitUntil:'domcontentloaded'})
 const panel=page.locator('#ollie-chat-panel');await panel.waitFor()
 for(const suggestion of home.suggestions){
  await panel.getByRole('button',{name:suggestion.question,exact:true}).click()
  await panel.getByText('This controlled response comes from the AI backend integration test.').first().waitFor()
  assert.deepEqual(requests.at(-1),{path:'/',messages:[{role:'user',content:suggestion.question}]})
  assert.ok(!(await panel.innerText()).includes(suggestion.localAnswer))
  await panel.getByRole('button',{name:'New chat',exact:true}).click()
 }
 assert.equal(requests.length,3)
})
