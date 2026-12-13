# Image loading follow-up, December 13, 2026

Cold-cache Chrome checks at 1440 × 1000 and 2× density found the new About portrait selected the 960px WebP, about 112 KB. Home and About load events completed in approximately half a second in those samples. One portfolio navigation timed out waiting for the load event after 45 seconds; a fresh attempt completed in about half a second. This reproduces intermittent delivery delay, not a consistent oversized-photo problem. Earlier investigations recorded similar variability; these samples do not establish its underlying hosting/network cause.

The AI portfolio downloaded about 5.65 MB of completed image/media responses during the observation window, including its 5,271,393-byte Ollie GIF and the 360,056-byte chat avatar GIF. The UX portfolio additionally transferred roughly 5.4 MB of visible video previews in eight seconds. Below-the-fold video posters were eager even though their video sources were deferred.

## Changes

- Prefer a 1280 × 800 animated WebP for the Ollie card, prepared from the existing clean 2560 × 1600 recording. It is 1,838,452 bytes, about 65% smaller than the GIF. Preserve the GIF fallback, frame timing, and large case-study recording. Keep the static reduced-motion source first.
- Prefer a 192px animated WebP avatar, retaining its six frames and 960ms loop. It is 67,736 bytes, about 81% smaller than the GIF. Preserve the GIF fallback and static reduced-motion avatar.
- Use the established journal pattern for portfolio video cards: a lazy still underneath and a deferred video poster. The image can load before scrolling into view, while distant posters and video sources remain deferred. Playback and source-release behavior are unchanged.

These changes reduce known transfers. They do not claim to eliminate intermittent CDN/network delays or to improve every visitor's load time. No hosting migration, cache-policy change, paid Ollie call, or deployment is part of this local fix.

## Verification

The local production build's AI portfolio selected the 1,838,452-byte card WebP and 67,736-byte avatar WebP, with neither GIF requested. The measured image responses in that view totaled about 1.91 MB, compared with 5.65 MB in the live baseline (about 66% less). This compares transferred image bytes, not load times across different hosts. Frame counts, total animation duration, and looping match the GIFs. The high-density desktop card was visually reviewed; the browser regression check also covers static reduced-motion sources and distant video/poster deferral.

Before publishing, frames 0, 55, and 100 were compared side by side with the clean master resized to the same 1280px width. Text and fine edges remained clear. Their pixel PSNR values were 47.01, 45.61, and 45.41 dB; this supports the visual review, rather than guaranteeing perceptual quality for every frame or display. The 2560px case-study recording and still are unchanged. Public build, 44 static checks, and all 59 navigation/browser checks passed.
