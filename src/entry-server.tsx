import { PassThrough } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import App from './App'
export { pageModuleForPath } from './App'
export { publicPages, aliases, pageMetadata, publicHref, structuredData } from './lib/routes'

/** Wait for lazy routes before emitting HTML; effects and unlocked views never run. */
export function render(path: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const output = new PassThrough()
    const chunks: Buffer[] = []
    let failure: unknown
    const timeout = setTimeout(() => { stream.abort(); reject(new Error(`Prerender timed out: ${path}`)) }, 30_000)
    output.on('data', chunk => chunks.push(Buffer.from(chunk)))
    output.on('error', reject)
    output.on('end', () => {
      clearTimeout(timeout)
      if (failure) reject(failure)
      else resolve(Buffer.concat(chunks).toString('utf8'))
    })
    const stream = renderToPipeableStream(<App initialPath={path} />, {
      onAllReady() { stream.pipe(output) },
      onShellError(error) { clearTimeout(timeout); reject(error) },
      onError(error) { failure = error },
    })
  })
}
