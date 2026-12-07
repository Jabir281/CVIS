# Scene motion and collaborations

This motion-polish increment keeps the existing homepage composition and the three Three.js scenes. The scene figures use their original geometry and palette. The perception pipeline starts and stays on the tapered helix, including in the HTML poster. The hero retains its scanning plane and point motion. The brain rotates and retains its illustrative, non-diagnostic caption.

The figures use drag on desktop and horizontal drag on touch while preserving vertical scrolling. Arrow keys rotate a focused scene and Home resets its view. Automatic motion stops on reduced-motion preference, offscreen scenes, or hidden tabs. The existing Accessibility information section contains one native pause checkbox for all automatic page motion. The scenes and strip have no visible control groups. The [W3C pause guidance](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) explains why continuous motion needs a page-level stop mechanism.

## Collaboration content and marks

The strip sits between Research Leadership and Laboratory Facilities. The [original CVIS homepage](https://cvis.bracu.ac.bd/) displays six collaboration images under its Collaborations heading. The development preview attributes the six institution names to that source. The separate list entries are stored in `content/site.json`.

**BLOCKED for official publication.** Current collaboration status and reuse permission for the marks have not been confirmed. There are no approved copies in the repository. The preview uses plain institution names while this decision is open. The public reference lists these asset filenames, in order.

| Institution | Legacy media filename |
| --- | --- |
| University of California, Riverside | `UC_Riverside_seal.png` |
| The University of Queensland | `logo-uq-stacked-purple-rgb-400x312px.png` |
| Gallaudet University | `gallaudet-university-300x300-1.jpg` |
| Teesside University | `Teesside-Logo.jpg` |
| Chungbuk National University | `Logo_for_Chungbuk_University.png` |
| Kyung Hee University | `OGWl5Gk__400x400.jpg` |

The CSS track translates left by exactly one list width. An identical second list keeps the boundary filled and is hidden from assistive technology. The page preference and reduced-motion mode expose the full set in a static grid. The section has no third-party image requests.

## Browser verification

On Node 24.22.1, `npm run typecheck`, `npm run lint`, `npm run validate:content`, `npm test` (13 tests), `npm run build` and `git diff --check` passed.

Playwright ran against the production build on loopback with cached Chromium and one worker. The full run passed 8 of 10 tests. The two existing failures are the homepage axe findings for the wordmark label and institutional banner landmark, and HTTP 200 for an unknown Research slug. All four targeted motion and fallback tests passed.

- Compared rendered frames from all three canvases. Each changed under normal motion and rendered without visible controls. The pipeline showed the tapered helix, including in its WebGL-disabled poster. The brain retained its caption.
- With automatic motion disabled, keyboard rotation and mouse drag changed the rendered orientation. On an emulated touch phone, horizontal drag changed the brain orientation and vertical swipe scrolled the page.
- Verified right-to-left translation and a loop join within one pixel. At 390 pixels, reduced motion presented all six names once, with no horizontal page overflow. The checkbox in Accessibility information stopped the 3D motion and restored the static list. The homepage still presented the three posters and collaboration names with JavaScript disabled.
- Desktop scene and strip captures and the mobile reduced-motion capture are in `.cache/motion-screenshots/`. Remaining human checks are real-device touch, screen-reader review and institutional approval of the six marks and collaboration claims.

## Files changed

- Scene UI and rendering in `components/three/SceneFigure.tsx`, `ScenePoster.tsx`, `geometry.ts`, `renderer.ts` and `scenes.ts`.
- Homepage composition and settings in `features/home/Collaborations.tsx`, `Community.tsx`, `Goal.tsx`, `Join.tsx` and `styles/global.css`.
- Preview data and validation in `content/site.json`, `content/goal.json` and `lib/content/schema.ts`.
- Regression coverage in `tests/content.test.mjs`, `tests/foundation.test.mjs`, `tests/scenes.test.mjs` and `tests/e2e/vertical-slice.spec.ts`.
