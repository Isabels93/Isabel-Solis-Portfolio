import { renderToString } from 'react-dom/server'
import App, { resolvePage } from './App'
export { pageModuleForPath } from './App'
export { publicPages, aliases, pageMetadata, publicHref, structuredData } from './lib/routes'

/** Resolve the route first so public HTML never contains a streaming placeholder. */
export async function render(path: string): Promise<string> {
  const Page = await resolvePage(path)
  const html = renderToString(<App initialPath={path} initialPage={Page} />)
  if (html.includes('<!--$!-->') || html.includes('<!--$?-->')) throw new Error(`Unresolved static page: ${path}`)
  return html
}
