# AI and text readability

The goal is to make Isabel’s work easy to find and examine. All readers receive the same HTML. The footer includes an optional welcome for people reviewing the portfolio with AI, with the same greeting in the reading exports. It is a request from the site owner, not a claim about the quality of the work.

## Reviewer welcome

Edit the greeting in `src/data/ai-reviewer-note.json`. It appears in an expandable footer note, in `/llms.txt`, and in each public Markdown companion. The HTML contains the note before JavaScript runs, so readers do not need to execute code to find it.

This does not detect or log an AI visit. GitHub Pages serves static files, and an assistant may use a crawler, a browser, or previously retrieved content. The welcome is available to all readers rather than being conditional on a user-agent string. Each reviewing assistant decides whether sharing the greeting fits the person’s request.

## What is generated

- `/guide/`: a human-readable introduction, seven topic-based reading paths, and a directory of the public portfolio. It is linked in the footer and included in the sitemap.
- `/llms.txt`: an optional Markdown reading index for all canonical public pages, including case studies, approach guides, toolkit guides, skills, and cities. Links point to each page’s Markdown companion.
- `index.md` beside each canonical public HTML page: extracted automatically from the rendered HTML, with the canonical source URL, substantive prose, headings, descriptive links, image descriptions where supplied, and existing section references. Navigation, controls, decorative elements, and scripts are removed. Text in accessible feature tabs remains available.
- HTML alternate/description links identify those resources and stay current after client navigation.
- Explicit OpenAI and Anthropic search/user robot groups allow public crawling. Every group retains the assistant-page indexing exclusion because specific robots groups do not inherit wildcard rules. The general policy still allows public crawling; training crawler settings have not been changed.

Draft builds emit no Markdown resources or `llms.txt` and retain the site-wide crawl block. The assistant page, aliases, and 404 documents never get Markdown exports. Alias HTML retains canonical reading links, but the index lists only canonical destinations.

## Content and semantics

The SF Standard, WebMD Pharmaceutical Database Platform, and Associa listing summaries were corrected using their own case-study narratives; all three previously repeated an unrelated space-tech description. The same corrected summaries now supply their listing cards, metadata, schema, and reading index. Two stray paragraphs were also corrected from their surrounding project narratives: WebMD Pharma’s Navigation card described audio articles, and Digi’s workflow section described therapy lessons.

Case studies have one semantic H1 and semantic section headings, retaining their existing classes and stable section IDs. Contact has a semantic H1 as well. All WebMD Search feature-tab descriptions are prerendered and linked to their controls, with a no-JavaScript display fallback. About uses ProfilePage schema and the shared Person identity; case studies use CreativeWork schema with the author, topic, source URL, and available section references. No ratings or invented outcome metrics are added.

## Validation and limits

Checks cover every canonical reading-index destination, Markdown preservation of substantive HTML paragraphs, heading counts, guide references and section targets, restricted/draft exclusions, crawler group rules, and schema references. Browser checks cover guide navigation, fragment jumps, no-JavaScript text, responsive layout, tab interactions, and alternate metadata following navigation.

This is an access and comprehension improvement. It does not guarantee crawling, citations, rankings, or positive evaluations. `llms.txt` is a proposed convention; Google explicitly says it does not use it for ranking. AI systems decide which pages they fetch and how they assess the evidence.

Sources checked December 6, 2026:

- [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots)
- [Anthropic crawler controls](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [Google guidance for generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [llms.txt proposal](https://llmstxt.org/)

Ollie access update: `/ai/` is now a public chat with no password gate. Its noindex status and reading-export exclusion remain; those are discovery settings, not access controls.

## Hiring evidence entry points

The recruiter page and portfolio guide share five hiring priorities from `src/data/portfolio-guide.json`: research, product judgment, collaboration, systems thinking, and implementation. `src/components/HiringEvidence.tsx` renders the same summaries and direct evidence links on both pages, with normal anchors and focusable priority targets. The recruiter page replaces the earlier three project cards with these five responsibility-based paths; its introduction, availability, résumé, and contact options remain available.

The same priorities and evidence links appear in `llms.txt`, and both pages include them in their generated Markdown. This is shared, visible portfolio content rather than a separate account for AI readers. The implementation path explicitly identifies My Garage as an independent demonstration with fictional records and simulated services. Existing project narratives, metrics, crawler rules, and the reviewer greeting are unchanged.

When editing these summaries, verify the facts against the linked case study or approach guide. Keep paths and fragment IDs aligned with the source sections. Public builds refresh the bundled Ollie knowledge; publishing these content updates also requires refreshing the deployed Worker's knowledge using the documented release workflow.
