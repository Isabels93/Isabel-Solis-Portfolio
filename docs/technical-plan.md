# Technical improvement record

Current SEO work is documented in [SEO release notes](seo-release.md). The user subsequently authorized public crawling, nine skill pages, and 36 DFW city profiles. The earlier draft-only state described below is historical: local default builds remain draft, while the deployment workflow is now prepared for public discovery. The milestone statuses below describe prerelease work; publication was subsequently authorized on December 6, 2026. See the SEO release notes and GitHub Actions for release status.

## Starting point — December 6, 2026

- Original repository: https://github.com/Isabels93/Isabel-Solis-Portfolio.git
- Starting commit: `7e9a0d80b17780af08160c5e2da643a1b991426a`.
- Default branch: `main`; working branch: `portfolio/technical-improvements`, created from `origin/main`.
- Clean checkout before changes; no applicable `AGENTS.md` or existing README found.
- Stack: React 19.2.4, Vite 8.0.5, Tailwind 4.2.2, TypeScript 5.9.3, pnpm lockfile v9. Dependencies installed with pnpm 10 and a frozen lockfile.
- Hosting: GitHub Pages. `.github/workflows/pages.yml` deploys pushes to `main` and manual dispatches. No push, commit, PR, or deployment was performed during setup.
- Baseline build and `pnpm exec tsc --noEmit`: pass. No baseline failures. No test or lint script exists.
- This machine had no Node.js/pnpm on PATH. A checksum-verified official Node.js 22.23.5 runtime and pnpm 10.34.9 were installed under `/private/tmp/isabel-portfolio-tools`, without a global installation. For later sessions, install Node.js/pnpm normally and use the README commands.

## Confirmed findings

| Evidence | Implication / status |
| --- | --- |
| `src/lib/router.tsx` reads only the hash; `src/App.tsx` lazy-loads route components. | Replaced by real paths backed by generated static HTML in the routing milestone below. |
| `index.html` contains an empty root. The live root response also contains an empty root and generic metadata. | Original baseline finding; generated production HTML now includes the existing content. |
| `.figma/make/site.json` has `robots.index: false`; the Vite plugin generates HTML robots metadata and robots.txt from it. | The build now has an explicit draft/public policy. Draft remains the default; activation awaits owner release readiness. |
| Live root: HTTP 200, GitHub server header, `noindex, nofollow`; live robots.txt: `Disallow: /`. No `X-Robots-Tag` observed on the root response. | Handoff observations rechecked via HTTP; no Search Console coverage claim. Other response headers not audited. |
| No sitemap source or build generator exists. Assets use relative `./assets` paths. | Implemented with static pages; sitemap emits only in an explicitly public build. Relative media references are preserved via a document base. |
| SF Standard and Homegenius have visible titles and section labels represented as paragraphs. | Repaired in this milestone. |
| `.reveal` is initially transparent and depends on IntersectionObserver. | Fixed: content is visible by default; observation only starts a finite entrance animation. Missing, throwing, and silent observers are covered by browser checks. |
| `CaseStudyMedia` already implements keyboard activation, focus containment, Escape, and focus restoration. | Preserve and verify in browser; do not assume these controls are missing. |
| `AutoplayVideo` loops and retries playback; reduced-motion CSS already exists. | Added observer-failure fallback to preserve native media/posters. Pause controls and motion behavior still need the later accessibility milestone. |

## Preservation baseline

[`baseline.json`](baseline.json) records the original commit, actual route inventory, and SHA-256 hashes of every source and public file, including the résumé and all public media. Original authored strings and media references remain recoverable from that commit. The JSON records file hashes rather than duplicating narrative or assistant content. These hashes intentionally describe the starting point, not the modified source.

The route inventory includes four categories, the UX alias, eleven distinct case pages, the public assistant gate, and the current `/password` behavior. The pharma app card points at the same pharma case; Crazy 8's opens an external Figma destination. Category membership and order remain in `src/data/caseStudies.ts`.

## First completed change

Updated only `src/pages/gen/SfStandard.tsx` and `src/pages/gen/Homegenius.tsx`:

- Existing page titles are H1 elements, section titles H2 elements, and nested topic labels H3 elements.
- SF Standard: one H1, eight H2s, fourteen H3s. Homegenius: one H1, seven H2s, ten H3s.
- Metadata labels and challenge questions remain paragraphs. Repeated and misspelled authored labels are preserved for owner review.
- No text, classes, styles, media attributes, route links, ordering, or utility labels were added or changed.

Acceptance: both pages expose an ordered heading outline, retain their existing presentation rules, build successfully, and preserve all original source bytes when the changed heading tags are normalized back to paragraphs.

Validation completed:

- `pnpm build`, `pnpm exec tsc --noEmit`, and `git diff --check`: pass before/after as applicable.
- Source preservation: converting only the new H1/H2/H3 tags back to paragraph tags reproduces each original case source byte for byte. Every other source file and every public file matches the baseline SHA-256.
- Résumé SHA-256: `73b4c3a28125a3a33c9a83a201479a8bc5d705aaa8a3f812aaf97583162dc077`.
- Production CSS matches the baseline byte for byte. Built HTML still has `noindex, nofollow`; built robots.txt still disallows all crawling.
- Headless Chrome against the production preview: both cases pass at 320, 390, 768, and 1440 CSS-pixel widths. One H1 and no skipped heading levels on each; no document-level horizontal overflow observed.
- In the same browser check, replacing the headings with their original paragraph tags produces identical text, bounding rectangles, font, line height, color, and margins at all eight page/width combinations. Reduced motion was enabled and MP4/GIF requests were blocked to isolate the text/layout check; media playback was not evaluated.
- `main` and `origin/main` still point at the starting commit. All changes remain uncommitted on the feature branch.

The first milestone above covered heading semantics only. The subsequent routing milestone below adds prerendering and broader focused checks. No full accessibility conformance or performance claim is made.

## Static routing and HTML milestone — December 6, 2026

### Result

- `pnpm build` bundles the existing client and prerenders its React components, without a framework migration or new dependency. It writes 20 page documents, two alias documents, and `404.html`. The temporary server bundle stays outside `dist` and is deleted after rendering.
- Initial routing rollout retained existing names (the About/Portfolio hierarchy migration below supersedes the case-study paths): `/portfolio/`, `/portfolio/product/`, `/portfolio/figma/`, `/portfolio/brand/`, `/case/:slug/`, `/about/`, `/journal/`, `/contact/`, and `/ai/`. The root stays `/`. The handoff's `/work/` names were optional; retaining current names avoids unnecessary category or URL changes.
- `src/lib/routes.ts` supplies route inventory and metadata. Case metadata uses the existing card titles, summaries, and images verbatim. Shared summaries flagged in the editorial backlog are deliberately preserved. Other metadata comes from existing public labels and text; no professional claims were added.
- Each document includes page-specific title/description, Open Graph and social-image metadata, and a canonical URL for public pages. Client navigation updates these values too. Canonicals use the existing `https://isabelcsolis.com` host and trailing slashes. Restricted/error output has no canonical link.
- `src/lib/router.tsx` uses the History API with normal anchor hrefs; modified clicks and new tabs retain normal browser behavior. Hydration restores interactivity. Old `/#/...` bookmarks load their equivalent static documents through a small browser-side mapping. Existing UX and password aliases retain their current public-portfolio destination.
- A document base preserves the authored relative media/resume references at nested paths and when `FIGMA_PUBLIC_URL` supplies a hosting prefix. No asset bytes or content data files changed.
- `404.html` is the GitHub Pages missing-page document. Production preview mirrors file-based serving with genuine 404 responses instead of the old SPA fallback. Actual hosted responses still need release smoke checks after an authorized deployment.
- Reveal content is visible before JavaScript or observation runs. Successful observation starts the existing fade/lift treatment; reduced-motion rules disable it. Observer failures no longer unmount media or hide narrative.
- A no-script mobile navigation fallback exposes the existing navigation links. It changes only the fallback arrangement; scripted navigation retains its existing appearance. Added visible utility copy is limited to the new error page: “Page not found” and its “Portfolio” link.

### Discovery state

**Current output is draft / blocked.** `PORTFOLIO_DISCOVERY` accepts `draft` (default) or `public`; other values fail the build. Development mode is always blocked. This explicit policy overrides the imported design configuration's robots flag.

A draft build emits `noindex, nofollow` and `Disallow: /`, with no sitemap. An explicitly public production build emits indexable public metadata and a 19-page canonical sitemap, referenced from robots.txt. The assistant gate remains noindex and excluded from the sitemap, as do aliases and the 404 document. Only the existing public gate is prerendered; unlocked messages and assistant answers are absent from generated HTML.

The public/prefix build was tested locally and then replaced by a default draft build. No production settings, branch history, or live site were changed. Search Console access and actual deployed previews were not checked.

### Verification

- Default and opt-in public builds pass; `pnpm check` passes TypeScript and five focused Node tests. Tests cover metadata escaping, duplicate tag removal, raw HTML coverage for every baseline route, restricted-output exclusions, all original public-file checksums in source and output, and robots/sitemap policy agreement.
- Browser preservation: all 20 route documents match their pre-routing DOM text and media attributes. All 20 also retain their full text with JavaScript disabled; mobile primary navigation is visible and reveal content remains opaque. SHA-256 records of pre-routing rendered text/media were added to `baseline.json`.
- All 22 old bookmark forms reach the expected canonical path. Direct page opening, refresh, client links, back/forward, and metadata updates pass. Navigation away from the assistant gate recreates the correct canonical link.
- Missing normal paths, case paths, category paths, and assets return HTTP 404 in production preview. Missing documents show the dedicated error page without rewriting the requested address. No browser exceptions or hydration errors were observed in these checks.
- Hosting-prefix check: `/preview-base/` builds serve tested case/category/about/gate pages with working assets and local fonts, correct canonicals, internal and old hash links, sitemap, protected-gate exclusions, and 404 status. The sitemap has 19 entries and excludes aliases/restricted output.
- Responsive check: homepage, portfolio, SF Standard, WebMD Search, Contact, and the Ollie gate at 320, 390, 768, and 1440 CSS pixels show no document-level horizontal overflow (24 combinations).
- Keyboard checks: mobile menu opens with Enter and closes with Escape with focus restored; a WebMD Search image opens with Enter, traps Tab/Shift+Tab between viewer controls, closes with Escape, and restores image focus. Incorrect passwords still leave Ollie locked and mark the password field invalid.
- Simulated missing, throwing, and never-calling IntersectionObserver implementations leave portfolio text readable with no browser errors. A mobile no-script Brand page screenshot was also inspected.
- Browser text/layout checks used reduced motion and blocked MP4/GIF and external network requests to isolate routing and content. Media playback, actual sharing-platform previews, zoom, full assistive-technology use, and complete WCAG conformance were not audited. No performance or field-vitals claim is made.

### Remaining work

Complete headings/landmarks and informative-image alternatives across other pages; audit motion/pause controls and board keyboard equivalents; check zoom and assistive technology; measure homepage and media-heavy case performance. Revisit any field-dependent content only with accurate owner-supplied facts. Release smoke checks, Search Console, and discovery activation remain separate owner-coordinated steps.

## Technical milestone status

| Work | Acceptance check | Status / input |
| --- | --- | --- |
| Generate static HTML for all public routes using existing React components; keep optional interactions and the public assistant gate separate. | Direct requests and refreshes return the correct useful HTML; restricted content is excluded; missing paths return real 404s. | Complete locally; deployment verification awaits an authorized release. |
| Map legacy hash URLs and update internal destinations with base-aware asset paths. | Old bookmarks reach the same content; assets, back/forward, and navigation work. | Complete locally; current route names/categories retained. |
| Generate per-page metadata, canonical URLs, and sitemap from existing text. | Raw HTML identifies each case; canonicals, robots, and sitemap agree. | Complete locally. Inaccurate source summaries remain unchanged and flagged for the owner. |
| Separate production discovery from draft/restricted policy. | Public release has consistent crawl/index directives; preview and restricted output stays excluded. | Policy implemented and tested in both modes. Activation still awaits owner release readiness; current output is blocked. |
| Fix reveal fallback, then audit headings elsewhere, image alternatives, keyboard controls, and motion. | Representative pages work with keyboard and at 320, 390, 768, and 1440 CSS pixels. | Reveal fallback and focused keyboard/responsive checks complete. Full semantic, alt-text, zoom, and motion audit remains; missing diagram interpretation requires owner input. |
| Measure homepage and media-heavy case performance. | Record lab conditions/results; optimize measured bottlenecks while retaining content. | Pending routing work. No field data or valid performance score available. |
| Prepare release review. | Content/media hashes or equivalent preservation checks, raw responses, legacy routes, assets, gate, and representative browser checks pass. | No automatic publication. Recheck deployment triggers and local Git authentication before a requested push. |

## Owner editorial backlog

Keep proposed copy and project curation from the supplied handoff outside the technical implementation.

- Confirmed in source: SF Standard, pharmaceutical platform, and Associa cards share the space-tech summary; Crazy 8's links to the general Figma community. Owner must supply the correct summaries and exact resource destination.
- Changed since the review: the current Gin House card already describes the jazz club. Do not replace it with the review's older observation.
- Recheck the review's reported Classroom, TMT, Digi, Pharma, Care, and Journal copy mismatches and Homegenius/Associa captions with the owner. Preserve them until accurate corrections are supplied.
- Owner decisions: credentials, positioning, homepage restructuring, project ordering, outcomes, recent Good Sam evidence, and approved publication scope.
- Access still needed for later verification: Search Console, any existing analytics, and hosting settings not represented in the repository. Connected GitHub reports push access, but local authenticated Git push identity has not been verified because no push is requested.

## Canonical page hierarchy

About capability and toolkit guides now live at `/about/:slug/`, matching Home → About me → guide. Case studies live at `/portfolio/:slug/`, matching Home → Portfolio → case study. Portfolio category pages also include Portfolio as their breadcrumb parent. Visible breadcrumbs and schema use the same `pageBreadcrumbs()` inventory, while both desktop and mobile menus select the parent through its canonical path prefix. Skills and service-area pages retain their existing matching hierarchies.

All links, canonical metadata, and sitemap URLs use the new paths. The 28 previous guide/case-study addresses and the two existing aliases retain prerendered fallback content and redirect to their canonical destination. Inline redirects preserve search parameters and fragments, with full prerendered content remaining available at the old address when JavaScript is disabled. A meta refresh is deliberately avoided because it discards fragments. GitHub Pages serves these as static HTML redirects, not HTTP 301 responses. Historical route and media baselines remain unchanged.

## Ollie public access

Ollie’s password form, unlock requirement, and lock control have been removed. `/ai/` prerenders the welcome message and chat controls for anonymous visitors. Suggested and typed questions use the existing local answer logic. The page remains noindex and excluded from sitemaps and Markdown exports. Earlier gate-validation notes above describe the prior implementation.
