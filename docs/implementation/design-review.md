# Phase 1 — Three visual directions

**Update 2026-10-26:** Complete Stitch exports are available under `reference/` and inspected in [stitch-source-audit.md](stitch-source-audit.md). Earlier empty-file statements are superseded; the old concepts below remain historical only.

**Superseded as implementation references:** The project owner's final directive selects the Stitch design. Keep this document and these prototypes as history only. See [ADR 001](../decisions/001-approved-stitch-implementation.md). The three matching exports under `reference/` are empty; do not substitute one of these older designs.

Date: 2026-10-25. Status: **PROTOTYPES FOR REVIEW / NO DIRECTION SELECTED**.

The owner approved Phase 0 for **Phase 1 Design Exploration only**, with nine clarifications recorded in [decisions.md](decisions.md). This delivery is a set of isolated local design specimens, not the application foundation or a complete website. No institutional, privacy, security, hosting or deployment approval is inferred.

## Open the prototypes

Open [the comparison gallery](../../design/phase-1/index.html) in a browser. In File Explorer, double-click:

`D:\bracu-cvis-website\design\phase-1\index.html`

No installation or build is required. All HTML, styles, illustrations and scripts are local. The gallery offers **1440px, 390px and 320px** embedded viewport widths. Embedded views scale to fit; scroll inside them. Open each standalone prototype for readable full-size inspection, keyboard testing and browser responsive mode. Embedded previews are live HTML, not screenshot evidence.

| Direction | Homepage | Publication detail |
| --- | --- | --- |
| A — Optical Editorial | [Open A](../../design/phase-1/optical.html) | [Open A publication](../../design/phase-1/optical-publication.html) |
| B — Midnight Observatory | [Open B](../../design/phase-1/observatory.html) | [Open B publication](../../design/phase-1/observatory-publication.html) |
| C — Museum of Experiments | [Open C](../../design/phase-1/museum.html) | [Open C publication](../../design/phase-1/museum-publication.html) |

Optional HTTP preview, run from the repository root:

```powershell
python -m http.server 4173 --bind 127.0.0.1 --directory design/phase-1
```

Then open `http://127.0.0.1:4173/`. Stop that server with Ctrl+C. This exposes only the prototype directory on this computer's loopback interface. It is not a phone-accessible or hosted preview. A phone can inspect an approved local transfer of the prototype files; any network-accessible staging setup needs separate authorization.

## Legacy visual audit: blocked, with an exact handoff

Rechecked browser availability in Phase 1: `cua.listBrowsers()` returned `[]`. There is no connected browser for either live visual inspection or prototype screenshots. The Phase 0 text inventory remains useful, but cannot establish the deployed header/menu/logo, imagery, fonts, color, responsive layout or visual quality. **No screenshot comparison or completed visual audit is claimed.**

Before finalizing a direction, provide the references in [legacy-visual-audit.md](legacy-visual-audit.md), or make ordinary browser inspection available. Save public-page captures under `design/reference/legacy/` if convenient. Do not submit forms, enter personal information, expose account screens, or inspect security controls. The prototypes may be critiqued now; final selection must account for the missing visual evidence.

## Design contract shared by all directions

- Static-first describes content delivery, resilience and security boundaries. It does **not** prohibit rich visual interaction, authored motion or useful 3D. The final design should be exceptionally polished and professionally art-directed.
- The visual grammar comes from optics, depth and sampling; no fabricated scientific results, generic AI stock images, meaningless gradients, uniform marketing cards or invented counters.
- Content and navigation remain ordinary HTML. The prototypes include native disclosure navigation, real section/detail links, research theme presentation, a sourced publication title, a clearly non-person profile specimen, event empty-state styling and visible joining continuity.
- The one paper is sourced from the [existing lab article](https://cvis.bracu.ac.bd/3d-brain-image-segmentation-using-3d-tiled-convolution-neural-networks/), retrieved again as read-only text in this phase. Its title is a draft specimen, not a verified publication record. Authors, date, venue, DOI and experimental figures remain withheld. No invented author/citation is displayed.
- Homepage headlines/questions are proposed copy. The original SVGs are abstract illustrations, not lab results. All identity treatments say unapproved concept. No official logos or portraits were reused.
- No application form is implemented or silently removed from the replacement scope. Each concept exposes Join / Collaborate and links to the existing public Join Us page; the live site stays unchanged. Required intake must have an approved continuity plan before cutover.
- All unresolved decisions in worksheet A-M and D01-D16 remain blocked where approval is needed. The concepts do not choose a provider, backend, collection policy or launch date.

## A — Optical Editorial

**Idea:** a contemporary research journal arranged around an optical bench. Best suited to communicating scholarly credibility while making scientific subjects approachable.

**Composition:** bright mineral canvas; a large, serif-led asymmetric first fold; generous reading space balanced with a precise diagram. The right side is a bounded optical study with fine grid lines and rays. Research themes become numbered editorial rows. Publications use a typographic bibliography rather than image cards. The detail page has a large title, a strong cobalt rule, restrained metadata and comfortable long-form reading.

**Navigation/mobile:** understated horizontal links; native Menu disclosure at narrow widths. On mobile the headline leads, followed by the diagram and its controls; numbered rows become stacked reading blocks. The publication title wraps without truncation. A typographic profile with an intentionally withheld portrait shows the future people treatment.

**Palette:** canvas `#F5F6F2`, ink `#172521`, secondary text `#52615A`, cobalt `#253494`, surface `#E8EDE6`. Cobalt is a prototype action color, not a claim of full brand approval.

**Typography:** Georgia for expressive headlines/publication titles, Arial/Helvetica for body and interface, Courier New for instrument labels. These are system-font requests only; no font files are copied or redistributed. Production may retain this pairing or adopt a rights-verified editorial face after selection. Validate actual metrics and fallback wrapping on target devices before freezing tokens.

**Interaction storyboard:** static optical planes -> select Near/Middle/Far using keyboard/touch/pointer -> focus outline shifts over 180 ms -> reduced-motion switches instantly. This working concept control also works without JavaScript. Proposed future enhancement: an approved image demonstrating focal depth or reconstruction, with the same diagram as low-power fallback. There is no reason to load a 3D engine solely for the current focus effect.

**Trade-off:** strongest reading hierarchy and lowest illustration complexity; less immersive than B. Refinement should focus on typography and an authentic licensed research image once available, not adding more animation.

## B — Midnight Observatory

**Idea:** a research instrument in a quiet observatory. The interface invites a visitor to change a representation and see why depth matters.

**Composition:** large sans-serif headline above a wide mathematical point field; small instrument legend alongside the visualization. It is a horizontal, spatial composition rather than A's journal spread. Research areas use three column-like bays separated by fine rules, with no boxed marketing tiles. Publication rows remain typography-led; the detail page uses a dark reading canvas and a clearly bounded metadata panel.

**Navigation/mobile:** compact monospaced identity; high-contrast action. Mobile prioritizes headline and explanation, then visualization controls; the point field is cropped for a legible close view while captions remain outside the art. Research bays become a chronological-style vertical sequence. People specimens use rectangular image space and concise type.

**Palette:** canvas `#101B28`, text `#EEF4EF`, secondary `#A9BABF`, ice `#9EDBE5`, surface `#1B2B3A`, focus `#F0CA83`. No background gradients. The point field has a few purposeful warm markers to distinguish sample rows, not to imply measured values.

**Typography:** Arial/Helvetica in large semibold display treatment; Courier New for readouts and identity. No font downloads. A future licensed technical grotesk is optional; its exact source/license must be approved and its performance measured before adding files.

**Interaction storyboard:** static depth field -> choose Flat projection -> same illustrative sampling concept shown as a 2D grid. Native radio controls work without JavaScript, and there is no autoplay. Proposed future 3D: one lazy depth surface with manual rotation/reset, optional small pointer parallax, a pause control if continuous motion is ever approved, capped pixel ratio and resource disposal. Reduced-motion, low-power, failed WebGL and no-JS modes retain the two static views and HTML explanation.

**Trade-off:** strongest immersive research identity and highest 3D potential, but the highest future GPU and reading-fatigue risk. Real-device profiling must decide whether 3D improves the experience; never claim 60 fps without measurements. Dark reading surfaces require human contrast/comfort review beyond numeric checks.

## C — Museum of Experiments

**Idea:** an editorial exhibition of visual questions. A visitor examines a specimen before following it into scholarly reading.

**Composition:** warm paper, graphite type and terracotta identifiers; a large specimen on the left, with a smaller, vertically offset editorial introduction on the right. Research is presented as a catalog with numbered entries and strong rules. Publications become a reading-table entry. The detail page puts metadata in the left margin and the reading column on the right. Portrait specimens have an arched crop, distinguishing people from papers and scientific artifacts.

**Navigation/mobile:** the header acts like an exhibition index; mobile reorders into the normal reading sequence—heading, invitation, specimen, catalog. The comparison slider sits outside the image and remains easy to operate. No gesture-only discovery or hover-dependent explanation.

**Palette:** warm canvas `#F6F0E5`, graphite `#302A24`, secondary `#68584A`, terracotta `#8D391E`, exhibit surface `#E9DFD0`, cobalt focus `#253494`. These are exploratory colors, not official institutional identity standards.

**Typography:** Georgia with sparing italics for the display voice, Arial/Helvetica for captions/body, Courier New for exhibit indices. Native-font usage avoids download cost or redistribution. A future museum-like serif may be explored only with licensed source and measured mobile readability.

**Interaction storyboard:** half-contour/half-grid sphere -> drag or keyboard-adjust the divider -> inspect the relationship between continuous shape and sampling. The working slider uses no animation; reduced-motion has the same deliberate direct manipulation. Without JavaScript the comparison stays visible and the slider is disabled with a truthful explanation. Proposed future enhancement: discrete reconstruction slices from an authorized artifact, optionally rendered in 3D; low-power mode keeps static labeled stages.

**Trade-off:** most welcoming and tactile, strong for student exploration and research explanation. Its warm art direction needs institutional review to ensure the identity still feels appropriate to CVIS. Scientific specimens must remain clearly distinguished from decorative or educational art.

## Comparison and recommendation

| Criterion | A — Optical Editorial | B — Midnight Observatory | C — Museum of Experiments |
| --- | --- | --- | --- |
| First impression | Scholarly journal / precision | Immersive research instrument | Tactile exhibition / curiosity |
| Dominant hierarchy | Serif headline beside optical drawing | Sans headline above a wide depth field | Large specimen beside offset editorial text |
| Reading density | Strong bibliography and long-form focus | Spacious dark interface | Catalog rhythm and margin notes |
| Best interaction | Focus/depth selection | Projection and depth exploration | Sampling/reconstruction comparison |
| 3D need | Low; CSS/SVG often sufficient | Highest, if measured and meaningful | Moderate; discrete inspectable artifacts |
| Primary risk | Too restrained without real media | GPU cost and dark-page fatigue | Art direction drifting from lab identity |
| Default degraded mode | Static diagram and native controls | Static projection views and native controls | Static comparison with explanatory labels |

**Provisional recommendation: A, Optical Editorial**, because scholarly discovery and publication reading are core journeys and its visual instrument can be distinctive without heavy runtime cost. B is the stronger choice if you want the lab to feel like an interactive observatory; C is strongest if the educational/exhibition character resonates. This recommendation is not a selection. Legacy visual evidence and your critique must inform the final decision.

## Accessibility, performance and provenance evidence

The prototypes use `prefers-reduced-motion`, visible focus outlines, skip links, semantic headings, nonmodal native menu disclosures, touch-sized controls, ordinary navigation and image dimensions. Menu Escape and close-on-navigation are progressive enhancements. No font/network fetch, cookies, storage, telemetry, backend, WebGL runtime or installed package is used.

Source-level validation checks 24 selected text/focus/boundary token pairs, relative links/fragments, image alt/dimensions, no remote asset references, SVG XML and the presence of fallback rules. Exact color ratios and raw/gzipped asset sizes are in [validation-report.json](../../design/phase-1/validation-report.json). Numeric checks are not WCAG certification, screenshots or proof of browser behavior. Actual overlaid contrast, native controls, text overflow, screen readers, touch, keyboard focus, no-JS operation and device performance still require a browser review.

| Measured token contrast | A | B | C |
| --- | --- | --- | --- |
| Main text on canvas | 14.62:1 | 15.56:1 | 12.49:1 |
| Secondary text on canvas | 6.02:1 | 8.65:1 | 6.00:1 |
| Secondary text on surface | 5.50:1 | 7.20:1 | 5.17:1 |
| Primary action text/background | 10.51:1 | 11.34:1 | 7.67:1 |
| Focus ring on canvas | 9.69:1 | 11.15:1 | 9.27:1 |

Measured source sizes: shared interaction JavaScript is 1,326 bytes (588 bytes gzip); gallery JavaScript is 797 bytes (413 bytes gzip). The largest illustration is B's depth SVG at 113,460 bytes (11,207 bytes gzip). These are file/compression measurements, not browser transfer timings, frame rates or Core Web Vitals. The simple local server need not serve gzip automatically. The actual design is visible without loading any 3D library.

All artwork is generated locally from mathematical shapes by [build_prototypes.py](../../design/phase-1/build_prototypes.py). See [asset-provenance.md](../../design/phase-1/asset-provenance.md). Publication/research data is centralized in [content.json](../../design/phase-1/content.json); the six HTML views are generated outputs, not six separately maintained content sources. Do not treat this prototype generator as the production content architecture.

## What to inspect before selecting

1. Open each homepage at 1440px and then 390px/320px. Compare composition, typography, density and whether the scientific metaphor feels specific to CVIS.
2. Open each publication detail and compare long-title wrapping, reading measure, metadata and the mobile arrangement.
3. Open the mobile Menu, tab through it, press Escape and follow Research/Join. With JavaScript disabled, use the native disclosure to reach the same content.
4. Try A's focus radios, B's projection radios and C's divider with mouse, touch and arrow keys. Enable reduced motion; all content should remain present. C deliberately disables its slider when JavaScript is off.
5. Inspect the people specimen, event empty state, Join explanation and component/storyboard disclosure. Confirm required joining is retained in scope, not silently replaced with a permanent closed state.
6. Complete the legacy visual references listed separately. Note anything identity-related we must preserve without copying the old layout.
7. Reply with one exact direction name, desired refinements and any approved reference paths. Approval selects a design only; Phase 2 implementation remains a separate instruction.

## Verification log

- `cua.listBrowsers()`: empty list; legacy visual audit and prototype screenshots BLOCKED.
- `python design/phase-1/build_prototypes.py`: exit 0; generated three homes, three publication views, five original SVGs and the gallery.
- `node --check design/phase-1/interactions.js`: exit 0.
- `node --check design/phase-1/gallery.js`: exit 0.
- First `python design/phase-1/validate_prototypes.py` run: exit 1 because this design-review file had not yet been created. This was a local missing-link finding, not a live-site failure. Final rerun result is recorded below after completion.
- No framework build/typecheck/lint suite exists yet; no such checks or real-browser results are claimed. No live security testing or production modifications occurred.

Final validation: **PASS for the source checks actually run**, 2026-10-25:

- Re-ran `python design/phase-1/build_prototypes.py`: exit 0 after making gallery width controls truthfully disabled without JavaScript.
- Re-ran `python design/phase-1/validate_prototypes.py`: exit 0; seven HTML documents, all local assets/links/fragments, SVG parsing, no remote assets/forms and 24 contrast pairs passed.
- Re-ran `node --check design/phase-1/gallery.js`: exit 0 after that enhancement; shared interaction script was unchanged since its successful syntax check.
- Ran an inline Python standard-library HTTP smoke check using `ThreadingHTTPServer(('127.0.0.1', 0), ...)` and `urlopen` against our local prototype only: **19 pages/assets returned 200 with bodies matching the files**. Its `finally` block shut down the temporary server; no preview server remains running.
- The same inline check resolved **41 local Markdown links** across implementation documentation and prototype documentation. Exit 0.
- Browser rendering/screenshots, manual accessibility, real-device performance and the legacy visual audit remain **UNVERIFIED / BLOCKED**. No passing browser tests or screenshot paths are invented.

Changed files: new `design/phase-1/` contains the gallery, three homepage/detail pairs, five original SVGs, five stylesheets, two interaction scripts, one shared content source, generator/validator, validation report, README and provenance. New implementation documents are `design-review.md` and `legacy-visual-audit.md`. Updated `decisions.md`, `phase-0-plan.md`, `phase-checklist.md`, `migration-inventory.md` and `risk-register.md` to record approval, clarifications, continuity and evidence. Binding source specifications were not rewritten.

Stop status: three directions and their prototypes are ready for human inspection. No design is selected; no complete website, application foundation, dependency installation, live form, deployment or live-site security test was performed.
