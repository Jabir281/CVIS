# 19 — Manual test script for YOU (while Codex codes)

You do not need to know how to program to test the website. **Repeat these checks after each relevant phase.** Codex's green test report is evidence, not a substitute for your eyes or university release approval. Write bugs with the Fix prompt in `docs/18_COPY_PASTE_CODEX_PROMPTS.md`.

## Before testing

1. In VS Code ask Codex, "What exact command starts this app locally?" Run it (usually `npm run dev`). Open the displayed URL (usually `http://localhost:3000`).
2. If you see a blank page or errors, copy the terminal/browser error, note the page and device, and use the Fix prompt. Don't let Codex hide console errors or remove tests.
3. In Chrome/Edge: right-click website > **Inspect** > **Toggle device toolbar** (phone/tablet icon). Set width to `390px`, then `320px`, and test. Real phone testing is even better.
4. Every time you see a bug, record: **URL, screen width/device, 3 steps, expected result, actual result, and screenshot**.

## Phase 2 — Foundation check (5–10 minutes)

- [ ] Local server runs and homepage loads without blank screen or terminal errors.
- [ ] Every visible nav item can be clicked; no links using only `#` or `javascript:` as placeholders.
- [ ] At 390px phone width, menu opens/closes; clicking route closes it; screen doesn't scroll sideways.
- [ ] Keyboard: press `Tab` repeatedly; focus is visible and in logical order. `Enter`/`Space` activates appropriate controls; `Esc` closes menu if applicable.
- [ ] Skip-to-content works; links/buttons have understandable labels.
- [ ] Header/footer design consistent, logo is authorized or uses a safe text mark.
- [ ] Codex shows actual `lint`, `typecheck`, `test`, `build` results, not only "should pass".

## Phase 3 — Premium-design gate (10–20 minutes)

- [ ] Compare 1440px and 390px homepage to **approved** Figma/prototype screenshot; layout is not a generic repetitive AI landing page.
- [ ] Typography looks deliberate, readable and consistent; long headings don't clip at 320px.
- [ ] Hierarchy instantly explains this is CVIS: a **research lab for computer vision and intelligent systems**.
- [ ] Hero illustration/3D actually reinforces research; not decorative random machinery and no fake charts/claims.
- [ ] Visible interactions feel smooth; nothing flickers, jumps or blocks scrolling; no scroll-jacking.
- [ ] Content has real point of view, credible research, meaningful calls to action; no invented collaborations or awards.
- [ ] Touch targets aren't tiny; hover-only details are still accessible on phone.
- [ ] Enable reduced motion in device/OS preferences; hero remains understandable and usable.
- [ ] Loading on moderate phone/network isn't painfully slow; no full-screen loader for normal reading content.

**If any major checkbox fails, stay in Phase 3 and use the Design Correction prompt.**

## Phase 4 — Page acceptance checks (repeat every page family)

| Area | What you should do | Expected |
|---|---|---|
| Research | Homepage -> Research -> one topic -> related publication | All routes work and real topic relates to actual publication |
| Publications | Filter by year/topic, search phrase, clear filter | Correct results, empty state, no invented DOI; real external paper opens |
| People | Switch between faculty/assistants/students/alumni | Correct names and roles after review; empty/missing photos handled |
| Events | Open Upcoming/Past; try a year with no events | No fake upcoming event; date/time shown clearly |
| About | Read facilities, mission, directors | No stale numbers, fake partners or inaccurate titles |
| Join Us | Read requirements; try submission only if approved | Either safe truthful informational state or real validated workflow |
| Contact | Tap email and phone, verify address | Opens real channel; only approved contact details |
| 404 | Visit a made-up path e.g. `/this-page-does-not-exist` | Helpful accessible 404, not a blank error page |
| Deep links | Paste a publication/person/event URL into new incognito tab | Works directly, not just when clicking from homepage |
| Old routes | Test mapped old URLs on local/authorized staging | Stable 200 or correct single permanent redirect to related page |

For every page: mobile 390px and 320px, 200% zoom, dark/light if supported, keyboard focus, no sideways scroll, correct heading order, no broken imagery, descriptive page title, footer/nav consistency.

## Phase 5 — Animations / 3D / failure-state checks

- [ ] Try on a phone; scroll, tap, go back, rotate device. It should remain usable.
- [ ] Set reduced motion: nonessential motion stops or simplifies; content and UI remain accessible.
- [ ] Simulate WebGL failure in dev setup or ask Codex to demonstrate fallback. No page crash or invisible headline.
- [ ] Toggle JavaScript off in a test browser profile where practical: important content is still readable, or limitation is clearly documented and acceptable.
- [ ] Inspect a browser with low-power mode; try throttled CPU/network in DevTools: no extreme lag.
- [ ] Use keyboard with hero in view: 3D canvas does not trap focus, block buttons or hijack scroll.
- [ ] Confirm large 3D files are lazy-loaded; optional scene does not block first content.

## Phase 6 — Forms and privacy (ONLY if approved to test)

**If live forms are not institutionally approved:**
- [ ] Join/contact page does **not** pretend to submit or store data; no fake "Application sent" notification.
- [ ] Approved contact channels and next steps are explained in plain language.
- [ ] No PII is collected locally or sent to unknown analytics services.

**If a live form and sandbox/test destination ARE approved:**
- [ ] Required-field empty submission: specific accessible validation appears.
- [ ] Invalid email/too-long input: rejected with helpful error; typed text isn't lost.
- [ ] Valid **synthetic test data**: network succeeds and correct approved test recipient/backend receives exactly one record.
- [ ] Simulated timeout/server failure: shows real error, not false success, and retry guidance.
- [ ] Duplicate submission/click-spam: appropriately limited or idempotent where necessary.
- [ ] No student ID/email appears in URL/query params, console output, analytics or public logs.
- [ ] Privacy notice, processing purpose, recipients and retention/contact for deletion have institutional sign-off.
- [ ] CSRF/origin, server-side validation, abuse/rate limit and provider errors are tested by Codex locally or on authorized staging.

## Phase 7 — Review code checks without being a programmer

Tell Codex to run the **actual scripts in your `package.json`**, and paste results into `docs/implementation/release-evidence.md`. Typical commands (change them only if project scripts differ):

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
npm audit --omit=dev
```

A build passing does **not** prove security. Security code reviews, actual deployed HTTP headers/TLS, backups, secure configuration, vulnerability alerts, abuse controls and hosting access controls must also be reviewed by qualified people. Vulnerability scanner warnings need triage, not a blanket ignored status. No attacking public CVIS or university infrastructure without written authorization.

**Independent human QA:**
- [ ] Chrome/Edge desktop; Firefox desktop; Android/iPhone Safari/Chrome if available.
- [ ] 320px, 390px, tablet ~768px, desktop 1440px, large desktop.
- [ ] Keyboard-only; 200% zoom; high contrast/reduced motion; basic screen reader where available.
- [ ] Lighthouse or similar on representative production-like builds (not dev server); real field performance when available.
- [ ] All old-to-new URL mappings tested on staging/production; no indiscriminate redirects to homepage.
- [ ] No placeholder headings, fake data, unlicensed visuals or unapproved CVIS logos.
- [ ] No `console.log` with secrets or applicant fields; no `.env` files in git; no exposed debug pages.
- [ ] Direct new link works in fresh browser session; metadata and sitemap consistent.

## Phase 8 — Staging and launch acceptance

Only test an authorized, access-restricted **staging** site. A live site deployment is approved separately by CVIS/BRACU IT. Use `docs/17_REPLACEMENT_AND_CUTOVER.md`.

- [ ] Same-domain launch routing plan reviewed: final URL is `https://cvis.bracu.ac.bd/`.
- [ ] Actual staging pages work over HTTPS with required headers; no deployment-only broken fonts or API URLs.
- [ ] Staging isn't indexed by public search and isn't publicly accessible without authorization; `noindex` alone is not protection.
- [ ] Old site/database/media backups + **restore rehearsal** verified by owner; old site untouched up to cutover.
- [ ] Live form test passed on approved sandbox; controls and ownership finalized, or forms disabled with honest UI.
- [ ] University owner signs off on logo/assets, content, hosting, security, privacy and release window.
- [ ] Named release operator and rollback operator agree triggers and exact rollback plan.

## Copy this bug-report format into the Codex Fix prompt

```text
Page URL:
Device/browser:
Width:
How to reproduce (steps 1-3):
Expected result:
Actual result:
Screenshot/terminal error:
Severity: BLOCKER / HIGH / MEDIUM / LOW
```

**Severity guide:** BLOCKER = data exposure, destructive behavior, crash, broken entire site or crucial workflow. HIGH = broken page/critical UX, inaccessible navigation, missing required content or bad redirect. MEDIUM = usability/layout issue without major loss. LOW = small visual polish. Blockers and unresolved high-severity issues must prevent production release.

## Your simple sign-off record (copy after each phase)

```text
Phase:
Date:
What I personally tested:
Screenshots or notes:
Passed:
Failed:
Known limitations:
My decision: APPROVE / CHANGES REQUIRED / BLOCKED
```
