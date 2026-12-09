# Loading investigation, December 9, 2026

## Observations

The public site showed intermittent delays in Chrome, including an About document that reached DOMContentLoaded after approximately 25 seconds and a Journal document after approximately 34 seconds. Tiny images and self-hosted font requests were also delayed. Another clean browser run fetched the homepage resources in under a second, and independent HTTP requests fetched the main font and router bundle in approximately 0.16 seconds each. This does not establish a single cause for every visitor's 30-second wait. It does confirm that internet bandwidth alone does not explain the observed variation.

The new RemoteState content chunk is not requested on the homepage. Adding 48 static HTML pages did not make visitors download all 48 pages. The shared state index is approximately 14 KB before compression.

Two avoidable request patterns were confirmed: page chunks and their dependencies were discovered after executing the app, and offscreen journal video posters were downloaded eagerly. Full font files also contained character coverage the English site does not use.

## Changes

- Generate module preloads from Vite's client manifest for the current document and its static dependencies. Other pages' dynamic imports remain lazy. The prerenderer uses the same page selection as the app, rather than maintaining a separate routing table.
- Warm a destination's code on mouse hover, keyboard focus, or pointer press. Reuse the in-flight promise on navigation. Do not navigate during preloading or trigger recovery reloads for speculative failures. Skip speculation when offline, in data saver, or on a reported 2G connection.
- Reapply an initial section destination after browser load-time scroll restoration so fast hydration and recovery reloads preserve deep links.
- Defer homepage journal video posters until their preview is visible. A lazy image underneath preserves a thumbnail with JavaScript disabled. Keep the existing deferred video playback and offscreen source release.
- Serve smaller self-hosted fonts, retaining Latin coverage and all characters in authored source. Original fonts remain untouched. `scripts/subset-fonts.py` verifies retained outlines, advance widths, and variation axis ranges. All layout features are retained. Repeat preparation when adding another language. Font payload falls from 253,608 to 185,332 bytes, a 26.9% reduction, without changing the current site's glyphs.

## Controlled comparison

Local production builds, Chrome, 390 × 844 viewport, new context for each sample, 100 ms network latency, 200,000 bytes/second download, and 4× CPU slowdown. Three runs per build. Values are medians. These measurements isolate application changes from public CDN variation; they are not a guarantee for every visitor.

| Measurement | Before | After |
| --- | ---: | ---: |
| Homepage page-code response completed | 2,578 ms | 958 ms |
| Primary Hanken font response completed | 1,775 ms | 1,430 ms |
| Completed transferred bytes at observation | 863,690 | 728,530 |
| Journal preview requests during initial view | 3 | 0 |
| First contentful paint | 948 ms | 1,048 ms |

The last row is slightly slower in these samples; this change does not establish an improvement in first paint. Page-code response completion is not the same as time to interactivity or completion of every image. The observation is taken 2.5 seconds after hydration and completion of the high-priority visible image. `hydratedAt` in the saved raw results is the time of that observation, not a hydration performance mark. Raw results and conditions are recorded in `loading-benchmark-2026-12-09.json`.

## Validation

- Public build prerenders 137 pages, 33 aliases, and a 404 document.
- Type checking and 29 static/SEO checks pass, including page dependency preload isolation.
- Mobile and desktop browser checks verify hero animation playback, deferred journal previews, smaller font requests, loaded About portraits, normal navigation, no overflow, and no runtime exceptions.
- Navigation tests cover intent preloading, data saver, stalled imports, missing chunks, offline recovery, storage restrictions, competing destinations, category scroll preservation, and section links. Faster hydration exposed a load-time section scroll restoration race. Section navigation now reapplies the deep link after load/pageshow; the repeated full suite verifies that recovery preserves the section destination.

These changes require a production deployment before they can improve the public site. The intermittent live delivery delays should be checked again after deployment; this investigation does not claim to have eliminated all network-level stalls.
