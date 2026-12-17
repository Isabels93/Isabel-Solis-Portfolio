# Portfolio video refresh

The December 16, 2026 release includes 20 of the 25 supplied 1920 × 1080 device recordings. Prepared recordings preserve their duration, frame rate, and existing audio. Five replacements are deferred after interrupted uploads: Associa desktop, the alternate Classroom desktop view, the drug monograph laptop view, and both WebMD Search recordings. Those slots retain existing media; no missing replacement is referenced by the site. `portfolio-video-refresh.json` records source filenames, prepared hashes, sizes, and skipped release items. `src/data/portfolioVideos.ts` identifies the included recordings and the existing-media fallbacks. Originals and the complete prepared set remain outside the repository.

MP4s and lossless full-resolution WebP posters live in `public/assets/portfolio-videos/`. Filenames include content hashes to keep an older cached video or still from appearing after a future release. The original Desktop recordings and the prepared review set remain outside the repository.

## Placement

| Project | Portfolio card | Case-study media |
| --- | --- | --- |
| Ask Ollie | Tablet | Same tablet recording for hero/walkthrough |
| My Garage | Apricot laptop | Same laptop recording |
| Design Systems | Laptop | Same laptop recording |
| Digi / Atomic / Crazy 8s | Respective laptop recordings | Digi and Atomic hero; Crazy 8s also updates its journal preview |
| SF Standard | Single phone | Single-phone hero; three-phone article walkthrough |
| WebMD Search | Existing preview | Existing hero and focused feature recordings remain |
| Homegenius | Purple laptop | Pink desktop hero; coral desktop walkthrough in Reflection |
| Associa Book | Coral laptop | Existing hero and design-file walkthrough remain; supplied sky desktop recording skipped |
| WebMD Care | Peach phone | Same phone hero; supplied app-ad footage illustrates provider search |
| WebMD Classroom | Sky desktop | Medicare laptop hero; treatment-planning and existing alternate desktop views in the learning-path section |
| WebMD drug database | Purple desktop | Same desktop hero; existing desktop monograph and new mobile-browser walkthroughs in the live-product section |
| WebMD drug app | Coral phone | Links to the existing drug-database case study |

The supplied `WebMD App Ad` shows provider search and belongs with Care. The supplied `WebMD Medicaid` export visibly shows the Classroom experience, so it is presented as an alternate desktop learning view without inventing a separate Medicaid project or narrative. Existing TMT, Gin House, portfolio-platform, About/Ollie, homepage-device, and focused research recordings have no replacement in this batch and retain their existing roles.

## Presentation and loading

New 1080p portfolio cards and case-study media reserve the native 16:9 ratio, preserving the complete device mockup. `CaseStudyLoopVideo` keeps its previous Figma crop by default and accepts an explicit ratio for these exports. `CaseVideoGallery` reuses the shared choice controls, provides keyboard-accessible tabs, and mounts only the active recording. Switching views or leaving a page pauses and releases the old source.

Updated previews show their still poster under reduced-motion preferences. They otherwise keep visibility-aware playback, delayed offscreen downloads, and source release. No new API calls are made by this media update. The old Ollie GIF/WebP captures remain as historical assets, while its card and case study now use the supplied MP4 and matching still.

These are supplied presentation recordings, not new research or implementation evidence. Preserve the existing case narratives and source links when changing their media. Publishing remains a separate user-requested step.
