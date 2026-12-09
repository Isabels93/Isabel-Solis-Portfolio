# Homepage mobile UX loop

An original six-second vector animation replaces the Elmo tile. It depicts a search interaction, staggered results, a selected card, and a saved-state confirmation. The phone layout and illustration were drawn in SVG for this portfolio. No frames or artwork from the reference GIF are included in the assets.

Interaction reference supplied by the user: [mobile UI search animation](https://i.pinimg.com/originals/87/0a/2f/870a2f0a426751eac1fc9cefcd97be78.gif). Expanding touch pulse circles mark the search-field and result-card taps. No mouse cursor or hand appears; the UI transitions keep their original timing.

Files:

- `scripts/media/ux-mobile-loop.html`: editable vector artwork and deterministic timeline. Open directly to preview; `?capture` disables its automatic clock.
- `scripts/media/render-ux-mobile-loop.mjs`: optional renderer using the existing Playwright dependency and FFmpeg. Run with `pnpm exec node scripts/media/render-ux-mobile-loop.mjs`; set `FFMPEG_PATH` when FFmpeg is outside the command search path.
- `public/assets/hero/ux-mobile-loop.gif`: 480 × 480, 25 fps, infinite loop.
- `public/assets/hero/ux-mobile-loop.mp4`: 480 × 480, 30 fps, H.264 with fast-start metadata; used by the site for lower transfer size and controllable playback.
- `public/assets/hero/ux-mobile-loop.webp`: lossless first-frame poster and reduced-motion still.

The homepage keeps the existing draggable frame and rotation. Its video waits for visibility and the initial document load through `AutoplayVideo`. Under reduced motion, the video is hidden and a static image is shown. The GIF is included as an asset, with no additional GIF download on the homepage.

## Companion scheduling loop

`ux-schedule-loop` replaces the Ollie polaroid with a second original mobile interaction. It uses the same phone dimensions, rounded shapes, and expanding touch pulses. A teal and mint palette with peach accents distinguishes its day selection, time-slot reveal, and booking confirmation from the purple search loop.

Source: `scripts/media/ux-schedule-loop.html`. Regenerate its MP4, GIF, and reduced-motion WebP with `pnpm exec node scripts/media/render-ux-mobile-loop.mjs ux-schedule-loop`. The scheduling animation runs for 7.6 seconds with a delayed day selection, a longer pause before the time selection, and different pulse durations. The original search animation remains six seconds, so the pair does not maintain a synchronized rhythm. The first loop remains unchanged. Both homepage tiles use optimized video and keep the established frame, tilt, default positions, and drag behavior.
