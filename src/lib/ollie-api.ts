import { publicPages } from './routes'
import type { OllieMessage, OllieSource } from '../components/OllieChatProvider'
export const ollieApiURL = (import.meta.env.VITE_OLLIE_API_URL ?? '').trim().replace(/\/$/, '')
export const hasOllieAPI = Boolean(ollieApiURL)
export function conversationInput(history: OllieMessage[], question: string) {
  const messages = history.filter(message => !message.contextPath && message.id !== 0).slice(-9).map(message => ({role:message.role,content:message.text.slice(0,message.role === 'user' ? 1500 : 2000)}))
  messages.push({role:'user',content:question.slice(0,1500)})
  while (messages.length > 1 && (messages.length > 10 || new TextEncoder().encode(JSON.stringify(messages)).length > 7800)) messages.shift()
  return messages
}
export async function askOllieAPI(question: string, path: string, history: OllieMessage[], signal?: AbortSignal, source?: OllieSource): Promise<{message:OllieMessage}> {
  const url = new URL(ollieApiURL)
  if (url.protocol !== 'https:' && !(import.meta.env.DEV && ['localhost','127.0.0.1'].includes(url.hostname))) throw new Error('Invalid Ollie endpoint')
  const timeout = AbortSignal.timeout(30000)
  const response = await fetch(`${ollieApiURL}/chat`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({path,messages:conversationInput(history,question),...(source ? {context:{path:source.path,section:source.section}} : {})}),signal:signal ? AbortSignal.any([signal,timeout]) : timeout,credentials:'omit',cache:'no-store'})
  const data = await response.json()
  if ((!response.ok && !['budget_limit','rate_limit','unavailable'].includes(data.code)) || typeof data.text !== 'string' || !data.text.trim() || data.text.length > 9000) throw new Error('Ollie reply unavailable')
  const paths = new Set(publicPages.filter(page=>!page.restricted).map(page=>page.path))
  const links: NonNullable<OllieMessage['links']> = Array.isArray(data.links) ? data.links.filter((link: {to?:unknown;label?:unknown})=>typeof link?.to === 'string' && paths.has(link.to) && typeof link.label === 'string' && link.label.length < 160).slice(0,2) : []
  const recommendations = response.ok && Array.isArray(data.recommendations) ? data.recommendations.filter((item: {to?:unknown;label?:unknown}) => typeof item?.to === 'string' && paths.has(item.to) && item.to.startsWith('/portfolio/') && typeof item.label === 'string' && item.label.length < 160).slice(0,3) : undefined
  return {message:{role:'assistant',text:data.text,links,recommendations}}
}
