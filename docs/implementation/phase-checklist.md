# Phase gates and evidence checklist

**Update 2026-10-26:** Sources supplied; foundation/homepage/three-scene vertical slice authored. Eleven Node tests and content validation pass. Production build attempted and blocked by missing Next executable; registry/Corepack downloads fail with EACCES. No browser screenshot gate passed. Full page-family expansion remains pending that gate. See [current handoff](FINAL_HANDOFF.md).

**Current status, 2026-10-25:** The final directive authorizes implementation against the selected Stitch references. Foundation assets and three focused Node tests now exist; the full application is not implemented. Empty reference files and unavailable package/Git connectivity block continuation. See [current evidence](FINAL_HANDOFF.md) and [ADR 001](../decisions/001-approved-stitch-implementation.md). Earlier phase statuses below are historical, not a new approval requirement.

Date: 2026-10-25. **Phase 0 approved for Phase 1 Design Exploration only. Three local design directions are presented for review; none is selected.** No Phase 2 implementation or deployment is authorized. Owner clarifications are recorded in [decisions.md](decisions.md).

Status vocabulary: PASS = evidence observed; FAIL = criterion checked and unmet; BLOCKED = prerequisite/approval/access missing; NOT RUN = future work. No phase advances automatically. The final human review follows [docs/19](../19_HUMAN_TESTING_PLAYBOOK.md).

| Phase | Pass conditions | Fail / stop conditions | Required evidence and approval | Current status |
| --- | --- | --- | --- | --- |
| 0: Discovery | All instructions read; five artifacts cover audiences/routes/content/architecture, preliminary inventory, risks and decisions; safe boundaries explicit | Missing required plan, invented approvals or complete-audit claims; any app scaffolding or live mutation | Document checks and user scope approval; browser visual inspection limitation must be resolved before visual conclusions | APPROVED for Phase 1 only; browser visual audit remains BLOCKED |
| 1: Art direction | Three distinct Optical Editorial, Midnight Observatory and Museum of Experiments concepts; 1440/390 home, publication detail, component examples, motion/fallback storyboard, fonts/licenses and contrast | Single silent choice, generic template, unlicensed assets, fake research imagery, no mobile treatment | `design-review.md`, three local homes/details, width-controlled gallery; complete legacy audit before final direction selection | ARTIFACTS READY FOR REVIEW; browser QA/legacy visual audit BLOCKED; no direction selected |
| 2: Foundation | Verified compatible versions, strict TS, one content layer, tokens/shell, accessible nav, metadata/404/error, executable scripts/CI and security baseline | Fake checks, bypassed lint/types/CSP, exposed secrets, broken nav, unapproved services | Actual install/dev/build/format/lint/type/unit/integration/minimal E2E results; local preview and human keyboard/mobile review | NOT RUN; requires approved direction |
| 3: Vertical slice | Excellent hero and one research feature match approved frames; sourced content and responsive semantic baseline | Poor composition, hidden no-JS content, missing keyboard/reduced-motion states, unverified claims | 1440/390/320 screenshots and discrepancy log; relevant tests; human quality approval before scaling | NOT RUN |
| 4: Page families | One family per reviewed increment; shared verified content; all required page/policy/error states, metadata and approved redirects | Duplicate hardcoded records, fabricated data, broken deep links/filters, inaccessible state or silent missing content | Per-family content review, unit/integration/E2E and screenshots; 5 manual checks per family; CSV route map | NOT RUN |
| 5: Motion / optional 3D | Approved motion improves meaning; optional single lazy scene, poster, resource cleanup and measured budgets | Scroll/focus trapping, overheating/lag, eager 3D on content routes, broken reduced-motion/no-WebGL behavior | Before/after bundles, device profiles, context-loss/unmount/background/fallback tests; human phone review | NOT RUN; can pass with documented approved 2D/no-3D choice |
| 6: Content and forms | Content/rights audit signed; any required legacy application workflow has approved continuity; approved live integration tested on sandbox OR explicit owner-approved non-collecting launch behavior | Silent loss of required applications, fake success, unknown recipient/retention, PII in logs/fixtures, unverified advertised flow | Owner workflow/privacy/content review; if enabled: server validation, size/rate/origin/CSRF tests, failure/retry/idempotency and acknowledged delivery | NOT RUN; new live collection BLOCKED; existing live workflow untouched |
| 7: Hardening and QA | Requirement-to-test traceability; all relevant checks and build pass; content, a11y, performance, security and maintainability reviewed | Untested claims, unresolved blockers/high exploitable risk, blanket suppression, inaccessible navigation | `release-evidence.md`, exact commands/results, screenshots, ASVS applicability, qualified review and second-developer exercise | NOT RUN |
| 8: Protected staging and release readiness | Approved restricted staging, tested real responses/assets/redirects, verified backup/restore, named operators, reviewed rollback and window | Unknown hosting/ownership, no restore, public staging, broken TLS/critical workflows, no institutional go/no-go | IT/content/privacy approvals; staging reports and provider-specific runbook. Production switch is a separate explicitly authorized operation | BLOCKED; no hosting/IT authorization |

## Cross-phase verification requirements

- Application checks after relevant code changes: format, strict types, lint, content validation, unit/component/integration tests, relevant E2E and production build. Only run actual scripts once created; no claim these exist now.
- Behavior: home -> research -> paper -> DOI; people -> profile/contact; mobile menu open/Escape/route/focus; deterministic filters/reset/zero results; no upcoming events; valid and invalid slugs; long Unicode names/titles; missing photo/DOI; network/media failure.
- Devices: 320, 375/390, 768, 1024, 1440 and 1920 CSS px, 200% zoom; Chrome/Firefox/Safari and representative iOS/Android; mouse/touch/keyboard/screen reader; reduced motion, no JS/WebGL, slow network/CPU.
- Project performance gates from docs/09: target LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1 at p75 when meaningful field data exists. Record lab method separately; initial content-route JS target <170 KB gzipped excluding necessary framework/runtime, with both application and total bytes reported. Do not pretend lab scores prove field INP or mobile FPS.
- Security/privacy: local or authorized staging only; SAST/SCA/secrets/license checks, content/URL negatives, approved CSP/security headers on real staging responses; no applicant data or secrets in test output. No analytics or live forms without approval.
- Production continuity: exact per-URL map and redirect tests, owner-approved handling of legacy workflows/in-flight submissions, protected staging plus noindex, encrypted backup and restore test, reviewed rollback triggers and monitoring owners.

## Phase 0 verification record

- Source reading: PASS for AGENTS, easy guide, README_START and every docs/00-20 Markdown file; filenames acknowledged in the plan.
- Scope: five documentation artifacts only; no application or dependency installation. No live mutation or security tests.
- Local repository check: `git status --short` failed with exit 1 because there is no Git repository. No diff/history evidence is claimed.
- Browser audit: BLOCKED. Edge unavailable and browser inventory empty. No screenshots captured.
- Public inventory: preliminary read-only text retrieval recorded with source links. Full sitemap/CMS export and content/rights approval remain BLOCKED.
- Build/lint/types/unit/integration/E2E/security tests: NOT RUN / not applicable to this documentation-only change; no app or scripts exist.
- Local Markdown validation: PASS, exit 0. An inline PowerShell check using `Test-Path`, `Get-Content -Raw -Encoding UTF8`, Markdown-link regex matching, `Get-ChildItem -LiteralPath docs -File -Filter '*.md'` and `rg --files --hidden -g '!.git/**'` verified all five nonempty artifacts, every local Markdown link, all 21 source acknowledgments, worksheet A-M, safe defaults D01-D16 and phases 0-8. Observed workspace: 29 Markdown files and no application files. This checks document structure/coverage, not institutional approval or content accuracy.
- Human review: subsequently APPROVED for Phase 1 only, subject to nine clarifications in decisions.md. This approval does not close the outstanding audit or institutional blockers.

## Phase 1 verification record

- Deliverables: comparison gallery, three responsive homepage concepts, three publication-detail specimens, five original SVGs, shared draft data, styles/interaction scripts, provenance and design review.
- Source checks: `python design/phase-1/validate_prototypes.py` passed after creating the initially missing design-review link target; all seven HTML views, local assets/links/fragments and 24 contrast pairs pass. JavaScript syntax checks passed for both scripts.
- Actual browser screenshots, rendering, assistive technology, keyboard/touch execution, real device performance and legacy visual audit: BLOCKED / UNVERIFIED, because browser inventory returned `[]`.
- Detailed limitations, final verification and inspection instructions: [design-review.md](design-review.md). No full website, dependency installation, data-collection endpoint or deployment was created.
- Stop gate: human inspects all three, supplies/reviews missing legacy visual evidence and selects/refines a direction. Phase 2 remains unauthorized.

## Milestone sign-off template

```text
Phase and revision:
Reviewer / role and date:
Evidence paths and actual commands/results:
Manual device/browser/scenario checks:
Pass / fail / blocked findings:
Remaining owner actions and limitations:
Decision: APPROVE / CHANGES REQUIRED / BLOCKED
```

User phase approval is not institutional permission for university marks, personal-data processing, staging access or production release.
