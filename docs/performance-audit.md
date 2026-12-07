# Performance audit, December 7, 2026

The remaining delay was mostly media transfer and scheduling. The live site already served compressed HTML, JavaScript, and CSS; production minification and route splitting were enabled. Fonts were already self-hosted. This pass reduces image payloads and stops decorative animation and video work from consuming resources unnecessarily.

## Findings and changes

- **Images:** 54 original PNG assets have lossless WebP replacements. Their combined size falls from 17,727,164 to 9,782,808 bytes, a 44.8% reduction. Dimensions and visible pixel values match the originals. This includes screenshots and the shared canvas background. Original files are retained.
- **Visible hero artwork:** backgrounds above the fold are requested immediately, rather than lazily after layout. The shared background falls from 92,349 to 22,048 bytes without changing its pixels.
- **About portrait:** five responsive sources allow phones to avoid downloading the full 845,216-byte JPEG. A phone at 2× pixel density selects the 119,720-byte 640px version; 3× selects the 960px version. A 5K screen at 2× selects the full 1877px version. Sources retain the full composition, use high-quality encoding, and have been reviewed in the layout. The original JPEG remains available as a fallback.
- **Logos:** shared experience and portfolio logos have appropriately sized 384px copies instead of multi-megapixel images. This covers their largest rendered size at high pixel density.
- **Animations:** the Elmo and TMT GIFs use inline video alternatives, with posters. Downloads fall from 659,174 to 226,303 bytes and from 4,211,681 to 626,314 bytes respectively. These are high-quality video encodes, not lossless files; visible playback and presentation were checked. TMT's encoded comparison measured SSIM 0.9953. The Elmo comparison is timing-sensitive because its GIF has variable frame durations; direct frame comparison and the displayed preview were reviewed instead of treating a time-aligned clip score as authoritative.
- **Video scheduling:** previews wait until the initial document and eager images finish loading. Offscreen previews pause and release their sources after 1.5 seconds, which stops buffering and frees connections. Returning to a preview restores playback. These are looping previews, so a released preview starts again on return.
- **CPU:** decorative cursor movement uses two transform animations instead of updating React state for the whole hero every frame. It stops on mobile, offscreen, in hidden tabs, and when reduced motion is requested.
- **Fonts:** Montserrat and Bricolage retain the weight and variation settings used by the site in smaller static WOFF2 files. These two downloads fall from 421,812 to 142,528 bytes. Their full character coverage is retained, and all font requests remain on the portfolio domain.

## Cold-load measurements

Chrome, 390 × 844 viewport, empty cache, 100ms latency, 200,000 bytes/second download throughput (1.6 Mbps), and a 4× CPU slowdown. Each page is observed for 12 seconds. Before and after use local production builds, so this isolates code and media changes from CDN response variability. This is a controlled single-sample comparison, not a promise about every visitor's connection.

| Page | Completed transfer before | Completed transfer after | LCP before | LCP after | Load event before | Load event after |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 2.02 MB | 1.17 MB | 2.80 s | 0.90 s | 10.41 s | 5.04 s |
| `/about/` | 1.90 MB | 0.68 MB | 4.58 s | 0.88 s | 9.71 s | 3.64 s |
| `/portfolio/` | 0.56 MB | 0.39 MB | 2.48 s | 0.82 s | 2.48 s | 2.16 s |
| `/journal/` | 2.12 MB | 1.94 MB | 2.62 s | 0.84 s | 6.46 s | 4.71 s |
| `/portfolio/webmd-search/` | 0.88 MB | 0.57 MB | 3.94 s | 0.82 s | 5.34 s | 3.08 s |

LCP is the browser's Largest Contentful Paint metric. On these pages, the large hero background was the recorded LCP element. It is not the time when every image below the fold has finished loading. Transfer counts cover completed responses during the observation window; Portfolio and WebMD Search still have an active visible video response at the end, so their byte counts omit unfinished responses. The homepage and About transfers completed within the observation window.

The correctly addressed `/areas/plano/` page was also checked after optimization. Its after result is recorded in `performance-results.json`; no before comparison is claimed because the initial area sample used a nonexistent URL.

## Lighthouse

The final local mobile Lighthouse run scores **97/100**, with FCP **0.8 s**, LCP **2.6 s**, total blocking time **0 ms**, and CLS **0**. These are Lighthouse's simulated metrics, separate from the directly throttled comparison above. Earlier original-build local runs scored 66 and 76; the current live production baseline scored 81. The variation shows why those scores should not be treated as guaranteed gains. The live hosting response, device, and connection can change the result.

## Verification

- Public production build and all 22 automated checks pass.
- Existing public page routes, canonical links, sitemaps, and original asset checksums remain covered by the tests.
- Every local image, responsive source, poster, and deferred video reference on the public pages resolves in the build.
- `python3 scripts/check-image-quality.py` verifies unchanged dimensions and visible pixels for all 54 lossless replacements. It requires Pillow, which is a review tool rather than a runtime/build dependency.
- 24 browser layout checks cover Home, About, both main portfolio categories, Journal, WebMD Search, TMT, and a service-area page at 390px, 1440px, and 5120px.
- Additional checks cover 2× and 3× mobile density and 2× density at 5K, initial-image priority over videos, source release and restart, dragging, sticky notes, undo, category scroll preservation, whole-card navigation, cursor animation visibility, and the case-study image viewer.

The reported minute-long image wait was not reproduced in full on this machine. The confirmed oversized transfers and competing media downloads have been reduced. A production deployment and a new measurement from the affected device are needed to confirm that visitor's exact result. At the time of this audit, these changes are local and have not been published.

## References

- [Google: optimize LCP](https://web.dev/articles/optimize-lcp)
- [Google: video performance](https://web.dev/learn/performance/video-performance)
- [Chrome: Lighthouse testing and throttling](https://developer.chrome.com/docs/devtools/lighthouse)
