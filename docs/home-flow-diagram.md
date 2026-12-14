# Editable homepage diagram

The homepage illustration connects Isabel's portrait through six small tool logos and three light abstract squares to two animated prototype outcomes. It is a wordless metaphor for her design process, not documentation of a real project workflow. The dark plum hub has been removed. Preserve the other three squares, all six tool logos, the portrait, and both prototype previews.

## Default arrangements

The wide and narrow arrangements follow Michael's supplied screenshots. Percentage coordinates in `HeroFlowDiagram.tsx` position the abstract squares; `hero-flow-diagram.css` positions the artwork. The wide reference moves the first square farther right and groups the tools around the split. The mobile reference has two upper squares, a third square centered below, staggered tool logos, and the devices near the bottom of the illustrated flow. The references supersede the earlier symmetrical starting arrangement. Do not force symmetry or straighten the mobile crossing connections.

New visits and Reset use these defaults. Individual edits remain in memory for the visit. Abstract nodes keep separate wide/narrow drag positions. Existing artwork offsets are shared and clear on Reset. Keep the enlarged responsive portrait sharp; tool stickers stay small (up to 2.25rem on desktop and 1.5rem on phones).

## Interaction and accessibility

- Drag squares, logos, portrait, and prototypes. Connections follow their measured bounds and rotated frames.
- Focus squares and use arrow keys to move them; Shift increases the distance.
- Select a square or tool logo, then another node to toggle a directed connection. Escape or selecting the same node deselects it.
- The three authored squares stay fixed in number. There are no add/delete controls or keyboard deletion, and no diagram toolbar occupying space below the artwork.
- Shared board Undo includes diagram edits. Reset restores the authored flow and clears annotations.
- No visible wording or numbers appear in the diagram. Accessible names, selection announcements, and a hidden connection list remain available to assistive technology.

## Implementation and preservation

`HeroFlowDiagram.tsx` owns graph state and history. `FigJamHero.tsx` supplies the existing artwork and delegates shared Undo/Reset. The existing drawing, sticky-note, stamp, and cursor-chat controls retain their appearance and shortcuts. Keep Ollie's palette and behavior unchanged.

HTML nodes and SVG wires reuse existing media assets, with no graph library, generated imagery, backend request, paid AI call, or JavaScript animation loop. ResizeObserver measures bounds; drag/tilt changes and transition completion update artwork anchors. CSS signals pause offscreen or in hidden tabs and disappear with reduced motion.

Browser checks cover screenshot-based defaults at wide and narrow widths, wordless content, connections, shared undo/reset, all nine draggable artwork pieces, keyboard movement, overflow, and reduced motion. Public builds and static checks validate the resulting pages and media references. Publishing requires an explicit production request and successful live verification.

On all widths, the unused tail of the diagram canvas is collapsed using measured artwork bounds. The coordinate space and saved arrangement remain intact, while the hero title sits closer to the visible devices. Dragging a node lower down expands that space as needed. The initial CSS estimate also avoids excessive blank space before hydration.

The latest wide screenshot positions the three light squares across the middle, with tool chains above/below and the device previews closer in. The saved wide coordinates reflect that reference. Desktop artwork bottom margin/padding are reduced too, keeping a measured gap rather than a large reserved blank area before the title.

The revised mobile reference spreads the upper squares farther apart, keeps the third square centered below them, and raises both prototype previews. The scheduling preview sits farther left and GitHub sits slightly higher/left within the tool chain. Narrow-layout defaults and the initial canvas-tail estimate reflect this arrangement; the wide layout is unchanged.
