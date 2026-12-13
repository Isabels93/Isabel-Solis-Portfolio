# Artificial Intelligence portfolio collection

The collection at `/portfolio/artificial-intelligence/` contains two public case studies:

- `/portfolio/ai-native-delivery/`: AI use in codebase prototyping and the software development lifecycle, with examples from the portfolio, My Garage, and Ollie.
- `/portfolio/ask-ollie/`: conversation design, the verified live conversation, grounding and history, Cloudflare/OpenAI architecture, request code, operating controls, and evaluation plans.

Edit the narratives in `src/data/ai-cases/`. Each route uses the existing `DevelopmentCaseStudy` shell, extended with optional code examples, comparison tables, process steps, and transcript excerpts. Shared typography, hero layout, project metadata, section navigation, and domain-transfer sections remain consistent with the development cases. The AI delivery case uses an authored SVG workflow diagram. Ollie’s GIF records the actual chat interface with replayed excerpts from the verified live conversation, using controlled responses so the capture does not spend API credits. A captured still is used for reduced-motion preferences.

The Ollie transcript is excerpted from the successful live release check. It is labeled as an observed example, not a fixed response script. Implementation details come from `src/lib/ollie-api.ts`, the chat components, the Worker, its budget ledger, and the knowledge-build script. My Garage remains explicitly described as an independent demonstration with fictional data and simulated services. Historical client projects are not relabeled as AI-assisted work. Speculative applications and future evaluation are identified as such; no new research, conversion, productivity, or accuracy metrics are claimed.

Metadata, the reading guide, section registrations, responsive category navigation, and Ollie’s contextual greetings include the new routes. Public builds generate their HTML, Markdown, sitemap entries, and updated Ollie knowledge. Publishing these pages requires the usual site release; updating the deployed assistant’s bundled knowledge also requires a Worker deployment as described in `ollie-cloudflare-setup.md`.
