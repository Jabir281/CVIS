# Scene motion and collaborations

This motion-polish increment keeps the existing homepage composition and the three Three.js scenes. The scene figures use their original geometry and palette. The perception pipeline starts and stays on the tapered helix, including in the HTML poster. The hero retains its scanning plane and point motion. The brain rotates and retains its illustrative, non-diagnostic caption.

The figures use drag on desktop and horizontal drag on touch while preserving vertical scrolling. Arrow keys rotate a focused scene and Home resets its view. Automatic motion stops on reduced-motion preference, offscreen scenes, or hidden tabs. The existing Accessibility information section contains one native pause checkbox for all automatic page motion. The scenes and strip have no visible control groups. The [W3C pause guidance](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) explains why continuous motion needs a page-level stop mechanism.

## Collaboration content and marks

The strip sits between Research Leadership and Laboratory Facilities. The [original CVIS homepage](https://cvis.bracu.ac.bd/) is the source for the six listed institutions. The project owner supplied the Cloudinary logo mappings for the development preview. The validated image records and accessible names live in `content/site.json` under `media.collaborationLogos`.

**BLOCKED for official publication.** Current collaboration status and institutional reuse permission for the marks still need confirmation. The Cloudinary uploads were approved for this implementation preview. All six untransformed assets returned HTTP 200 and were visually matched to the institution names.

| Institution | Legacy media filename | Supplied Cloudinary original |
| --- | --- | --- |
| University of California, Riverside | `UC_Riverside_seal.png` | [Original](https://res.cloudinary.com/ttja25gl/image/upload/v1796634629/uc-riverside.png) |
| The University of Queensland | `logo-uq-stacked-purple-rgb-400x312px.png` | [Original](https://res.cloudinary.com/ttja25gl/image/upload/v1796634629/university-of-queensland.png) |
| Gallaudet University | `gallaudet-university-300x300-1.jpg` | [Original](https://res.cloudinary.com/ttja25gl/image/upload/v1796634710/gallaudet-university.png) |
| Teesside University | `Teesside-Logo.jpg` | [Original](https://res.cloudinary.com/ttja25gl/image/upload/v1796634629/teesside-university.png) |
| Chungbuk National University | `Logo_for_Chungbuk_University.png` | [Original](https://res.cloudinary.com/ttja25gl/image/upload/v1796634629/chungbuk-national-university.png) |
| Kyung Hee University | `OGWl5Gk__400x400.jpg` | [Original](https://res.cloudinary.com/ttja25gl/image/upload/v1796634629/kyung-hee-university.png) |

The CSS track translates left by exactly one list width. An identical second list keeps the boundary filled and is hidden from assistive technology. The page preference and reduced-motion mode expose the full set in a static grid. Logos use Cloudinary automatic format and quality with a 172 × 172 pixel limit. CSS contains each logo inside a consistent area, so its original colors and proportions show on white. If an image fails, its institution name replaces it in the same item.

## Scene-motion increment verification

On Node 24.22.1, `npm run typecheck`, `npm run lint`, `npm run validate:content`, `npm test` (13 tests), `npm run build` and `git diff --check` passed.

Playwright ran against the production build on loopback with cached Chromium and one worker. The full run passed 8 of 10 tests. The two existing failures are the homepage axe findings for the wordmark label and institutional banner landmark, and HTTP 200 for an unknown Research slug. All four targeted motion and fallback tests passed.

- Compared rendered frames from all three canvases. Each changed under normal motion and rendered without visible controls. The pipeline showed the tapered helix, including in its WebGL-disabled poster. The brain retained its caption.
- With automatic motion disabled, keyboard rotation and mouse drag changed the rendered orientation. On an emulated touch phone, horizontal drag changed the brain orientation and vertical swipe scrolled the page.
- Verified right-to-left translation and a loop join within one pixel. At 390 pixels, reduced motion presented all six names once, with no horizontal page overflow. The checkbox in Accessibility information stopped the 3D motion and restored the static list. The homepage still presented the three posters and collaboration names with JavaScript disabled.
- Desktop scene and strip captures and the mobile reduced-motion capture are in `.cache/motion-screenshots/`. Remaining human checks are real-device touch, screen-reader review and institutional approval of the six marks and collaboration claims.

## Collaboration logo verification

The original and optimized Cloudinary URLs returned HTTP 200 for all six marks on 2026-12-07. Chromium decoded each optimized image and rendered it with `object-fit: contain`. The strip was inspected at 1440, 768 and 390 pixels with no horizontal page overflow. An accelerated browser run crossed three complete repeat boundaries with no uncovered track frames. A separate test measured three consecutive joins within one pixel and equal distances over equal intervals.

With Node 24.22.1, `npm run typecheck`, `npm run lint`, `npm run validate:content`, `npm test` (13 tests), `npm run build` and `git diff --check` passed. All three targeted cached Chromium tests passed, covering the loop, global pause, reduced-motion layout, broken-image fallback, alternative text and no-JavaScript rendering. The full suite was outside this increment’s targeted run. The earlier homepage axe and unknown Research slug failures are recorded above.

Screenshots are in `.cache/collaboration-logo-screenshots/`. The logo increment changed `features/home/Collaborations.tsx`, `features/home/CollaborationLogo.tsx`, `styles/global.css`, `content/site.json`, `lib/content/schema.ts`, `tests/content.test.mjs`, `tests/e2e/vertical-slice.spec.ts`, and this note.

## Scene-motion increment files

- Scene UI and rendering in `components/three/SceneFigure.tsx`, `ScenePoster.tsx`, `geometry.ts`, `renderer.ts` and `scenes.ts`.
- Homepage composition and settings in `features/home/Collaborations.tsx`, `Community.tsx`, `Goal.tsx`, `Join.tsx` and `styles/global.css`.
- Preview data and validation in `content/site.json`, `content/goal.json` and `lib/content/schema.ts`.
- Regression coverage in `tests/content.test.mjs`, `tests/foundation.test.mjs`, `tests/scenes.test.mjs` and `tests/e2e/vertical-slice.spec.ts`.
