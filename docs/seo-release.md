# SEO landing pages and crawl-ready release

Publication was explicitly authorized by the user on December 6, 2026. The local/unpublished statuses in the milestone records below describe the work before that authorization. The GitHub Pages workflow builds and checks the public release before deployment; GitHub Actions is the source of truth for deployment status.

## Scope authorized December 6, 2026

The user requested public crawling, a stronger sitemap, one page for each existing homepage skill, and DFW service-area pages without main-navigation additions. They selected DFW International Airport as the center and capped the first location collection at 30–40 cities with substantial business/corporate activity. This release contains **36 city profiles**, **nine skill pages**, and **two browseable hubs**.

This authorization supersedes the earlier instruction to hold production discovery disabled. Existing portfolio narratives, copied summaries, project ordering, and résumé remain outside the editorial changes. The homepage's existing skill labels now link to their respective pages; their text and order stay the same. Primary navigation has no new items. In a subsequent request, the user authorized a footer link to the city gallery: Service Areas now sits between Projects and Contact.

The existing `/areas/` hub is the gallery: it displays all 36 city profiles as cards grouped by region. It is included in the locations sitemap, has a self-referencing canonical, and includes CollectionPage/ItemList structured data describing its city links.

## Publishing configuration

- The GitHub Pages build step now sets `PORTFOLIO_DISCOVERY: public` and runs `pnpm check` before artifact upload.
- A release build emits `index, follow` on public documents, robots.txt with public crawling allowed, and an absolute sitemap reference. The assistant gate and missing-page output remain noindex. No protected answers are prerendered.
- Local development and default builds remain draft/noindex. To reproduce release output locally: `PORTFOLIO_DISCOVERY=public pnpm build`, then `pnpm check` and `pnpm preview`.
- This work has not pushed, merged, or deployed anything. The live site retains its previous controls until a release is actually published.

## Sitemap structure

`/sitemap.xml` is a sitemap index with three child sitemaps:

| File | Contents | URLs |
| --- | --- | ---: |
| `/sitemaps/pages.xml` | Existing canonical public pages | 19 |
| `/sitemaps/skills.xml` | Skills hub plus nine skills | 10 |
| `/sitemaps/locations.xml` | DFW areas hub plus 36 city profiles | 37 |
| Total | Canonical, indexable documents | 66 |

The assistant gate, password/UX aliases, 404, external articles, and noncanonical variants are excluded. URLs are absolute HTTPS on the existing canonical host, with consistent trailing slashes. The 47 new documents carry their actual content-creation date, December 6, 2026, as `lastmod`; dates are omitted for older pages whose substantive modification dates have not been established. Priorities are not invented. Update a page's `modifiedOn` only when its content materially changes. The generated documents, canonical links, and sitemap share the same route inventory.

A sitemap is a discovery aid, not an indexing or ranking guarantee. Google documents sitemap indexing and canonical URL requirements at https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap.

## Skills and content sources

`src/data/skill-index.json` holds public labels/metadata; `src/data/skills.ts` holds the new service copy and project connections. The new pages cover Product Design, UX Research, AI, Design Ops, Service Design, HTML/CSS, Design Systems, UI Design, and Custom Figma Plugins.

Copy draws on the existing About page, the employer summaries, project narratives, and public journal references. It does not invent conversion improvements, client engagements, measured outcomes, AI-built client projects, or additional credentials. AI-related writing is connected to the existing ChatGPT workshop article; Digi is presented as separate tool-building evidence.

## Location selection and evidence

`docs/dfw-radius-inventory.json` records the FAA airport reference point, the airport's published ZIP 75261, Census 2025 Texas incorporated-place internal points, the great-circle calculation convention, and the 192-place candidate list. The released subset is curated for corporate and business relevance; it is not represented as an official ranking of the 36 largest economies.

All 36 selected place points fall within 50 miles of the airport reference point; the farthest is approximately 43.4 miles away. These are straight-line distances, not driving distances, municipal boundary-intersection tests, or commute-time commitments. The pages offer willingness to commute with workplace and schedule agreed directly.

`src/data/location-index.json` supplies metadata and route labels. `src/data/locations.json` holds each city's business context, distinct product-design discussion and starting question, selected skills/cases, coordinates, and source links. Each page cites its local references and discloses that reporting periods can predate the research date.

The sources distinguish corporate headquarters, regional campuses, brand headquarters, and operating facilities. In particular, Westlake's page covers Schwab, Fidelity's North Texas campus, and Deloitte University; Plano covers Toyota, regional financial operations, and KFC's brand-headquarters presence. Las Colinas is included within Irving instead of receiving a duplicate city page. Employer mentions are local context and do not suggest those companies hired or endorsed Isabel.

### Released places

- Dallas & northern business centers: Dallas, Plano, Frisco, McKinney, Richardson, Addison, Carrollton, Farmers Branch, Allen.
- Fort Worth & western business centers: Fort Worth, Weatherford.
- Mid-Cities & airport corridor: Arlington, Irving, Coppell, Grapevine, Southlake, Westlake, Roanoke, Grand Prairie, Keller, Euless, Bedford, Hurst, North Richland Hills.
- Northern corridor: Denton, Lewisville, Flower Mound, The Colony.
- Eastern business centers: Garland, Mesquite, Rockwall, Wylie.
- Southern business centers: Mansfield, Burleson, Midlothian, Waxahachie.

## Validation and practical limits

- Both the default draft build and opt-in public build pass TypeScript and all nine focused Node tests. Final local output is the public variant.
- XML parsing confirms 66 URLs across three child sitemaps. Tests read every listed document and verify its self-referencing canonical and index directive. Dates are supplied only for the new content whose authoring date is known.
- All 47 new routes load successfully with JavaScript enabled and disabled. Browser checks confirmed one H1 per new page, unique titles, canonical metadata, JSON-LD, and visible no-script navigation.
- All 62 distinct internal destinations collected from the new pages resolve. Unknown city paths return HTTP 404. Client navigation and schema updates work without hydration errors.
- Representative skill/city/hub pages pass 28 page/width combinations at 320, 390, 768, and 1440 CSS pixels without document-level horizontal overflow. Desktop Westlake and mobile Product Design screenshots were visually inspected.
- Before the subsequently authorized footer addition, all 20 original route bodies retained their exact baseline DOM text and media attributes. The intentional new shared-footer text is “Service Areas”. The homepage also passes four viewport widths after its existing skill labels became links. Public media and résumé checksums match in both source and built output.
- The public `/skills/ai/` page stays indexable while the separate `/ai/` password gate stays noindex, without a canonical or Service schema. That distinction is checked in raw output and browser navigation.
- No original case facts, testimonials, credentials, media, résumé, case/category order, or navigation labels were rewritten. Earlier heading/routing changes remain on the same local branch.
- Browser checks used reduced motion and blocked external requests and MP4/GIF playback. They do not constitute a field performance study, assistive-technology conformance assessment, or sharing-platform preview audit.

Google's doorway guidance informed the architecture: pages have distinct local context and practical design discussions, and are browseable through normal body links instead of being an orphaned set of city-name substitutions. This does not promise indexing or rankings. Reference: https://developers.google.com/search/docs/essentials/spam-policies#doorway-abuse.

## Maintenance and release follow-through

1. Review the new first-person service copy and selected case connections as ordinary portfolio content. The 36 city pages describe service coverage and willingness to commute, not 36 physical offices or existing local client engagements.
2. When editing skill metadata, use `skill-index.json`; the detail copy in `skills.ts` uses that index. For cities, keep overlapping index/detail fields consistent; tests catch drift. Keep employer facts and source links current, and update the affected page's `modifiedOn` when its content changes materially.
3. Publish through the existing feature-branch review workflow when requested. No push, commit, merge, or deployment was performed here. Before a push, recheck the authenticated Git account and deployment triggers.
4. After deployment, verify the actual host's robots.txt, sitemap index and child files, representative page responses, missing-page status, and response headers. Submit `https://isabelcsolis.com/sitemap.xml` in the owner's verified Google Search Console property and optionally Bing Webmaster Tools. Account access was not available for submission in this session.
5. Existing card/case copy discrepancies remain in the owner's editorial backlog. A complete headings/landmarks, informative-image, motion, and performance audit remains separate work; this change does not claim to finish every SEO or accessibility concern.

## City-gallery footer follow-up

The footer now links to `/areas/` between Projects and Contact. Browser verification passed the link order and navigation, all 36 gallery cards, its locations-sitemap entry, canonical/index directives, CollectionPage and 36-entry ItemList data, and 320/390/768/1440-pixel layouts. Build, TypeScript, and all nine existing tests pass. This change remains local and unpublished.

## Inline organization links

Added 95 contextual first-mention links across all 36 service-area pages. `locations.json` now has a `contextLinks` list per city containing the exact display text and official destination. `Locations.tsx` renders those as ordinary HTTPS anchors in initial HTML, with visible underlines, preserving each paragraph's wording. The existing case-study, skills, contact, and reference links remain in place. These unpaid editorial links use normal followable anchors.

Destination research favors official campus/location pages, company profiles, and the relevant announcement. Examples include Toyota Financial Services' Frisco expansion, PGA Frisco, Fidelity's Westlake location, Deloitte University, Kubota's Grapevine headquarters, and Primark's Hurst store. Google's Texas data-center page and Experian's company profile replaced outdated candidate paths discovered during checking. D.R. Horton's headquarters FAQ and Mouser's company profile provide more relevant destinations than general retail pages.

A direct HTTP audit checked 68 distinct new destination candidates before corrections; 50 returned HTTP 200, including a Mouser anti-bot response. Several official sites rejected automated requests with 403/429, or could not be fetched through the system TLS client; official search results and source pages were used to confirm those destinations. The audit is not a claim that every external site will respond to every visitor or automated client indefinitely.

Build, TypeScript, and the nine existing checks pass. Browser verification covered all 95 inline anchors in all 36 pages with JavaScript disabled, unchanged context text, followable link markup, no hydration errors, and 16 responsive page/width combinations. Link-only refinements after that pass were checked against official pages and the rebuilt HTML. Changes remain local and unpublished.

When editing a company's name in the context paragraph, update its matching `contextLinks` text too. The renderer checks missing or overlapping matches during prerendering rather than silently producing the wrong link. External destinations should be revisited periodically as companies reorganize their sites.
