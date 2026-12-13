# Button and interaction consistency audit

Reviewed December 13, 2026. The findings record the original UI; the implementation status below describes the local refinements. These updates have not been published.

## Scope and evidence

Inspected the shared navigation, page buttons, homepage board tools, skills explorer, carousels, footer social links, Back to top, Ollie controls, image viewer, portfolio categories, and case-study demo controls. Browser review covered the homepage with Ollie open, mobile homepage, reduced-motion preferences, and representative About, Portfolio, Journal, Contact, and Design Systems pages. Measurements below are CSS pixels from the 1440px desktop viewport with a 16px root font. Values can grow with the site's responsive root scale.

The largest opportunity is shared interaction behavior. The site already has a reusable `.site-button`, but several other control families independently define their sizing, shape, typography, color, hover, and focus styles. The current shared hover-shadow override only applies inside `.page-enter`; Ollie sits outside that wrapper. It unifies some shadows without unifying the underlying button behavior.

## Protected design decisions

The homepage drawing and post-it controls are intentionally styled as a FigJam toolbar. They are excluded from this consistency work: preserve their appearance, dimensions, colors, hover/press/selected states, and behavior. Do not apply shared button rules or broad CSS overrides to them.

Ollie is intentionally a distinct interface. Preserve its current color usage: deep plum surfaces, lavender accents, purple user messages, light text, chrome avatar, and existing pulse colors. Refinements to spacing, sizing, focus, disabled states, and interaction feedback can be considered within that design. Keep New chat container-free. Shared site variants must not force Ollie's controls into the page's visual treatment.

## Findings, in priority order

| Priority | Finding | Observed examples | Recommended change |
| --- | --- | --- | --- |
| High | Hover feedback has no common rule. | Desktop navigation moves up 3px and scales to 104%; footer social buttons move up 4px and scale to 110%; page CTAs change fill and shadow; New chat moves its icon 2px, scales it to 108%, and adds a glow. | Define hover, press, and focus for each shared variant. Align timing and motion principles where useful, with theme-specific presentation for Ollie. Remove one-off scaling and spinning from ordinary navigation and social controls. |
| High | Icon button size and emphasis vary. | Send is 36px; Minimize and New chat are 40px; carousel and footer icons are 42px; Back to top is 52px. Carousel arrows use the same saturated fill as important CTAs. | Adopt a 44px minimum hit area and a 48px comfortable option. Use quiet icon styling for utility controls, with a filled icon variant for a primary action such as Send. |
| High | Some small controls are difficult to target. | Testimonial indicators have an 8px-high button element; inactive dots are 8px wide. | Keep the visual dot small inside a larger button hit area. Enlarge carousel control targets and confirm spacing on narrow screens. The 44px recommendation is a product target, not a claim of formal accessibility conformance. |
| High | State coverage varies by component. | Main CTAs have no explicit press style; New chat has one; navigation uses another press scale. Ollie suggestion hover styles are not restricted to enabled buttons and have no dedicated disabled appearance. | Define default, hover, press, keyboard focus, disabled, and selected states where relevant. Disabled controls should suppress hover and press feedback. |
| Medium | Reduced motion is handled unevenly. | New chat suppresses its movement. Browser checks still show the logo scaling to 105% and footer social buttons moving 4px/scaling to 110% with reduced motion enabled. | Apply the same reduced-motion rule across shared controls, retaining immediate color and focus feedback. Check child icons as well as the button element. |
| Medium | Radius, typography, and timing drift. | Shared page buttons use 12px corners, Ollie uses 10px, and skill links use 8px. Main CTA transitions are 200ms, navigation/footer 300ms, skills 180ms, New chat 160–180ms, and testimonial indicators 500ms. Several Ollie buttons change colors without a timed transition. | Use shared radius, typography, spacing, and motion tokens for main-site controls. Review Ollie within its existing design and color usage; its distinct corners are not automatically a defect. Reserve a separate indicator-width transition for pagination. |
| Medium | Selected state and keyboard focus need clearer separation. | Active navigation uses an outline while keyboard focus also uses an outline; portfolio tabs use a top border, skills use a white inset surface, and other controls use filled selection states. | Use a stable selected treatment for each semantic control family, and one consistent focus-ring geometry with theme-aware contrast. Keep selected states visible while another control has focus. |
| Medium | Arrow and icon behavior varies. | Journal card arrows rotate 45 degrees and recolor; other links move arrows horizontally; New chat has a lift/glow; the logo spins its artwork. | Use consistent icon dimensions/stroke and one arrow treatment for action links. Keep playful board content as an explicit local convention. |

## Proposed shared system

Use a small set of button variants for the main site. Ollie retains its existing palette and distinct control treatments, while adopting compatible interaction principles where appropriate. The homepage board toolbar remains excluded.

| Variant | Use | Default and interaction |
| --- | --- | --- |
| Primary | View portfolio and contact/submit actions | Filled accent, high-contrast label; hover changes fill; press adds a small inset treatment. |
| Secondary | About me, supporting page actions, compact project/skill links | One consistent outline and surface treatment; hover adds a tinted fill and stronger border. |
| Quiet icon | Social links and carousel arrows | Standalone icon with an invisible 44px hit area. Hover brightens the icon with a subtle shared treatment; keyboard focus adds the common ring. Ollie's icon controls are reviewed separately within their current design. |
| Navigation | Header destinations and menu controls | Pale/quiet surface with a persistent selected indicator. Same hover timing and press behavior as other quiet controls. |

Text links, tabs, and pagination have their own semantic roles. They should inherit the shared typography, focus ring, target-size guidance, timing, and disabled handling. Tabs keep a persistent selected surface; pagination keeps a small visible indicator inside a generous target. Cards can use a shared card-hover treatment. These recommendations exclude the homepage board toolbar and preserve Ollie's distinct presentation.

Recommended foundations for main-site controls (Ollie refinements remain within its current design; the board toolbar is excluded):

- Button corner radius: 12px; default text: 16px semibold; default icon: 20px with a consistent stroke. Tokens should use rem to follow the site's root scale.
- Minimum interactive target: 44px; comfortable action height: 48px. A standalone icon's visible artwork can remain smaller.
- Feedback transition: 180ms ease for color, background, border, and shadow. Avoid `transition-all` on controls.
- Focus: 2px ring with a 3px offset, using a contrast-appropriate theme color. Selected appearance remains separate.
- Disabled: shared muted treatment, no hover/press response, correct native or ARIA semantics.
- Reduced motion: remove control transforms and transitions while retaining visible color and focus changes.

## Suggested rollout

1. Define shared interaction tokens and variants for main-site controls. Explicitly exclude the homepage drawing/post-it toolbar. Preserve Ollie's existing color tokens and usage; review any panel refinements within that theme.
2. Apply main-site variants to the header, primary/secondary CTAs, carousel arrows, footer social links, and Back to top. Increase pagination hit areas. Review Ollie's chat actions and suggestions separately for sizing, spacing, focus, disabled states, and consistent feedback, preserving its palette and distinct UI.
3. Migrate shared controls used by other pages: skill links, category controls, image-viewer utilities, and case-study demos. Preserve each control's role and selected state.
4. Review keyboard traversal, visible focus, disabled/pressed/selected states, mobile spacing, reduced motion, and pointer behavior. Run the existing public build, static checks, navigation suite, and relevant mocked chat checks.
5. Refresh Ollie case-study captures after the final control design is settled, so the media matches the implementation.

## Implementation status

The main-site controls now share `--control-*` tokens in `src/index.css`: 180ms feedback, 12px corners, a common focus ring, 48px regular actions, and 44px utility targets. These are opt-in classes, with no blanket button selectors applied to the homepage board toolbar.

- `.site-button`: primary and secondary page actions, including supporting compact/icon modifiers.
- `.site-icon-control`: quiet outlined utility buttons for journal carousel arrows, social links, and image-viewer icons. Back to top and the homepage testimonial chevrons intentionally use the filled primary icon variant, per the user’s preference. Back to top is anchored to the bottom left and the Ask Ollie launcher to the bottom right; the former no longer moves when the chat opens or closes. These use the same surface/border feedback instead of independent jump/scale effects.
- `.site-nav-control`: stable navigation targets, fill feedback, and the original selected outline on desktop and original selected shadow on mobile. The bottom indicator was removed per the user’s preference. The Home logo artwork retains its intentional 500ms hover spin, with reduced-motion support. Its button and the other navigation items remain stable.
- `.site-pagination-button`: a small visual dot inside a full 44px target, with a persistent current indicator. Testimonials place the dots above the arrows on narrow layouts to keep each target usable.
- `.site-choice`: the WebMD feature selectors use shared selection, focus, and press treatments. Skill explorer controls use the shared radius, timing, and focus tokens within their existing layout.
- Card arrows retain their direction instead of rotating on hover.

Ollie's color tokens, surfaces, text colors, user-message colors, chrome avatar, and pulse colors remain unchanged. Its Minimize, New chat, and Send controls have 44px targets, feedback timing is aligned, suggestion buttons have disabled styling and suppress disabled hover feedback, and press states use its existing accent color. New chat remains container-free with its icon hover effect. The panel retains its own corner treatment and visual identity. Its high-resolution case-study media is refreshed from the updated interface.

The homepage board toolbar's source, dimensions, colors, selected states, transitions, and press behavior remain unchanged. Regression checks explicitly cover the protected toolbar and Ollie's palette, alongside mobile pagination targets and control feedback.

## Implementation references

- `src/index.css`: `.site-button`, `.site-nav--unified`, category tabs, global hover-shadow override, and reduced-motion rules.
- `src/components/SiteNav.tsx`: independent navigation/logo hover and press transforms.
- `src/components/SiteFooter.tsx`: independent social icon size, hover transforms, and link underline.
- `src/components/ollie-chat.css`: chat surfaces, icon buttons, Send, suggestions, and focus styles.
- `src/components/home/FigJamHero.tsx`: protected board toolbar; exclude from consistency changes.
- `src/components/home/Testimonials.tsx`, `JournalCarousel.tsx`: carousel controls and pagination targets.
- `src/components/home/skills-explorer.css`: tab and supporting link styles.
- `src/components/ui.tsx`: existing `PrimaryButton`, text-arrow links, and card arrows.
- `src/components/CaseStudyMedia.tsx`: image-viewer buttons.

Validation includes source inspection, desktop/mobile browser review, hover and reduced-motion comparisons, and the public build/static/navigation checks. The regression suite includes protected-toolbar and Ollie-palette assertions. See the release report for final check results.
