# Approved Stitch source inspection

Date: 2026-10-26. The user supplied complete exports after the initial empty-file check. All three HTML files have now been read in full. The source blocker is resolved.

| File under `reference/` | Bytes | SHA-256 |
| --- | ---: | --- |
| approved-homepage.html | 91425 | 37048F59C5D4F080C7DFB1F76BE145BA6883974002F348127E5CEF940B00D9DE |
| goal-visualization.html | 6123 | 38935A44C91EA6A870929359F542C5930DAB05D81E8B780E6BDEC4725C625A21 |
| brain-visualization.html | 6519 | 4CDF9582A2D4174642DDA1E03F7F3A6EDB385289ACABA08ED414CC51858C92F7 |

Keep these originals unchanged. `reference/` is the authoritative export location; there is no need to duplicate source files. It and `design/` are excluded from Next output file tracing and are not under `public/`. Actual output exclusion still needs a build artifact check.

## Design contract observed

Navy institutional bar; white sticky navigation; text C mark; broad pale hero with left headline and a blue volumetric point cloud; blue primary and yellow secondary actions; 1280px content rhythm; white/soft alternating sections; six research cards in three columns; prominent publication and visual panel; three investigator cards; two-column facilities; seminar rows; navy collaboration block; white academic footer. Inter is referenced through Google Fonts; no local font file or license package was supplied. Use native sans fallback until a reviewed local Inter asset can be added.

The new goal section is placed directly after the hero as requested. The procedural brain replaces the illustrative medical image in the publication visual panel. The source's populated people, facilities and event layouts are retained as honest pending-review states instead of copying unsupported claims.

## Actual geometry and behavior

- Hero: perspective camera 45 degrees at z=85; 3200 spherical samples with radius 21 plus sinusoidal lobes and jitter, y scale 0.92; depth color ramp blue/secondary/pale/white and rare yellow points; 19.5-radius icosahedron (detail 2); translucent 38-square scan plane; 22–22.6 ring; 40-unit bounding box. Rotation, point breathing and gold vertical scan are ported into scoped modules.
- Goal: 45-degree camera at z=75; 1200 particles; lightly perturbed sensor grid; lobed volume radius 18, y scale 0.85; expanding six-turn helix with radius 6–22 and height 32. The source calls the last representation a lattice, but its actual coordinates form a helix. The implementation follows the code and labels it honestly. Same particle buffer morphs between targets. Cage/ring opacity follows stage selection.
- Brain: 40-degree camera at z=52; two distorted radius-11 sphere hemispheres with trigonometric folds; ellipsoid cerebellum; cylinder stem; yellow wireframe accent. Ambient and two directional lights. This is procedural illustration, not anatomical validation. The implementation uses matte pale surfaces, slower rotation, horizontal touch dragging, keyboard buttons and the required caption.

Implementation adjustments: deterministic samples, responsive camera fitting, DPR capped at 1.5, no global window functions, single frame scheduler, visibility/pause/reduced-motion suspension, pointer capture and cancellation, resource disposal, static SVG fallback, failure/retry states. Reference mouse/touch listeners and endless background loops were not copied.

## Rejected as factual content or executable behavior

Unverified paper author/year/venue/DOI/metrics; claims of validated BraTS, clinical ground-truth trials, memory reductions and Dice scores; fabricated-looking additional publications; researcher roles/tenures/citation counts; purported alumni placements; exact equipment and availability; dated upcoming events; GPA requirement; contact address/email; membership/IRB compliance claims. The prior migration inventory supports only a draft legacy article title and topic inventory, not those details.

Google-hosted generated portraits and facility images have no supplied rights/identity proof. They are not downloaded, embedded or presented as real members/facilities. No anatomical mesh was downloaded.

The source simulates successful applications/registration/downloads, reports clipboard success on failure, uses raw innerHTML, and depends on remote Tailwind/Three.js r125/global handlers. None of those behaviors is carried over. No live data collection is enabled.

## Remaining fidelity checks

Source inspection is complete. Actual side-by-side screenshots, mobile cropping, font metrics, scene appearance, GPU behavior and human art-direction review are not performed because application dependencies cannot be installed in the restricted environment. Layout fidelity is an implementation intention, not a verified result.
