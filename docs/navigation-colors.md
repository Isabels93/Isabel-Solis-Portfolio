# Navigation color preferences

On December 8, 2026, the primary navigation switched to Portfolio's pale background (`#f3f5fd`) with the same dark text (`#444`). This applies to desktop menu links, mobile menu links, the Home logo button, and the mobile menu toggle. Selected states and hover motion remain in place.

The original classes are intentionally preserved in `src/components/SiteNav.tsx`. To restore the complete original palette, set both `useSharedMenuPanel` and `useUnifiedMenuBackgrounds` to `false` in that file. No color reconstruction or conversation history is needed.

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

## Shared framed panel preview

The local preview groups the four desktop text links in one continuous pale gray-lavender interactive area (`#f3f5fd`) with a white frame, matching the Home logo button. Individual links are transparent until hover or focus; the existing selected outline is retained. The Home logo stays separate with its hover spin. On narrow screens, the menu opens with the same pale inset and white frame, and its links use the same transparent treatment. Labels, destinations, breakpoints, and menu behavior are unchanged.

`useSharedMenuPanel` in `src/components/SiteNav.tsx` toggles this presentation. Set it to `false` to restore the separate link panels without reverting other navigation behavior. `useUnifiedMenuBackgrounds` continues to control the earlier palette preference when separate panels are used. This preview has not been published.
