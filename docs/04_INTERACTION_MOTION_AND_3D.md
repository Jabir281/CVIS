# 04 — Interaction, animation and optional 3D specification

## North star
Motion is a design language, not decoration. Explain *computer vision* through one signature interactive graphic that communicates sampling, parallax, focus, depth or image reconstruction. The rest of the site remains comfortable, readable and fast.

## Recommended signature scene: “Perception Field” (concept pending visual approval)
An elegant hero composition of fine point-cloud particles, depth layers and a moving focus plane: a visitor moving the pointer or scrolling gently shifts the apparent depth and reveals a scientific visual metaphor. It is **abstract art**, not a claim about an actual model result. Accompany with a real text heading, description and CTA in normal HTML over a stable background. No 3D text as sole content.

### Progressive enhancement ladder
1. **Baseline:** exquisite static poster/illustration + real semantic content (loads with no JS, no WebGL, reduced motion, no pointer, low memory).
2. **Simple animation:** lightweight CSS transform/opacity and SVG details where supported. Respect `prefers-reduced-motion` and user pause control if continuous.
3. **Optional 3D enhancement:** dynamically import a carefully optimized Three.js/React Three Fiber **island** if the approved concept genuinely benefits. Never put WebGL across all routes or in the default document bundle. Prefer a single canvas on homepage, not one per card.
4. **Fallback:** detect context creation failure, backgrounding, slow frame pacing, battery/low-power proxies as available, and render the static poster without error.

Use the simplest tool for the job: CSS/SVG for microinteractions; Rive/Lottie for authored vector pieces when licensed, measured and CSP-compatible; WebGL/Three.js for true 3D only. Do **not** add GSAP, Lenis, Framer Motion, Rive and Three.js simultaneously without strong evidence. Avoid scroll hijacking.

## Implementation rules for WebGL
- Client island isolated in `features/hero-scene/`; lazy-load once visible or when browser is idle (without delaying LCP text/hero poster).
- Serve compressed geometry/textures and cap pixel ratio (e.g. 1–1.5 after testing). Prefer simple procedural geometry/shaders with known safe inputs; set frame budget, texture/triangle budgets in an ADR once measured.
- Respect `ResizeObserver`, orientation, tab visibility, app unmount, context loss/restoration; release GPU buffers/textures, dispose listeners, cancel animation frames. Do not leave canvases running off-screen.
- Prevent pointer trapping, keyboard focus theft, unbounded particle growth, scroll lag and GPU overheating. Never animate layout metrics that cause CLS.
- Renderable should support screen readers by using adjacent explanatory text; canvas is decorative with appropriate accessible semantics unless it offers an actual keyboard-operable interaction.
- Check WebGL-disabled browser, iOS Safari, Android mid-range and desktops. Provide a meaningful non-3D equivalent.
- Prefer transform/opacity for UI transitions and test long text, user interaction, resizing and reduced motion.

## Suggested interaction inventory
| Component | Intent | Accessibility/fallback |
| --- | --- | --- |
| Hero | Atmospheric focus/parallax responding subtly to pointer | Static hero poster + no effect in reduced motion |
| Research theme cards | Lens/focus reveal on hover **and focus** | Visible summary on touch; no mandatory hover |
| Publication filter | Smooth reordering / crossfade | Announce count updates; keyboard form controls |
| Mobile menu | Clean open/close transition | Focus trapping where appropriate; escape closes; scroll restored |
| Event timeline | Temporal emphasis without constant motion | Standard chronological list remains semantic |
| Page entrance | One modest heading entrance | Remove in reduced motion; no invisible text before hydration |

## Motion timing guidelines (design hypotheses)
Micro: ~120–220ms; cards/menus: ~180–350ms; scene transitions: ~400–800ms when not blocking navigation. Use consistent easing and distance under ~20px for ordinary UI. There is no requirement for every section to animate. Ensure reduced-motion really disables parallax, auto-rotation and prolonged transition.

## Measurable pass/fail
- Site still looks intentional and **functions completely** without WebGL and in reduced-motion mode.
- The scene never blocks scrolling, selection, CTA, input, focus or reading.
- Avoid heavy main-thread long tasks and target smooth interactions on test devices; do not claim “60fps” unless measured on representative hardware.
- LCP/INP/CLS budgets defined in `09_ACCESSIBILITY_PERFORMANCE_SEO.md` apply, even if the scene must be simplified or removed.
- Human review approves the **aesthetic**, not just code correctness. If visuals look generic or “tech demo-ish”, go back to art direction rather than adding libraries.
