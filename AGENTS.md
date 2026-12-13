# Shared development guidance

This file applies to the whole repository. It gives contributors and coding agents a shared starting point; current user instructions take precedence. Keep durable project decisions here or in the relevant `docs/` note, rather than relying on a previous chat session.

## Collaboration

- Check the current branch, `git status`, and relevant changes before editing. Preserve another contributor’s work and unrelated untracked files. Do not assume similarly named files are disposable duplicates.
- Start new work from an up-to-date `main`, using a focused feature branch. Save existing work before switching or updating branches; do not reset or overwrite it to get a clean checkout.
- Prefer pull requests so Isabel and Michael can review changes. Explain the resulting behavior, checks performed, and remaining limitations. Keep unfinished work in issues or PR descriptions, not a growing chat transcript in this file.
- Keep changes within the requested scope. Reuse established components and the existing toolchain. Update feature notes when behavior or maintenance requirements change.

## Local setup

- Use Node.js 22.12 or newer within the 22.x line and pnpm 10, matching CI. Install with `pnpm install --frozen-lockfile`. Keep `pnpm-lock.yaml` consistent with intentional dependency changes.
- `pnpm dev` starts the editable site at `http://localhost:8443/`. `pnpm preview` serves the existing `dist/` build on the same port. Use `PORT=8444 pnpm preview` when development is already running.
- Preserve an active local preview when possible. Do not stop someone’s server to run checks; browser tests use their own ports. A connection-refused error usually means the server needs starting, rather than a page-code change.
- Use project scripts and locally installed tools. Do not put a contributor’s machine-specific paths, temporary binaries, credentials, or local process IDs into repository instructions or scripts.

## Architecture and sources

The site uses React, TypeScript, Vite, Tailwind CSS, and authored CSS. GitHub Pages serves prerendered HTML; React hydrates it for interaction. Ollie’s AI API is a separate Cloudflare Worker. Preserve this hosting arrangement unless a migration is requested.

| Responsibility | Source |
| --- | --- |
| Route selection and lazy page modules | `src/App.tsx` |
| Public routes, aliases, canonical URLs, and structured data | `src/lib/routes.ts` |
| Page-specific search metadata | `src/data/seo-metadata.json` |
| Portfolio categories, ordering, cards, and destinations | `src/data/caseStudies.ts`, `src/pages/Portfolio.tsx` |
| Case-study section anchors and cross-domain examples | `src/data/case-sections.json`, `src/data/case-domain-transfer/` |
| AI case narratives and shared case-study layout | `src/data/ai-cases/`, `src/components/DevelopmentCaseStudy.tsx` |
| Homepage board and shared hero patterns | `src/components/home/`, `src/components/InteractiveDotPattern.tsx`, `src/components/ui.tsx` |
| Chat UI, conversation lifecycle, and browser API client | `src/components/OllieChatPanel.tsx`, `src/components/OllieChatProvider.tsx`, `src/lib/ollie-api.ts` |
| Worker, prompt, and persistent budget ledger | `cloudflare/ollie/` |
| Public HTML/Markdown and knowledge generation | `scripts/prerender.mjs`, `scripts/html.mjs`, `scripts/build-ollie-knowledge.mjs` |

- Edit source files, including existing authored pages under `src/pages/gen/`; do not hand-edit `dist/`, `.prerender/`, or generated `cloudflare/ollie/knowledge.json`.
- Register a new page in routing, metadata, and relevant indexes. For case studies, register stable section anchors and domain-transfer content. Preserve old URLs, query strings, and fragments when introducing aliases.
- Keep portfolio copy grounded in documented work. Do not invent research, metrics, employment, or production capabilities. My Garage uses fictional data and simulated services; proposed improvements must remain distinguishable from shipped behavior.

## Interface conventions

- Use shared navigation, cards, media, case-study headings, and layout components. Preserve the requested category and card order across desktop tabs and the mobile picker.
- Use `.section-shell`, `.hero-frame`, and the shared width/gutter variables in `src/index.css`. Avoid independent page widths that break alignment. Use `rem` for design dimensions; use `src/lib/layout.ts` when JavaScript must match the scaled layout.
- Major page and section headings use `.site-display-title` and the shared responsive size in `src/index.css`; see `docs/typography.md`. Keep card, demo, toolbar, and Ask Ollie headings at their intentional smaller sizes.
- Account for the space remaining beside an open Ollie panel, not just the viewport width. Review narrow layouts and keyboard focus as well as wide screenshots.
- Preserve readable prerendered content, visible focus states, reduced-motion behavior, and usable error states. Keep media dimensions reserved and use established visibility-aware loading patterns.
- Prioritize image clarity over transfer savings. Review optimized screenshots and animations at their displayed size and high pixel density; preserve readable text, sharp details, and larger case-study assets. Do not accept visibly blurry media just to reduce file size.
- Decorative hero layers must not intercept links, controls, or homepage board dragging, drawing, and text entry. Keep dot movement bounded by its shared source constant, retain its viewport anchor, and stop animation when settled, offscreen, or hidden. Respect reduced-motion and touch input.

- The Home logo artwork intentionally spins on hover as a special brand interaction. Preserve that exception while honoring reduced motion; keep the surrounding button and other navigation items stable.
- Preserve the original top-navigation selected states: the surrounding outline on desktop and surrounding shadow on mobile. Do not introduce a selected underline or bottom border. Back to top and the homepage quote chevrons use the primary filled icon style. Back to top stays at the bottom left; the Ask Ollie launcher stays at the bottom right, without stacking.
- Shared site controls opt into `.site-button`, `.site-icon-control`, `.site-nav-control`, `.site-pagination-button`, or `.site-choice`, using the `--control-*` tokens in `src/index.css`. Scope new control rules explicitly; see `docs/button-consistency-audit.md`.
- The homepage drawing/post-it toolbar is an intentional FigJam-style interface. Preserve its appearance, sizing, colors, interaction states, and behavior during UI consistency work; exclude it from shared button rules and broad overrides.
- Ask Ollie intentionally has a distinct UI. Preserve its current plum surfaces, lavender accents, purple user messages, text colors, chrome avatar, and pulse colors. Sizing, spacing, and interaction-state refinements may be made within that design; keep New chat container-free.

## Validation

Use checks appropriate to the change. For code, routes, or content, build public output before running static checks:

```sh
PORTFOLIO_DISCOVERY=public VITE_OLLIE_API_URL= pnpm build
pnpm check
```

The current knowledge builder needs public Markdown exports, so use the explicit public build above for validation. A local public build does not publish anything. Plain `vite build` omits prerendering and knowledge generation.

- For UI, navigation, responsive layout, or motion changes, run `pnpm check:navigation` against that build. It tests the local guide deterministically; do not point routine navigation tests at the paid production API.
- For Ollie behavior, knowledge selection, or spending controls, also run `pnpm check:ollie` and `node --test scripts/ollie-api.browser.mjs`. Those tests use controlled responses, not paid model calls.
- Browser checks use installed Google Chrome on macOS. Elsewhere install Chromium with `pnpm exec playwright-core install chromium`, or use `CHROME_PATH` for an existing executable.
- For documentation-only changes, check the changed text, paths, and links; an application rebuild is unnecessary. Do not run the repository-wide formatter for an unrelated small edit.
- Report checks accurately. A successful build does not establish live behavior, answer quality, or formal accessibility conformance. Do not disable or weaken a failing check just to release.

## Publishing and Ollie operations

- Pushing or merging to `main` triggers `.github/workflows/pages.yml` and can publish production. Local preview and documentation work should not deploy as a side effect.
- When publishing is requested, complete the scoped release, wait for successful CI/deployment, and verify the changed behavior at `https://isabelcsolis.com/`. Do not report a push alone as a verified deployment.
- Keep deployment monitoring economical. If GitHub publishing stalls or needs repeated checks or retries, pause, explain the blocker, and ask Michael whether to continue before spending more Codex usage. Do not automatically keep polling or restart the release.
- CI checks the local-guide build, runs the mocked AI integration check, then builds production with Ollie connected. Preserve that separation so automated checks stay deterministic and do not consume API credits.
- Local site work requires no OpenAI key: an empty `VITE_OLLIE_API_URL` uses the local guide. The production Worker intentionally rejects localhost origins. For local AI testing, follow `docs/ollie-cloudflare-setup.md` and the local Worker configuration.
- Keep credentials in ignored local configuration or the service’s encrypted secrets. Never put model keys in `VITE_` variables, browser code, committed files, command output, or chat. A public Worker URL is not a credential.
- Keep existing spending limits and the persistent budget ledger intact. Do not rename the Worker, binding, Durable Object class, or named budget object to reset counters. Review live settings before deploying a Worker configuration that could overwrite dashboard changes.
- Public content changes require refreshed bundled knowledge: build public pages, then redeploy the Worker, or use the optional configured Worker deployment job. A site-only CSS or interaction change does not need a Worker deployment when its evidence text is unchanged.
- For an AI service change, distinguish configuration readiness from a successful model reply. Keep automated tests mocked; use a small live trial when needed for an authorized release.

## Further context

Start with `README.md` for setup, then read only the notes relevant to the task:

- `docs/artificial-intelligence-cases.md`: AI collection, narrative sources, and thumbnail provenance.
- `docs/ask-ollie-panel.md`: panel behavior and conversation states.
- `docs/ollie-cloudflare-setup.md`: secrets, deployment, knowledge refreshes, and spending controls.
- `docs/navigation-reliability.md`: navigation recovery and browser checks.
- `docs/ai-readability.md` and `docs/seo-release.md`: public Markdown, metadata, and crawl policy.
- `docs/baseline.json` and `docs/resume-update.json`: preservation evidence and the authorized résumé replacement.

Some historical notes and README inventories contain older page/test counts. Verify current facts in source, package scripts, build output, and CI rather than treating those counts as fixed requirements. Update relevant guidance when the implementation changes.
