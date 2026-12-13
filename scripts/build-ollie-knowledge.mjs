import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'
import { terms } from '../cloudflare/ollie/prompt.mjs'
const root = path.resolve('dist'); const pages = []
async function scan(directory) {
  for (const item of await readdir(directory,{withFileTypes:true})) {
    const location=path.join(directory,item.name)
    if (item.isDirectory()) { if(!['assets','fonts','areas','sitemaps'].includes(item.name)) await scan(location) }
    else if(item.name==='index.md') pages.push(location)
  }
}
await scan(root)
const chunks=[]; const paths=[]; const facts=[]
const clean = text => text.replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/\\([*_\[\]`<>])/g,'$1').replace(/\n{3,}/g,'\n\n').trim()
for(const file of pages) {
  const route='/'+path.relative(root,path.dirname(file)).split(path.sep).filter(Boolean).join('/')
  if (!['/','/about','/recruiters','/contact','/guide'].includes(route) && !route.startsWith('/about/') && !route.startsWith('/skills/') && !route.startsWith('/portfolio/')) continue
  const markdown=await readFile(file,'utf8'); const title=clean(markdown.match(/^# (.+)/)?.[1]??route)
  paths.push(route)
  const sections=markdown.split(/\n(?=#{2,4} )/)
  for(const section of sections) {
    const heading=clean(section.match(/^#{1,4} (.+)/)?.[1]??title)
    if(/welcome from Isabel/i.test(heading)) continue
    const text=clean(section.replace(/^#{1,4} .+\n/,'').replace(/^> .*$/gm,'').replace(/^Source:.*$/gm,'').replace(/^\[Link to this section\].*$/gm,''))
    if(text.length<60) continue
    const paragraphs=text.split(/\n\s*\n/); let buffer=''
    for(const paragraph of paragraphs) {
      if(buffer.length+paragraph.length>1700 && buffer) { chunks.push({path:route,title,heading,text:buffer});buffer='' }
      buffer += (buffer?'\n\n':'') + paragraph.slice(0,2200)
    }
    if(buffer)chunks.push({path:route,title,heading,text:buffer})
    if(['/about','/recruiters'].includes(route) && facts.join('\n').length<4200) facts.push(text.slice(0,1400))
  }
}
const index={}
chunks.forEach((chunk,id)=>{
  const title=new Set(terms(chunk.title+' '+chunk.heading));const body=new Set(terms(chunk.text))
  for(const term of new Set([...title,...body])) (index[term]??=[]).push(id,title.has(term)?5:1)
})
if(!paths.includes('/about') || !chunks.length) throw new Error('Build public page documents before preparing Ollie knowledge.')
await mkdir('cloudflare/ollie',{recursive:true})
await writeFile('cloudflare/ollie/knowledge.json',JSON.stringify({generatedOn:new Date().toISOString(),paths,chunks,index,facts:facts.join('\n\n').slice(0,5000)}))
console.log(`Prepared Ollie evidence from ${paths.length} public pages (${chunks.length} excerpts).`)
