# Remote design pages by state

This collection covers the 48 contiguous US states. It excludes Alaska, Hawaii, Washington, DC, and US territories from this directory. Isabel's base remains Dallas–Fort Worth, Texas; these pages describe remote availability for teams in each state.

## Content and URLs

- Full authored copy: `src/data/remote-states.json`.
- Lightweight route/directory metadata: `src/data/remote-state-index.json`.
- Page template: `src/pages/RemoteState.tsx`, loaded separately from the homepage and local area pages.
- URLs: `/areas/remote/{state-slug}/`. Visible and structured breadcrumbs follow Home / Service areas / Remote work / State.
- Compact directory: `src/components/RemoteStateDirectory.tsx`, on `/areas/` and `/areas/remote/`. Native details keep all links in the initial HTML while the directory is collapsed by default.

Every state has its own introduction, design question, collaboration paragraph, and explanation of two relevant case-study sections. Examples describe Isabel's portfolio and the work she could bring to a prospective team. They do not claim local offices, clients, completed projects in each state, or sector-specific credentials that are absent from the portfolio. Existing professional and industry experience is retained.

## Research

State investment profiles were checked on December 8, 2026 using the US Department of Commerce's [SelectUSA state fact sheets](https://www.trade.gov/selectusa-state-fact-sheets). Each state's exact PDF source URL is stored with its content and linked on the page. The selected sectors were verified against that PDF. The profiles concern foreign investment; the pages do not describe them as rankings of the whole state economy or infer current hiring activity from them. Reporting periods are provided in the source PDFs.

## Discovery and validation

Routes include individual titles/descriptions, canonical URLs, social cards, modification dates, Service and State coverage data, Person data retaining the Texas base, and matching BreadcrumbList data. The service-area sitemap and AI-readable exports are generated from the existing public route registry. Directory ItemList data covers all 48 links.

Checks cover exact state coverage, distinct authored sections, all page documents and their indexability, canonical URLs, contact links, real case-study anchors, skills links, structured coverage, collapsed directories, sitemaps, and readable Markdown exports. Keep both data files in sync when editing state names, descriptions, or slugs.
