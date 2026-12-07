# 10 — Test pyramid, acceptance scripts and human QA

## Test philosophy
AI often generates code that compiles but is incorrect in real browsers. Validate **behavior, failure states, source accuracy, performance and appearance**. A screenshot is necessary for visual design; a test assertion is necessary for functionality. Never say “tested” unless the tool actually ran and output was read.

## Testing layers and examples
| Layer | What is covered | Recommended approach |
| --- | --- | --- |
| Static checks | TS strict, import boundary, lint, formatting, secret hygiene | `npm run typecheck`, `lint`, `format:check`, scans |
| Unit | Date/time formatting, bibliography model, validators, slugs, filters, URL sanitizer | Vitest and pure functions |
| Component | Navigation state, focus, accessible filters, cards and form messages | Testing Library + accessibility assertions |
| Integration | Content adapter loads/validates all records; routes and metadata | Node integration tests and build |
| E2E | Real browsing through hero -> research -> publication; mobile nav; fallback; errors | Playwright browser suite |
| Accessibility | Axe automated and manual screen reader/keyboard | `@axe-core/playwright` + human sessions |
| Visual regression | Desktop/mobile approved reference screenshots | Playwright screenshot baseline reviewed intentionally |
| Performance | Lighthouse, bundle analyzer, Web Vitals and profiling | CI/staging plus representative real device |
| Security | SAST/SCA/secret scan; header validation; authorized staging tests | CI + explicit owner-approved security review |

## Example E2E scenarios Codex MUST implement
1. Visitor on 390px mobile opens menu, presses Escape, reopens, follows Research, returns without scroll lock/focus loss.
2. Publication listing filters by area/year, query returns deterministic matching result; reset restores list; keyboard user hears result count; empty result explains clearing filters.
3. Publication detail displays true author order, venue/year/DOI from fixture; invalid slug returns 404 (not broken layout); malicious-looking textual title is rendered as text.
4. Events switch upcoming/past, correctly order timestamps near midnight with `Asia/Dhaka`, show honest upcoming empty state when none, never fabricate events.
5. No JS/disabled WebGL/reduced-motion: text, nav links and all essential information remain available, poster substitutes scene, no errors.
6. Broken headshot/content asset: designated placeholder has accessible alt or neutral fallback; no broken layout.
7. Contact/join when unapproved: no live submit, clear status; when approved: validation, abuse throttling, real sandbox delivery, network failure and retry conditions.
8. Navigation via keyboard: logical focus order, skip link, focus appearance and no focus traps, to be manually confirmed with reader tests.
9. Old URL redirect fixtures resolve to intended canonical page, no chains or lost slug.
10. Every page has unique metadata and no production placeholder/fake CTA.

## Device/breakpoint matrix
- Widths: **320, 375/390, 768, 1024, 1440, 1920** CSS pixels; reflow at 200% zoom and different device pixel ratios.
- Browsers: current Chrome, Firefox and Safari; iOS Safari and Android Chrome on at least one real/representative device.
- Input: touch, mouse, keyboard-only, screen reader; pointer hover unavailable; landscape rotation.
- Preferences: `prefers-reduced-motion`, forced color/high contrast when practical, light/dark only if explicitly supported.
- Network/CPU: slow 4G, offline/failing image, throttled CPU, repeat visit/warm cache; iOS WebGL context loss.

## Human review form — complete for every milestone
```md
### Test session
- Build/commit:
- Preview URL (authorized):
- Reviewer + date:
- Device, OS, browser, width, zoom:
- Scenario and expected result:
- Observed actual result:
- Screenshot/video artifact location (no PII):
- Severity: blocker/high/medium/low
- Reproduction steps:
- Owner/next action:
- Re-test after fix and result:
```

## High-risk AI omissions to target explicitly
- Works with default fake data but breaks on real long Bengali names, punctuation and multiple author lists.
- Generated text invents publications, laboratories, awards, labs or “partners.”
- 3D loads but blocks click targets/keyboard, consumes resources offscreen or fails on mobile.
- Client validation exists but server validation and rate limit are absent.
- Loading spinner never resolves or “success” appears before provider acknowledges submission.
- `target=_blank` without correct link behavior, unsafe image URL, unescaped Markdown/link.
- Focus trapped in closed mobile menu; Escape key not implemented; on mobile menu overlays content without closing.
- CSP/headers configured in dev but missing on deployed platform; `.env` accidentally exposed.
- Metadata generated identically for all pages; old URLs accidentally discarded.
- Tests mocked so heavily they cannot fail; “all tests pass” with zero meaningful assertions.
- Uses WebGL demo assets whose ownership/asset licenses are unknown.
- Dependency scan finds issue and agent merely suppresses it.

## Bug triage and release blockers
- **Blocker:** PII leak, security-critical issue, no accessible site navigation, broken TLS, fake research/person claim, app crash, unrecoverable deployment failure, missing required institutional approval.
- **High:** broken join/contact if advertised active, poor real-device performance, keyboard nav errors, essential mobile layout broken, wrong event dates.
- **Medium:** visual mismatches, smaller content errors, noncritical animations.
- **Low:** fine polish. Never hide unresolved findings; put them into release notes with ownership and explicit risk acceptance.

## Completion outputs
Per phase Codex supplies commands and exit results, affected URLs, screenshots and notes about exactly which manual checks the human must perform. Evidence and source of truth win over agent confidence.
