# 18 — Exact Codex prompts, in the order YOU should use them

**Instructions for human:** Open the root folder in VS Code, open Codex in agent mode scoped to this project, and paste **one prompt at a time**. Never paste all prompts at once. Inspect output, run local preview, and approve before the next. Ask Codex to explain any terminal command before allowing elevated or destructive actions. Official university services are out of bounds unless individually authorized.

**Instructions for Codex:** Read `AGENTS.md`, `START_HERE_EASY_GUIDE.md` and **all** `docs/*.md`, including 17–20. All work happens in the project repo. The replacement website will serve the *same* public hostname `cvis.bracu.ac.bd` only after separate, authorized cutover. Any phase gated on an unanswered approval must remain blocked, but other safe work may proceed.

## Prompt 0 — Understand existing site; PLAN ONLY (paste first)

```text
You are my senior full-stack engineer, security engineer and implementation partner for an official-intended replacement of the existing BRACU CVIS public website at https://cvis.bracu.ac.bd/ . Work only in this local repository. The old public site MUST stay live and unchanged during development.

FIRST read AGENTS.md, START_HERE_EASY_GUIDE.md, README_START.md, and EVERY .md file in docs/ (00 through 20), not just their headings. Acknowledge each file by filename in a brief reading checklist.

DO PHASE 0 ONLY. Do not scaffold an app, install dependencies, edit the live site, test live-server security, modify DNS, create online forms or deploy anywhere.

1. Make docs/implementation/phase-0-plan.md with: user groups, site pages, old-to-new path strategy, content types, what appears on the legacy website, what requires verification, prioritized deliverables, high-level directory tree, dependency choices with rationale, and what I need to approve.
2. Make docs/implementation/migration-inventory.md starting from publicly visible CVIS pages (ordinary low-frequency viewing only). Label findings preliminary and identify missing authorized sitemap/CMS export.
3. Make docs/implementation/risk-register.md covering security, privacy, art direction, content accuracy, accessibility, performance, and same-domain website replacement.
4. Make docs/implementation/phase-checklist.md with explicit pass/fail conditions for Phases 0-8.
5. Make docs/implementation/decisions.md copying unknown/approved items from docs/20_DECISION_WORKSHEET.md. Do not invent approvals.
6. Write your recommendation for static-first Next.js TypeScript implementation and why hosting still needs an IT decision.

Then STOP and give me: a 10-line plain-English summary, the files created, your assumptions, 3 biggest risks, and exactly what I should review before Prompt 1.
```

**Your review:** Does the plan explicitly say **replace the current website on the same domain**? Are original publication/people/events pages accounted for? Does the security plan avoid unauthorized live-site scanning? If yes, say "Phase 0 approved" and use Prompt 1.

## Prompt 1 — Three visual directions and reviewable mockups (NO full build)

```text
PHASE 0 IS APPROVED. Do Phase 1 only. Read docs/03, docs/04 and docs/13. Create THREE materially different visual directions for the CVIS website using its research identity and approved institutional brand guidelines. Avoid generic AI agency landing-page aesthetics, giant meaningless gradients, recycled glass cards, fake device/AI stock photos, fake scientific data and contentless animation.

For EACH design direction provide: descriptive name, design rationale tied to computer vision research, color tokens with WCAG contrast checks, typography and font license plan, layout system, hero concept, publications list/detail treatment, people cards, mobile menu, meaningful interactions, 3D suitability, performance tradeoffs and asset/source provenance.

Produce viewable local visual concept previews or art-direction sheets for desktop (about 1440px) and mobile (about 390px). If you cannot create Figma files, say so and use HTML/CSS prototypes or images only when their medium is explicitly available; never claim to have made assets you didn't make. Show real screenshot evidence from your local prototypes if tools allow; otherwise tell me exactly how to view them.

DO NOT create all final application pages. Save a comparison and recommendation in docs/implementation/design-review.md. STOP and require my selection of one option or handoff to Figma/Penpot designer. Do not silently choose a design.
```

**Your review:** Compare ALL three on desktop and mobile. Pick a direction, not merely a color. If design quality is weak: get a Figma/Penpot designer to prepare 3–5 actual screens, export specs and put references in `design/reference/`. Use the following short approval message: `Approve Phase 1: use visual direction [EXACT NAME]. Approved reference files: [paths]. Please follow them strictly.`

## Prompt 2 — Create a runnable foundation, NOT all pages

```text
PHASE 1 APPROVED: use the recorded selected design direction in docs/implementation/design-review.md and any approved design/reference files. Implement Phase 2 only.

Create one maintainable Next.js App Router + TypeScript project with a locked compatible package manager, documented Node version, static-first content architecture, strict types and Zod-validated content, design tokens, global layout, accessible header/mobile menu/footer, error and 404 states, metadata, security-header baseline appropriate to deployment, automated tests and working CI checks. Keep page modules separated from content and server-only services. No unapproved logo/assets.

Implement scripts that ACTUALLY RUN: dev, build, lint, typecheck, test, test:e2e and format:check (or document the exact alternative if a script is not applicable). Configure source formatting and .gitignore; no secrets. Do not build submission endpoints, CMS, auth, 3D or every content page.

Run install, development/build, lint, types, unit tests and a minimal browser test. Fix failures, don't bypass rules. Output localhost command and URL, a file tree, all commands and REAL results, risks and a short manual checklist. STOP for my approval.
```

**Your review:** Open localhost. Test desktop/mobile navigation and keyboard operation. The code should have separate folders for pages, components, design tokens and content. `npm run build` / reported equivalent must succeed.

## Prompt 3 — Homepage quality gate

```text
PHASE 2 APPROVED. Implement Phase 3 only: the full responsive homepage hero and ONE real featured research section using approved mockups and verified public data. Make typography, spacing, composition, microinteractions, hover/touch/keyboard and mobile visuals genuinely high quality. Use authentic research context; don't invent counts, publications, faculty names or partnership logos. Keep meaningful semantic text visible without WebGL. Do NOT add 3D yet except a lightweight poster or art-directed prototype if approved.

Add tests for navigation, content rendering, reduced-motion and responsive constraints. Supply actual browser screenshot paths or clear reproducible capture instructions for 1440px, 390px and 320px views. Describe mismatches with design reference and fix the top issues. Run all existing checks and report actual exit statuses. STOP for human design approval before building other routes.
```

**Your review:** If you're not impressed, **do not move forward**. Ask to refine layout, fonts, media, white space and visual storytelling against the approved frames.

## Prompt 4 — ONE page family at a time; repeat with a new family name

```text
PHASE 3 APPROVED. Implement exactly ONE page family: [REPLACE THIS WITH about / research / publications / people / events / join / contact]. Use docs/02, docs/06 and docs/17 and existing design system.

Use real, sourced content only. Keep stable legacy paths when sensible; extend docs/implementation/legacy-url-map.csv and tests. Build all relevant states (missing media, no matching search result, no upcoming event, long names, 404, small screens, keyboard focus). For publications include authentic citations/DOI when verified, usable filtering and related topics. Keep data outside UI components. Add relevant metadata, accessibility, test coverage and empty/error states. No online form processing unless separately approved.

Run scripts and show exact outcomes. List content needing human verification. Provide browser URLs and 5 specific manual checks. STOP for my review. Do not implement the next page family yet.
```

**Suggested order:** `about` -> `research` -> `publications` -> `people` -> `events` -> `join` -> `contact`. In the Prompt 4 placeholder, write the family name; paste again only after approving the previous one. If new media is unavailable, use a graceful honest fallback, not fake photos.

## Prompt 5 — Motion / optional 3D, after real pages work

```text
ALL REQUIRED PAGE FAMILIES ARE APPROVED. Do Phase 5 only. Implement the approved purposeful CVIS interaction concept from docs/04 and selected design references. 3D is an optional progressive enhancement, NOT a condition for readable content/navigation.

If 3D is justified, build ONE lazy-loaded, well-contained and reusable scene with device capability safeguards, reduced-motion and WebGL-disabled fallbacks, resource disposal, capped pixel ratio and tested frame rates. If meaningful 3D cannot fit mobile performance/accessibility budgets, use a beautiful 2D/CSS/canvas alternative and document the trade-off. Avoid extra animation libraries unless verified necessary. Include screenshots, before/after bundles and profiling evidence. STOP for manual device review.
```

**Your review:** Does it look better with the animation? Is it smooth on an actual phone? Does every action work if `prefers-reduced-motion` is enabled? If not, request simplification/removal.

## Prompt 6 — Verify content, approve forms or leave them non-collecting

```text
Do Phase 6. Audit all publishable facts, image/logo permissions and provenance against docs/01, docs/06 and docs/17. Prepare human-review checklists. Verify that Join Us/contact matches institutionally approved behavior.

If I have NOT provided written approval/approved recipient, data retention and privacy notice for online collection, keep the website contact/join experience informational ONLY: no live backend submissions, database writes, external webhooks or fake success alerts. If I HAVE provided the approved data architecture, implement a server-only service adapter, strict validation, CSRF/origin protections as applicable, rate limiting and abuse controls, minimal PII collection, appropriate encryption/access controls, redacted logs, privacy copy, positive AND negative tests, and truthful submission confirmation. Never paste real applicant data into tests.

Return explicit status: LIVE FORM APPROVED & TESTED / FORM NOT ENABLED. STOP for human privacy review.
```

**Your review:** Test an invalid case and (only on approved test backend) a synthetic valid case. Check actual message delivery and privacy; do not use real student IDs in screenshots/logs/tests.

## Prompt 7 — Security and final feature QA

```text
Do Phase 7. Act as a skeptical senior reviewer. Evaluate every page and every requirement across docs/07-15 and docs/19, including server-side concerns, CSP, XSS risks, dependency advisories, security headers, auth or no-auth boundaries, PII, keyboard, contrast, mobile overflow, broken links, content/schema issues, accessibility, SEO, WebGL fallback and performance.

Implement and RUN legitimate automated tests against our LOCAL or AUTHORIZED STAGING site only: formatting, linting, typechecking, component/unit, integration, Playwright user paths, accessibility assertions, production build, dependency/secret scans, redirect mapping and content validation. Never attack, fuzz or load test the real existing public website.

Fix findings. For anything you cannot honestly verify, mark UNVERIFIED / BLOCKED with evidence needed; do not claim perfect security or fake a green status. Output docs/implementation/release-evidence.md with pass/fail/blocked gates and exact commands/output summaries. STOP for my manual review using docs/19_HUMAN_TESTING_PLAYBOOK.md.
```

**Your review:** Ensure `build` and all security-critical checks pass, inspect 320px phone, keyboard, browsers and user journeys. Ask human security/IT reviewer for deployment approval.

## Prompt 8 — Authorized staging, same-domain replacement plan; NO autonomous cutover

```text
Phases 0-7 are approved. The target is to REPLACE the existing website at https://cvis.bracu.ac.bd/ and preserve the hostname, verified content and deep-link continuity. Read docs/17_REPLACEMENT_AND_CUTOVER.md carefully.

First tell me which information about current hosting, DNS/IT approver, backup location, domain certificate, privacy/data ownership and approved deployment provider is still unknown. Do not guess infrastructure. If blocked, prepare a provider-neutral protected staging plan and exact list for BRACU IT, then stop.

If authorized staging exists, deploy ONLY to that staging environment using institution-approved credentials already supplied securely by its owner; do not expose them. Test actual HTTPS, headers, CSP, assets, robots/noindex + access restrictions, forms on synthetic data (if approved), SEO metadata, redirects, mobile and performance. Prepare the specific backup/restore evidence checklist, release version, change window, operator, smoke tests, logging/alert checks, postlaunch monitor plan and rollback instructions. Production routing/DNS/deployment changes require a separate explicit institution-authorized operation and human go/no-go decision. Never delete or overwrite the old website automatically.

Stop with a clear GO / NO-GO / BLOCKED assessment and evidence locations.
```

**Your review:** The university IT/deployment owner must confirm server/provider, backups, access, domain, exact cutover commands and rollback. If they cannot, **do not go live yet**. A ready repository is still a valuable completed development deliverable.

## Paste-anytime FIX prompt — exact bug repair, not regeneration

```text
BUG REPORT for the CURRENT phase; do not rewrite the whole site:
Page URL:
Browser/device + width:
Steps to reproduce:
Expected:
Actual:
Screenshot or console error (if available):

Find root cause, explain it in 2-3 sentences, change only relevant files, add a regression test, run actual checks and tell me the URL/actions to retest. Do not hide errors, disable checks or invent test outcomes.
```

## Paste-anytime DESIGN CORRECTION prompt

```text
This screen is not ready. Compare it with the selected design/reference; identify the 5 biggest differences in composition, typography, hierarchy, real-content storytelling, interaction and mobile layout. Improve those differences without generic gradient/glass-card patterns, fabricated content or breaking accessibility. Only modify this screen's shared design tokens and components where necessary. Give before/after screenshot paths and test results. Do NOT expand scope to other pages yet.
```

## Mandatory agent report after EACH prompt

- Stage completed and files changed.
- Exact commands executed and observed results (do not fabricate).
- Live local preview commands/URLs, screenshot paths where available.
- What passed, what failed, what is blocked and why.
- Security/privacy/content implications.
- **Exactly what the human should click/test next.**
- **Stop and wait for a human approval for the next phase.**
