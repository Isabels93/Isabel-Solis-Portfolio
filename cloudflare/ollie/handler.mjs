import sectionRegistry from '../../src/data/case-sections.json' with { type: 'json' }
import knowledge from './knowledge.json' with { type: 'json' }
import { OllieBudget, MODEL, settings, reservation, charged } from './budget.mjs'
import { instructions, evidenceFor } from './prompt.mjs'
const timeoutMessage = 'I couldn’t finish that reply just now. Please try again in a moment.'
const budgetMessage = 'I’ve reached my AI conversation allowance for now. You can still explore Isabel’s work or contact her directly, and I’ll be available again when the allowance renews.'
const fallbackLinks = [{ to: '/guide', label: 'Explore Isabel’s work' }, { to: '/contact', label: 'Contact Isabel' }]
const bytes = text => new TextEncoder().encode(text).length
export async function readJSON(request) {
  if (Number(request.headers.get('content-length')) > 24000) throw new Error('size')
  const reader = request.body?.getReader(); if (!reader) throw new Error('body')
  let text = ''; let size = 0; const decoder = new TextDecoder()
  try { while (true) { const part = await reader.read(); if (part.done) break; size += part.value.length; if (size > 24000) throw new Error('size'); text += decoder.decode(part.value, {stream:true}) } text += decoder.decode() } finally { await reader.cancel().catch(()=>{}) }
  return JSON.parse(text)
}
export function validateInput(data) {
  if (!data || !Array.isArray(data.messages) || data.messages.length < 1 || data.messages.length > 10) throw new Error('messages')
  const messages = data.messages.map(item => {
    if (!['user','assistant'].includes(item?.role) || typeof item.content !== 'string' || !item.content.trim() || item.content.length > 3000) throw new Error('message')
    return { role:item.role, content:item.content.trim() }
  })
  if (messages.at(-1).role !== 'user' || messages.at(-1).content.length > 1500 || bytes(JSON.stringify(messages)) > 8000) throw new Error('size')
  const path = typeof data.path === 'string' && knowledge.paths.includes(data.path) ? data.path : '/'
  let context
  if (data.context !== undefined) {
    if (!data.context || typeof data.context.path !== 'string' || !knowledge.paths.includes(data.context.path)) throw new Error('context')
    const registered = sectionRegistry[data.context.path.split('/').at(-1)]
    if (data.context.section !== undefined && (typeof data.context.section !== 'string' || typeof registered?.[data.context.section] !== 'string')) throw new Error('context')
    context = {path:data.context.path,...(data.context.section ? {section:data.context.section,heading:registered[data.context.section]} : {})}
  }
  return { messages, path, ...(context ? {context} : {}) }
}
async function digest(value) { return [...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value)))].map(value=>value.toString(16).padStart(2,'0')).join('') }
async function verifyAdmin(provided, expected) {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', encoder.encode(expected), {name:'HMAC',hash:'SHA-256'}, false, ['sign','verify'])
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(expected))
  return crypto.subtle.verify('HMAC', key, signature, encoder.encode(provided))
}
export async function handle(request, env, fetchModel = fetch) {
  const apiKey = env[env.OPENAI_KEY_SECRET || 'OPENAI_API_KEY']
  const origin = request.headers.get('origin') ?? ''
  const allowed = (env.ALLOWED_ORIGINS ?? '').split(',').map(item=>item.trim()).includes(origin) && origin !== ''
  const headers = { 'Content-Type':'application/json; charset=utf-8', 'Cache-Control':'no-store', 'Vary':'Origin', ...(allowed ? {'Access-Control-Allow-Origin':origin} : {}) }
  const respond = (body,status=200) => Response.json(body,{status,headers})
  const url = new URL(request.url)
  if (url.pathname === '/health' && request.method === 'GET') return respond({ready:env.AI_ENABLED === 'true' && Boolean(apiKey),knowledgeUpdated:knowledge.generatedOn})
  if (url.pathname === '/admin/budget' && request.method === 'GET') {
    if (!env.ADMIN_TOKEN || !await verifyAdmin(request.headers.get('authorization') ?? '', `Bearer ${env.ADMIN_TOKEN}`)) return respond({error:'unauthorized'},401)
    return env.BUDGET.get(env.BUDGET.idFromName('ollie-global-budget-v1')).fetch('https://ledger/status')
  }
  if (!allowed) return respond({error:'origin'},403)
  if (request.method === 'OPTIONS') return new Response(null,{status:204,headers:{...headers,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'600'}})
  if (url.pathname !== '/chat') return respond({error:'not_found'},404)
  if (request.method !== 'POST') return respond({error:'method'},405)
  if (!(request.headers.get('content-type')??'').startsWith('application/json')) return respond({error:'content_type'},415)
  if (env.AI_ENABLED !== 'true' || !apiKey) return respond({code:'unavailable',text:'I’m not connected to my AI service yet. You can still explore Isabel’s work or contact her directly.',links:fallbackLinks},503)
  let data, limits
  try { data = validateInput(await readJSON(request)); limits = settings(env) } catch { return respond({error:'invalid_request'},400) }
  const evidence = evidenceFor(knowledge,data.messages,data.path,data.context)
  const payload = { model:MODEL, instructions:`${instructions}\n\n${evidence.text}`, input:data.messages, max_output_tokens:limits.output, reasoning:{effort:'none'}, store:false, service_tier:'default' }
  let hold
  try { hold = reservation(payload,limits.output) } catch { return respond({error:'context_too_large'},413) }
  const ledger = env.BUDGET.get(env.BUDGET.idFromName('ollie-global-budget-v1'))
  try {
    const fault = await (await ledger.fetch('https://ledger/fault')).json()
    if (fault.fault) return respond({code:'unavailable',text:timeoutMessage,links:fallbackLinks},503)
    const ip = request.headers.get('CF-Connecting-IP')
    if (!ip) return respond({error:'visitor_unavailable'},400)
    const visitor = await digest(`${ip}:${new Date().toISOString().slice(0,10)}:${apiKey}`)
    const id = crypto.randomUUID()
    const permit = await (await ledger.fetch('https://ledger/reserve',{method:'POST',body:JSON.stringify({id,visitor,amount:hold.amount})})).json()
    if (!permit.allowed) return respond({code:permit.reason === 'rate' ? 'rate_limit' : 'budget_limit',text:permit.reason === 'rate' ? 'I’m getting quite a few questions right now. Give me a little time, then try again.' : budgetMessage,links:fallbackLinks},429)
    // One provider call only. No automatic retries, tools, searches, or fallback models.
    const response = await fetchModel('https://api.openai.com/v1/responses',{method:'POST',headers:{'Authorization':`Bearer ${apiKey}`,'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(25000)})
    if (!response.ok) {
      // Record only allowlisted diagnostic codes, never provider bodies or messages.
      const error = await response.json().catch(() => ({}))
      const code = ['insufficient_quota','invalid_api_key','model_not_found','rate_limit_exceeded','unsupported_parameter','invalid_value'].includes(error.error?.code) ? error.error.code : 'other'
      console.warn('Ollie provider failure', response.status, code)
      return respond({code:'unavailable',text:timeoutMessage,links:fallbackLinks},503)
    }
    const result = await response.json()
    const cost = charged(result.usage)
    await ledger.fetch('https://ledger/settle',{method:'POST',body:JSON.stringify({id,amount:cost})})
    if (cost !== undefined && cost > hold.amount) return respond({code:'unavailable',text:timeoutMessage,links:fallbackLinks},503)
    const text = result.output?.filter(item=>item.type==='message').flatMap(item=>item.content??[]).filter(item=>item.type==='output_text').map(item=>item.text).join('\n').trim()
    if (!text || text.length > 9000) return respond({code:'unavailable',text:timeoutMessage,links:fallbackLinks},503)
    return respond({text:text.replace(/\u2014/g, ';'),links:evidence.sources,recommendations:evidence.recommendations})
  } catch { return respond({code:'unavailable',text:timeoutMessage,links:fallbackLinks},503) }
}
