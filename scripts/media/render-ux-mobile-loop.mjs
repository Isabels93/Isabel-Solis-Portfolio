import { chromium } from 'playwright-core'
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdtemp, mkdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Optional authoring utility. Generated files are committed; normal site builds
// neither launch a browser for media generation nor need FFmpeg installed.
const ffmpeg = process.env.FFMPEG_PATH || 'ffmpeg'
const name = process.argv[2] || 'ux-mobile-loop'
if (!['ux-mobile-loop', 'ux-schedule-loop'].includes(name)) throw new Error('Unknown animation source')
const source = new URL(`./${name}.html?capture`, import.meta.url)
const output = fileURLToPath(new URL('../../public/assets/hero/', import.meta.url))
const frames = await mkdtemp(path.join(tmpdir(), 'isabel-ux-loop-'))
const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const browser = await chromium.launch({ headless: true, ...(process.platform === 'darwin' && existsSync(chrome) ? { executablePath: chrome } : {}) })
const encode = args => execFileSync(ffmpeg, ['-y', '-hide_banner', '-loglevel', 'error', ...args], { stdio: 'inherit' })
try {
  await mkdir(output, { recursive: true })
  const page = await browser.newPage({ viewport: { width: 480, height: 480 }, deviceScaleFactor: 1 })
  await page.goto(source.href)
  const duration = await page.evaluate(() => window.loopDuration || 6)
  for (let frame = 0; frame < Math.round(duration * 30); frame++) {
    await page.evaluate(time => window.render(time), frame / 30)
    await page.screenshot({ path: path.join(frames, `frame-${String(frame).padStart(3, '0')}.png`) })
  }
  const sequence = ['-framerate', '30', '-i', path.join(frames, 'frame-%03d.png')]
  encode([...sequence, '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', path.join(output, `${name}.mp4`)])
  encode([...sequence, '-filter_complex', 'fps=25,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=sierra2_4a', '-loop', '0', path.join(output, `${name}.gif`)])
  encode(['-i', path.join(frames, 'frame-000.png'), '-frames:v', '1', '-c:v', 'libwebp', '-lossless', '1', '-compression_level', '6', path.join(output, `${name}.webp`)])
  console.log(`Created the 480 × 480, ${duration}-second loop: MP4, GIF, and still WebP.`)
} finally {
  await browser.close()
  await rm(frames, { recursive: true, force: true })
}
