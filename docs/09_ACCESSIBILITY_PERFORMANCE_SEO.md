# 09 — Accessibility, speed, SEO and graceful degradation

## Accessibility baseline: WCAG 2.2 AA
Aim for **WCAG 2.2 Level AA** and document anything not yet verified. Automated a11y tests are necessary but cannot certify conformance. Manually test keyboard, screen readers, touch and reduced motion. W3C reference: https://www.w3.org/TR/WCAG22/

**Page shell:** semantic headings/order and main/nav/footer landmarks; visible skip link; meaningful title; focus outlines; proper language; no outline removal without equivalent. Navigation must work with tab/shift-tab, Enter/Space, Escape and mobile gestures. No inaccessible megamenus.

**Contrast:** at least 4.5:1 normal text, 3:1 large text (and applicable UI focus/component requirements). Measure actual blended contrast with overlays and dark/light contexts. Never rely on colour alone for status or research categories.

**Forms:** explicit labels, instructions, error announcement, autocomplete, large enough targets, accessible challenge alternative, success/error clarity. Avoid placeholder-as-label.

**Motion:** honor `prefers-reduced-motion: reduce`; provide a control to stop unavoidable persistent motion; no sudden flashing, jumpy focus movement or animations hiding content. Core reading and links work without JS/WebGL.

**Images/media:** scholarly figure captions and meaningful alt (describe the takeaway, not “image”); portraits alt with person context; purely decorative imagery has empty alt. Captions/subtitles and transcripts for video/audio if published. No media autoplay with sound.

**Content:** plain English or accurately edited copy, predictable controls, readable line length/spacing, no horizontal scrolling at 320 CSS px, 200% zoom and responsive reflow.

## Performance budgets
Use Lighthouse CI/lab profiles as warnings/gates **and** real-user monitoring (RUM) for live outcomes if privacy-approved. Core Web Vitals at p75 per mobile/desktop (real-user when statistically meaningful):
- **LCP <= 2.5 seconds**;
- **INP <= 200 ms**;
- **CLS <= 0.1**.
These are standard good-experience thresholds, **not a guarantee** on all connections. Reference: https://web.dev/articles/vitals/

Proposed build-specific budgets (refine on representative devices):
| Metric | Target |
| --- | --- |
| Public text, nav, essential CTA | Server-rendered, visible without waiting for 3D |
| Initial-route client JS (gzipped) | Aim < 170 KB on content pages excluding necessary framework/runtime; document actual bundle |
| WebGL extra code | Separate async chunk; never on publication/people listing by default |
| Hero key media | Optimized and responsive, preloaded only when truly LCP |
| CLS | Set dimensions/aspect-ratios for all posters, portraits, figures and canvases |
| Client long tasks | Minimize; investigate > 50ms tasks during interaction |
| Third-party scripts | Zero by default; justification, consent and load strategy required |

The JavaScript byte budget is a **project target**, not an industry standard and may require adjustment after framework measurements. Do not use Lighthouse “100” as an excuse to remove meaningful content, cheat with blank pages, or disable progressive enhancements; measure realistic throttled desktop/mobile.

## Speed implementation
- Prerender research/publications/people pages where practical; cache safely, incremental regeneration only if content source requires it.
- Defer noncritical 3D and heavy animations; avoid global JS libraries and full-page client rendering. Split route bundles intentionally.
- Optimize photos/video/3D textures, serve AVIF/WebP variants when supported and fallback types, use `sizes` and responsive `srcset`, lazy-load below fold.
- Self-host licensed fonts when possible, subset weights, use `font-display: swap`/Next font; limit faces and prevent layout shifts.
- Avoid layout-thrashing scroll handlers and unbounded ResizeObservers; use passive events where appropriate, cancel listeners and animations.
- Test 3G/slow-4G equivalents, mobile mid-range device, disabled JS, low bandwidth, WebGL failure, missing asset, offline visit (no claim of offline PWA unless built).

## Discoverability and accessibility SEO
- Unique page `<title>`, meta description, canonical URL, social preview metadata, and Open Graph image with actual approved artwork.
- Semantic H1, structured publication authors, dates with `<time datetime>`, internal links, pagination, accessible text alt.
- `sitemap.xml`, `robots.txt`, redirect map and custom 404. Do **not** expose private routes in sitemap; robots is not access control.
- JSON-LD only where accurate and supported; avoid claiming third-party ratings/awards. Organization/ResearchOrganization markup only with verified institutional name/address/links; Article/ScholarlyArticle where appropriate and schema valid.
- Maintain old->new route redirects and canonical URL decisions to preserve legitimate discoverability; no hidden keyword text or auto-generated spam content.
- No external social embeds/analytics by default; evaluate privacy, consent and CSP effects before inclusion.

## Testing gates
Playwright + `axe-core` checks on representative routes; human keyboard-only passes; NVDA/VoiceOver smoke tests; Chrome/Firefox/Safari and mobile; LCP/INP/CLS evidence with test method recorded; automated metadata/link checker. Reject keyboard traps, illegible overlays, autoplay audio, broken focus, invisible no-JS content, failing budget without documented decision.
