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
