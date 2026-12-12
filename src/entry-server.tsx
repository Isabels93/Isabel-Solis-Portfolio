import { renderToString } from 'react-dom/server'
import App, { resolveServerPage } from './App'
export { pageModuleForPath } from './App'
export { publicPages, aliases, pageMetadata, publicHref, structuredData } from './lib/routes'

/** Resolve the route first so public HTML never contains a streaming placeholder. */
export async function render(path: string): Promise<string> {
  const Page = await resolveServerPage(path)
  const html = renderToString(<App initialPath={path} serverPage={Page} />)
  if (html.includes('<!--$!-->') || html.includes('<!--$?-->')) throw new Error(`Unresolved static page: ${path}`)
  return html
}
