import {test,before,after} from 'node:test'
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {readFile} from 'node:fs/promises'
import {chromium} from 'playwright-core'
let server,browser
const origin='http://127.0.0.1:8455'
before(async()=>{
 server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','8455','--strictPort'],{stdio:'ignore'})
 const deadline=Date.now()+15000
 while(true){try{if((await fetch(origin)).ok)break}catch{}if(Date.now()>deadline||server.exitCode!==null)throw new Error('Production preview unavailable');await new Promise(r=>setTimeout(r,100))}
 browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:process.platform==='darwin'?{channel:'chrome'}:{})})
})
after(async()=>{await browser?.close();server?.kill('SIGTERM')})
test('the AI-enabled production bundle hydrates its pages and starts a contextual conversation',async t=>{
 const context=await browser.newContext({viewport:{width:1920,height:1100},reducedMotion:'reduce'});t.after(()=>context.close())
 await context.route(/https:\/\/www\.googletagmanager\.com\//,r=>r.fulfill({contentType:'application/javascript',body:''}))
 const requests=[]
 await context.route('https://isabel-ollie.isabel-solis-portfolio.workers.dev/chat',r=>{
  requests.push(r.request().postDataJSON())
  return r.fulfill({contentType:'application/json',body:JSON.stringify({text:'The production bundle connected this question to Isabel’s documented experience.',links:[{to:'/about',label:'About Isabel'}]})})
 })
 const page=await context.newPage(),errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 for(const path of ['/','/portfolio/','/about/','/portfolio/ask-ollie/','/skills/front-end-development/']){
  await page.goto(origin+path,{waitUntil:'domcontentloaded'})
  await page.waitForFunction(()=>typeof document.querySelector('.site-nav-links a')?.onclick==='function')
  assert.deepEqual(errors,[],path)
 }
 await page.goto(origin+'/about/',{waitUntil:'domcontentloaded'})
 const panel=page.locator('#ollie-chat-panel');await panel.waitFor()
 await panel.getByRole('button',{name:'Minimize Ask Ollie chat',exact:true}).click();await panel.waitFor({state:'detached'})
 await page.getByRole('button',{name:/Visual design meets UX research/}).click()
 await panel.getByText('The production bundle connected this question to Isabel’s documented experience.',{exact:true}).first().waitFor()
 assert.equal(requests.length,1);assert.deepEqual(requests[0].context,{path:'/about'})
 assert.deepEqual(errors,[])
 if(process.env.GITHUB_SHA){
  const manifest=JSON.parse(await readFile('dist/.vite/manifest.json','utf8'))
  for(const entry of Object.values(manifest))if(entry.file.endsWith('.js'))assert.ok(entry.file.endsWith(`-${process.env.GITHUB_SHA.slice(0,12)}.js`),entry.file)
 }
})
