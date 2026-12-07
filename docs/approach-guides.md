# About capability guides

The six “What I Bring to the Table” cards link to `/about/{slug}/`. Card labels and descriptions stay in `src/data/approach-index.json`; the walkthroughs are in `src/data/approaches.ts`. These are linked process guides, with case references beside the relevant steps. They use the shared navigation, footer, entrance effects, responsive dimensions, prerendering, metadata, and sitemap system.

| Guide | Evidence used from existing case narratives |
| --- | --- |
| Product strategy | Homegenius: preference gathering and agent handoff; WebMD Search: hierarchy and discovery; SF Standard: prioritizing reading and discovery in a concept. |
| UX research | Homegenius: secondary research and competitive analysis; WebMD Search: task-based desktop/mobile usability testing; pharmaceutical work: synthesis of research themes. |
| Interaction design | Homegenius: focused questions and returning-user context; Digi: compact plugin hierarchy; WebMD Search: filters and unsuccessful queries; pharmaceutical work: desktop/mobile hierarchy. |
| Systems thinking | Homegenius: connected journey; Atomic: component relationships and documentation; pharmaceutical work: related information and tools; Associa: continuity between digital content and print. |
| Collaboration | Associa: stakeholder input and review sequence; WebMD Search: Product, Engineering, and Editorial collaboration; Atomic: reusable documentation. |
| Prototyping + AI | Homegenius: guided-flow decisions; Digi: focused tool interaction; Atomic: iteration/testing; WebMD Search: research as evaluation criteria. Related AI workshop writing is linked separately. |

Examples were checked against the full local case-study narratives, rather than the portfolio card blurbs. The SF Standard work is described as a concept. The AI guide describes a proposed approach to assistance and does not assert that the referenced projects used AI. Suggested evaluation measures and process outputs are not represented as measured project outcomes.

Each page contains four steps with case-study links, a set of process outputs, related approaches and skills, and a return link to the About card section. About remains the parent in breadcrumbs. The guides are included in `sitemaps/approach.xml`; main navigation is unchanged.
