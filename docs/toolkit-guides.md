# Toolkit guides and case-study section links

Each of the eleven About Toolkit items links to `/about/{slug}/`. The pages describe the tool’s role, its place in the workflow, and three practical uses with links to the relevant sections of existing case studies. They use the same responsive design, prerendering, metadata, breadcrumbs, and navigation as the rest of the portfolio. They are indexed in `sitemaps/toolkit.xml`.

The owner confirmed that the listed tools were used in varying ways across the projects, with software/platform work especially connecting GitHub, HTML/CSS, Claude, and Figma through an AI-assisted SDLC. The owner also authorized reasonable process inference from the available project content. The workflow descriptions use that confirmation and the visible project decisions as their editorial basis. They do not introduce project metrics, repository histories, or implementation artifacts beyond what the owner and case narratives establish.

## Sources and maintenance

- `src/data/toolkit-index.json` preserves the Toolkit labels, icons, and two-row grouping and supplies page metadata.
- `src/data/toolkit.ts` contains the workflow descriptions and section references.
- `src/data/case-sections.json` maps stable fragment IDs to visible case-study headings across WebMD Search, Homegenius, SF Standard, WebMD Pharma, Associa, Atomic, and Digi.
- Matching headings carry their IDs in the source JSX, so direct links and navigation without JavaScript have actual targets.
- `publicHref` retains query strings and fragments while metadata continues to use canonical document URLs.
- `SectionNavigation` scrolls and focuses the destination after a lazy route mounts and on hash/history changes. The router keeps ordinary navigation’s scroll-to-top behavior.

Keep a section’s ID stable when editing its heading. If a target must change, update its case markup, section index, and tool references together. Static checks verify the links against the generated documents; browser checks cover scrolling and focus as well as URL construction.
