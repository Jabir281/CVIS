# Phase 0 risk register

Date: 2026-10-25. Status: **OPEN planning risks; no implemented controls or passing security audit claimed**.

Owners below are required roles, not assigned people. Mitigation and verification are future work unless explicitly identified as the current no-action boundary. References: [docs/07](../07_SECURITY_AND_THREAT_MODEL.md), [docs/08](../08_FORMS_AND_PRIVACY.md), [docs/09](../09_ACCESSIBILITY_PERFORMANCE_SEO.md), [docs/17](../17_REPLACEMENT_AND_CUTOVER.md).

| ID / priority | Risk and consequence | Safe default / planned mitigation | Closure evidence / owner / gate |
| --- | --- | --- | --- |
| R01 / Critical | Unapproved deployment or DNS change disrupts university service or implies institutional endorsement | Local/private work; no university marks without permission; no production operations | Sponsor and IT written approval, named operator, reviewed window; BLOCKED for release |
| R02 / Critical | Incomplete replacement loses content, deep links, attachments or incoming applications | Full export and per-URL map; preserve existing system; identify workflows and delta migration | IT/content owner approve complete map, staging redirect tests, encrypted backup/restore rehearsal and rollback; BLOCKED before cutover |
| R03 / Critical | Join/contact exposes student/applicant data or claims false success | No collection/backend/PII fixtures; approved public instructions only | Data controller approves fields, purpose, recipients, retention/deletion and notice; sandbox delivery and timeout/retry/abuse tests; BLOCKED for intake |
| R04 / High | Stale or fabricated roles, research, counters and partners harm trust | Draft-only sources; suppress unverified claims; deduplicate with review | Content owner verifies bibliography, roles and dates; shared schema/content tests; BLOCKED for unapproved records |
| R05 / High | Unlicensed logos, portraits, research figures or fonts | Unapproved text concept and original labeled abstract art only | Rights/consent/attribution manifest approved by institutional/content owners before publication |
| R06 / High | Markdown, links or query handling enables injection/open redirects | Safe renderer/schemes, escaping, fixed redirect map, no arbitrary fetch/MDX | Engineering: malformed and malicious-looking text/URL tests, CSP/build review; local/authorized staging only |
| R07 / High | Dependency/CI compromise or leaked credentials | No installations in Phase 0; later verified versions, lockfile, least privilege, secret manager, no fork secrets | Engineering/IT: SCA/SAST/secrets/license checks, pinned workflows, artifact inspection and protected branch evidence |
| R08 / High | CSP weakens or disappears in deployed environment; static rendering/cache conflicts | Decide tested hash/nonce approach without broad bypass; no unsupported header claims | Engineering/IT: production-mode local and authorized staging response tests, caching evidence and ADR |
| R09 / High | Keyboard traps, low contrast, inaccessible motion or empty no-JS pages | Semantic baseline, real links, focus controls and static scene fallback | QA: axe plus manual keyboard/screen reader/touch, 320px and 200% reflow, reduced motion/no-JS checks |
| R10 / High | 3D/media/bundles delay reading or exhaust mobile GPU | Optional one lazy scene; dimensions, resource cleanup, poster, budgets | Engineering/design: measured bundles, throttled/real-device profiling, no-WebGL/context-loss/background tests; simplify/remove if failing |
| R11 / High | Generic or unapproved design scales across many pages | Three distinct concepts; human selection; freeze reviewed vertical-slice principles | Art director/project owner: desktop/mobile boards and screenshot discrepancy resolution before page families |
| R12 / High | Hosting/runtime assumptions prevent deployment or recovery | Provider-neutral architecture; no guessed static-export or hosting choice | IT: runtime/TLS/header/CDN/staging constraints, recovery method, backup owner and restore drill; BLOCKED for deployment |
| R13 / High | Hidden tracking, analytics or monitoring leaks visitors' data | No scripts/embeds/session replay; approval required even for operational monitoring service | Privacy/IT: service inventory, retention/access review, redaction and request inspection on authorized environment |
| R14 / Medium | Partial/cached text inventory mistaken for a full visual/content audit | Evidence labels and missing-export list; no current-menu/logo claims | Project owner/QA: browser desktop/mobile inspection and export reconciliation; visual audit BLOCKED now |
| R15 / Medium | Event timezone, long names, duplicates or missing media break real content | Typed optional fields, Asia/Dhaka-aware display, stable IDs and honest empty states | Engineering/content owner: midnight/cancelled/unknown-date fixtures, Unicode and long titles, missing DOI/photo, deterministic filters |
| R16 / Medium | Untracked changes and unclear maintenance handoff | Folder currently lacks Git; plan Git and protected remote in foundation, no automatic public remote | Maintainer: reviewed history, clean reproducible install and second-developer content edit exercise |
| R17 / High | Tests pass while actual design, accessibility or release behavior fails | Require behavioral failure cases, screenshots and human evidence; never label blocked checks passed | QA/IT: requirement-to-test evidence, browser/device reviews, deployed header checks and signed gates |
| R18 / High | Informational prototype is mistaken for permission to drop required joining/application intake at launch | Owner explicitly requires continuity; existing form unchanged; new processing blocked until approved | CVIS/data owner/IT confirm required workflow, recipient, transition and in-flight submissions; launch BLOCKED if a required intake path is lost |

Phase 1 update: three inspectable concepts and a contrast/source-check report now exist; human selection, legacy visual evidence and real-browser QA remain pending. This reduces the text-only-design risk but does not close R09/R10/R11/R14/R17. See [design-review.md](design-review.md).

## Three biggest risks for the owner

1. **Institutional and operational readiness (R01/R02/R12):** ownership, hosting and tested recovery are unknown; replacing the same hostname must not interrupt existing services.
2. **Content and migration integrity (R02/R04/R05):** the public inventory is incomplete and facts/assets lack fresh owner approval; a polished replacement could otherwise lose links or publish inaccurate claims.
3. **Personal-data handling (R03/R13):** legacy forms request sensitive applicant information; copying those forms without approved processing would introduce obligations and risks the project has not resolved.

## Verification boundaries and release stops

- No active scanning, fuzzing, authentication probing, submission testing, traffic/load testing or other security tests against the live CVIS/university services. Future security work targets our local or explicitly authorized staging systems only.
- Future threat model must map assets, actors and browser/content/CI/hosting/provider trust boundaries; evaluate OWASP ASVS/Top 10 applicability against official current guidance at implementation. This plan is not certification or a live-site vulnerability report.
- Stop release for exposed secrets/PII, high/critical exploitable issues, broken TLS, inaccessible core navigation, fabricated content, missing permissions, untested staging/restore or broken advertised intake. No blanket ignored checks or automatic risk acceptance.
- Closure requires actual evidence, named responsible role/person, review date and approval reference. Unknown owners remain BLOCKED for dependent operations. Track accepted residual risk and expiry explicitly; this document accepts none.
