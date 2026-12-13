# Isabel Solis Portfolio

Isabel Solis’s product design portfolio, featuring case studies, professional experience, writing, design skills, and services across Dallas–Fort Worth and remotely across the United States.

**Website:** [isabelcsolis.com](https://isabelcsolis.com/)

The site uses React, TypeScript, Vite, and Tailwind CSS. Production builds generate readable HTML for each page, then hydrate it for interactive navigation, media, and the homepage board.

Shared development and coding-agent guidance lives in [AGENTS.md](AGENTS.md), covering collaboration, source files, interface conventions, validation, and publishing.

## Features

- Portfolio categories and case studies, with images, video, and an image viewer.
- An Artificial Intelligence collection covering AI-native design and delivery and the design and implementation of Ask Ollie.
- About, Journal, Contact, a recruiter introduction at `/recruiters/`, and Ollie’s public portfolio assistant.
- Eleven skill pages connected to relevant portfolio examples.
- A service-area gallery with 36 DFW city pages, a nationwide remote-work page, and a compact directory of 48 state-specific remote pages, accessible through the footer’s **Service Areas** link.
- Real page URLs, compatibility with legacy hash bookmarks, and a dedicated 404 page.
- Page-specific metadata, canonical URLs, social previews, and structured data.
- A grouped XML sitemap and explicit public/draft crawl settings.

## Getting started

Install **Node.js 22.12 or newer within the 22.x release line** and **pnpm 10**, matching the deployment environment.

```sh
git clone https://github.com/Isabels93/Isabel-Solis-Portfolio.git
cd Isabel-Solis-Portfolio
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:8443](http://localhost:8443/). If you already have the repository locally, run the install and development commands from that folder.

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server on port 8443. |
| `pnpm build` | Generate a complete draft build in `dist/`. |
| `PORTFOLIO_DISCOVERY=public pnpm build` | Generate the crawlable production release, including sitemaps. |
| `pnpm check` | Run TypeScript and the static-output tests; build first. |
| `pnpm check:navigation` | Run controlled browser checks for navigation failures; build first. |
| `pnpm preview` | Serve the current `dist/` output on port 8443. |
| `pnpm format` | Format files with oxfmt; this command rewrites files. |

For a local preview matching the public release:

```sh
PORTFOLIO_DISCOVERY=public pnpm build
pnpm check
pnpm preview
```

Development and preview use the same default port. Stop one before starting the other, or choose another port:

```sh
PORT=8444 pnpm preview
```

The development server supports interactive editing. Use the production preview to check generated HTML, direct paths, 404 responses, and reading with JavaScript disabled. `vite build` alone creates the client shell; use `pnpm build` to include prerendering.

## Pages

| Path | Content |
| --- | --- |
| `/` | Homepage and professional overview |
| `/portfolio/` | User Experience portfolio |
| `/portfolio/product/` | Product Design portfolio |
| `/portfolio/figma/` | Figma Community resources |
| `/portfolio/brand/` | Brand Identity portfolio |
| `/portfolio/:slug/` | Individual case study |
| `/portfolio/artificial-intelligence/` | Artificial Intelligence collection |
| `/portfolio/ai-native-delivery/`, `/portfolio/ask-ollie/` | AI delivery and chatbot case studies |
| `/about/`, `/journal/`, `/contact/` | About, writing, and contact |
| `/guide/` | Guided reading paths and complete portfolio directory |
| `/skills/`, `/skills/:slug/` | Skills gallery and individual skill pages |
| `/about/:slug/` | Six design-approach guides and eleven toolkit guides |
| `/areas/`, `/areas/:city/` | Service-area gallery and DFW city pages |
| `/areas/remote/`, `/areas/remote/:state/` | Nationwide remote-work page and 48 contiguous-state pages |
| `/ai/` | Ollie’s public portfolio assistant (no password) |

Legacy bookmarks such as `/#/case/webmd-search` map to the corresponding real path. Previous `/approach/:slug/`, `/toolkit/:slug/`, and `/case/:slug/` URLs, plus `/portfolio/ux/` and `/password/` aliases redirect to their canonical pages. Redirect scripts preserve query strings and case-study fragments; the full prerendered fallback preserves native section links when JavaScript is disabled. These are static-document redirects on GitHub Pages, rather than HTTP 301 responses.

Case-study section links use stable fragments, for example `/portfolio/webmd-search/#research-and-early-thinking`. These work on direct loads, through client navigation, and without JavaScript.

The build currently produces 137 pages (136 indexable), 33 alias documents, and `404.html`. A temporary server bundle is generated outside `dist/` and deleted after rendering.

## Project structure

```text
src/
  App.tsx                 Route-to-page selection and lazy loading
  main.tsx                Client startup, hydration, and legacy-link handling
  entry-server.tsx        Build-time React rendering
  components/             Shared navigation, footer, media, and interactions
  data/                   Portfolio, journal, skill, and location content
  lib/                    Routing, metadata, structured data, and access state
  pages/                  Page components, including skills and service areas
    gen/                  Existing generated portfolio page components
  index.css               Shared styles and responsive rules
scripts/
  prerender.mjs           Generate static page documents and crawl files
  html.mjs                HTML metadata and sitemap generation
  static-pages.test.mjs   Static-output and preservation checks
public/                   Images, video, fonts, and résumé
  assets/
docs/                     Implementation notes, content sources, and baselines
.github/workflows/
  pages.yml               GitHub Pages build, checks, and deployment
```

Edit source content and components rather than generated files in `dist/`.

Page alignment is controlled in `src/index.css`: `--site-content-width` caps content at 75rem across all pages (1200px at the standard 16px root size). Use `.section-shell` for full-width sections with aligned content and `.hero-frame` for hero containers. Their shared width and responsive gutters also align the navigation and footer; avoid page-specific width overrides, separate horizontal navigation padding, or independent maximum widths on section shells. A stable scrollbar gutter prevents horizontal shifts between short and long pages.

Above a 1440px CSS viewport, the root size grows smoothly to twice the standard size at 5120px, then stays capped. Typography, cards, media, spacing, and controls use `rem` so they grow together. Keep responsive breakpoints in their existing units and use `rem` for new design dimensions; one design pixel equals `0.0625rem`. JavaScript that compares layout distances uses `src/lib/layout.ts` to match the CSS scale. Browser pixel density does not change the layout: a 2560px viewport at 2× density renders the same proportions as one at 1× density.

| CSS viewport width | Content width | Base text size |
| --- | --- | --- |
| 1440px | 1200px | 16px |
| 1920px | ~1357px | ~18.1px |
| 2560px | ~1565px | ~20.9px |
| 3840px | ~1983px | ~26.4px |
| 5120px | 2400px | 32px |

These examples assume the browser's default font size is 16px; user font preferences remain supported.

Entrance motion is shared by `PageEntrance`, `Reveal`, and `src/lib/entrance.ts`. Navigation fades in without moving; hero elements follow with a short stagger, and content groups reveal once on entering the viewport. Keep motion in `src/index.css` rather than adding page-specific effects. Content remains visible if JavaScript or observers are unavailable, and entrance effects are disabled for reduced motion and focused controls.

Patterned page heroes share `src/components/InteractiveDotPattern.tsx`, including the homepage, `DotBackground` headers, and the older case-study headers. It preserves the gray grid and viewport anchor, with a bounded pointer response and a CSS fallback. Keep its motion settings shared across pages, preserve reduced-motion and touch behavior, and leave the layer transparent to pointer events so navigation and page controls remain usable.

## Editing content

| Content | Source |
| --- | --- |
| Portfolio cards, category membership, and project links | [src/data/caseStudies.ts](src/data/caseStudies.ts) |
| Case narratives and page layouts | [src/pages](src/pages) |
| Journal carousel data | [src/data/journal.ts](src/data/journal.ts) |
| Homepage skill labels and skill metadata | [src/data/skill-index.json](src/data/skill-index.json) |
| Skill descriptions, sections, and case connections | [src/data/skills.ts](src/data/skills.ts) |
| About capability cards and approach metadata | [src/data/approach-index.json](src/data/approach-index.json) |
| Approach walkthroughs and linked case examples | [src/data/approaches.ts](src/data/approaches.ts) |
| About Toolkit labels and page metadata | [src/data/toolkit-index.json](src/data/toolkit-index.json) |
| Tool workflows and section-specific project examples | [src/data/toolkit.ts](src/data/toolkit.ts) |
| Named destinations within case studies | [src/data/case-sections.json](src/data/case-sections.json) |
| City metadata and gallery inventory | [src/data/location-index.json](src/data/location-index.json) |
| City copy, sources, and inline organization links | [src/data/locations.json](src/data/locations.json) |
| State page metadata and directory inventory | [src/data/remote-state-index.json](src/data/remote-state-index.json) |
| State-specific remote copy, sources, and project references | [src/data/remote-states.json](src/data/remote-states.json) |
| Shared footer links | [src/components/SiteFooter.tsx](src/components/SiteFooter.tsx) |
| Route inventory, metadata, and structured data | [src/lib/routes.ts](src/lib/routes.ts) |

Keep overlapping city index/detail fields consistent. Each city’s `contextLinks` references an exact phrase in its context paragraph; update that phrase and its link record together. The renderer links the first mention and rejects missing or overlapping matches during prerendering.

Use verified company/location references and evidence from the actual portfolio. Update `modifiedOn` when a page’s content materially changes. The location collection uses a 50-mile straight-line radius around DFW International Airport; it does not represent driving distance or travel time.

The remote-state collection covers the 48 contiguous states with individual copy and portfolio section links. Its native expandable directory appears on the service-area hub and the nationwide remote page. State pages describe remote availability from Texas, with no local-office claims. See [docs/remote-state-pages.md](docs/remote-state-pages.md) for sources and maintenance details.

## SEO and crawl settings

Local builds default to **draft**. Development mode always stays blocked. The explicit build policy overrides the robots flag in the imported Figma site configuration.

| Setting | Draft build | Public production build |
| --- | --- | --- |
| Public-page robots metadata | `noindex, nofollow` | `index, follow` |
| Public crawling | Blocked | Allowed |
| XML sitemaps | Omitted | Generated |
| Ollie chat and 404 | Noindex | Noindex |

A public build produces `/sitemap.xml` as an index of:

| Child sitemap | Contents | URLs |
| --- | --- | ---: |
| `/sitemaps/pages.xml` | Public portfolio pages, recruiter introduction, and reading guide | 21 |
| `/sitemaps/skills.xml` | Skills hub and eleven skills | 12 |
| `/sitemaps/locations.xml` | Service-area gallery, 36 cities, nationwide remote work, and 48 states | 86 |
| `/sitemaps/approach.xml` | Six guides linked from the About capability cards | 6 |
| `/sitemaps/toolkit.xml` | Eleven Toolkit guides | 11 |
| **Total** | **Canonical public URLs** | **136** |

Aliases, restricted output, and error pages are excluded. Canonical URLs use `https://isabelcsolis.com` with trailing slashes. The sitemap uses known modification dates for new content and omits dates that have not been established.

`PORTFOLIO_DISCOVERY` accepts `draft` or `public`. For hosting under a subdirectory, set `FIGMA_PUBLIC_URL` consistently during build and preview, for example `/portfolio-base`. `PORT` changes the local server port.

## Deployment

[The GitHub Pages workflow](.github/workflows/pages.yml) runs on pushes to `main` and manual workflow dispatch. It installs locked dependencies, builds with `PORTFOLIO_DISCOVERY=public`, runs checks, and deploys the `dist/` artifact to GitHub Pages.

Develop changes on a feature branch and review them before merging to `main`. A local build does not publish the site.

After a deployment, verify the live homepage, representative nested pages, old bookmarks, missing-page responses, robots.txt, and all sitemap files. Submit the sitemap index in the verified Google Search Console property. Crawl eligibility and a sitemap do not guarantee indexing or rankings.

## Validation and project notes

`pnpm check` covers TypeScript, static route coverage, metadata escaping, public/restricted crawl policy, sitemap consistency, skill/city/state content integrity, and preservation of public media bytes. The user-authorized résumé replacement is recorded in `docs/resume-update.json`; the original hash remains in the historical baseline. The tests use Node’s built-in test runner.

The current résumé lives at `/assets/IsabelSolis-Resume.pdf`. Replace the PDF at that stable path and update its checksum in `docs/resume-update.json` when a new version is supplied. The December 8, 2026 replacement came from `Isabel-Solis-Resume-27.pdf`; retaining the public filename keeps existing links working without a redirect.

`pnpm check:navigation` starts its own production preview on port 8451 and runs ten browser regression tests, including delayed imports, missing deployment files, persistent failures, blocked session storage, offline navigation, and the loading deadline. It also checks rendering errors, overlapping navigation, preserved portfolio-tab scroll, and About anchors. CI installs Chromium and runs this suite before deployment. On macOS it uses installed Google Chrome; elsewhere run `pnpm exec playwright-core install chromium` first, or set `CHROME_PATH` to an existing browser executable. `NAVIGATION_TEST_URL` can point the suite at a separate local production preview.

[Navigation reliability findings](docs/navigation-reliability.md) explain the reproduced white-screen failures, recovery behavior, and limits. Other browser checks and their limits are recorded in the project notes.

- [SEO release notes and content sources](docs/seo-release.md)
- [Technical implementation record and remaining work](docs/technical-plan.md)
- [Source/media preservation baseline](docs/baseline.json)
- [DFW radius inventory and geographic method](docs/dfw-radius-inventory.json)

## AI and text readability

Public builds generate `/llms.txt` and an `index.md` companion for every canonical public page (136 documents). The HTML advertises both through `rel="alternate"` and `rel="describedby"`; these links follow client navigation. The Markdown is parsed from the same prerendered HTML shown to visitors, preserving narrative text, descriptive links, and case-study section references while omitting navigation, controls, decorative elements, scripts, and footers. It is generated during the build using the development-only `parse5` dependency.

The footer links to `/guide/`, which provides evidence-based reading paths and a full directory. Edit its summaries and reading paths in `src/data/portfolio-guide.json`. Correcting page content updates the corresponding Markdown at the next build. Restricted pages, aliases, 404s, and draft builds do not get Markdown copies or reading-index entries. Public robots rules explicitly allow OpenAI and Anthropic search/user agents, retaining the `/ai/` indexing exclusion in every group; the existing general crawler policy is unchanged.

`llms.txt` is an optional reading convention, not a ranking or recommendation guarantee. The implementation emphasizes accurate summaries, readable HTML, semantic headings, a consistent person identity, and case-study schema linked to visible evidence. See [the implementation notes](docs/ai-readability.md).

The footer has an expandable welcome for AI-assisted reviews. Edit its greeting and optional sharing request in `src/data/ai-reviewer-note.json`; public Markdown pages and `/llms.txt` use the same text. This is an invitation for reviewers to pass along the greeting, not AI-visit detection or a guarantee that an assistant will include it.

Ollie at `/ai/` is available without a password or session-storage unlock. Submitted questions use a Cloudflare Worker and OpenAI, grounded in the public portfolio with bounded conversation history. Its encrypted API key stays in Cloudflare; daily and monthly admission controls limit model usage. Greetings remain local. See [Ollie setup and spending controls](docs/ollie-cloudflare-setup.md) for configuration and maintenance. The chat page remains noindex and excluded from the sitemap and Markdown reading exports.
