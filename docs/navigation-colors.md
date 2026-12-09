# Navigation color preferences

On December 8, 2026, the primary navigation switched to Portfolio's pale background (`#f3f5fd`) with the same dark text (`#444`). This applies to desktop menu links, mobile menu links, the Home logo button, and the mobile menu toggle. Selected states and hover motion remain in place.

The original classes are intentionally preserved in `src/components/SiteNav.tsx`. To restore the complete original palette, set `useUnifiedMenuBackgrounds` to `false` in that file. No color reconstruction or conversation history is needed.

| Control | Original background | Original text |
| --- | --- | --- |
| About Me | `#ffecbd` | Dark (`#444`) |
| Portfolio | `#f3f5fd` | Dark (`#444`) |
| Ask Ollie | `#000000` | White |
| Journal | `#e9dbec` | Dark (`#444`) |
| Say Hello | `#4a3aff` | White |
| Home logo | `#f5f5f5` | Logo artwork |
| Mobile menu toggle | `#f5f5f5` | Black icon |
| Home link inside mobile menu | `#f5f5f5` | Dark (`#444`) |

The original palette is also recorded in Git commit `a7af6cc9ef1e61a9a9fd6cef307e5921b9ebdf8e`. Prefer the flag above to restoring the entire old component, which could discard later navigation changes.
