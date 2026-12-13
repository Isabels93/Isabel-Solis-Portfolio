# Shared display headings

Major page titles and section headings use `.site-display-title`. Their size is defined by `--site-display-size` in `src/index.css`, using the homepage hero's responsive scale. The registered length resolves in `.page-enter` and inherits into nested hero containers, so a narrower local column does not create a different title size. The allocated page width accounts for the open Ollie dock.

Use the shared class for equivalent large headings on authored pages and case studies. Do not add independent responsive `text-[…]` sizes to those headings. Styles for special page layouts may reference the same variable while retaining their spacing and other typography details.

Portfolio cards, smaller linked cards, eyebrow labels, demonstration interfaces, the homepage drawing toolbar, and all Ask Ollie panels retain their own smaller typography. In particular, Ollie's panel headings must not receive `.site-display-title`; their existing sizes are intentional so their content fits.
