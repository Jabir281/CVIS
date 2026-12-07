# Decisions and approval status

**Update 2026-10-26:** Reference files are now complete and inspected. Homepage vertical-slice source, scene modules, root Next configuration, validated content and tests are authored. Eleven Node tests pass. Build/browser/Git verification remains blocked on dependency and Git connectivity. See [ADR 002](../decisions/002-vertical-slice-and-rendering.md) and the current handoff. Empty-source statements below are historical.

**Current status, 2026-10-25:** The final implementation directive selects Stitch and authorizes local implementation, validation, commits and a gated push to `Jabir281/CVIS`. Earlier planning-only and unselected-design statuses below are historical and superseded. See [ADR 001](../decisions/001-approved-stitch-implementation.md) and [current handoff](FINAL_HANDOFF.md). Institutional approvals remain unresolved. Source exports are empty and package/Git connectivity is blocked.

Date: 2026-10-25. Sources: [decision worksheet](../20_DECISION_WORKSHEET.md), [safe defaults](../14_OPEN_DECISIONS.md), [primary prompt sequence](../18_COPY_PASTE_CODEX_PROMPTS.md).

**No institutional approval has been supplied.** Known product intent and authorized local planning are distinct from permission to publish, process data or change infrastructure. This file copies existing statuses; it does not resolve unknowns on the owner's behalf.

## Confirmed project instructions

| Item | Status / evidence | Scope |
| --- | --- | --- |
| Replace existing CVIS site | CONFIRMED by user-supplied instructions and worksheet | Product objective; not authority to alter production |
| Keep `https://cvis.bracu.ac.bd/` | CONFIRMED | Final hostname preserved after authorized cutover |
| Codex implementation with human review | CONFIRMED in worksheet and current request | Phase 0 approved; current instruction permits Phase 1 Design Exploration only |
| Premium design, security, modularity and CI/CD | CONFIRMED project priorities | Must be supported by tests and human gates |
| Protect old website | CONFIRMED explicitly by user | No modification/security testing; no DNS, hosting or form changes |
| Create three inspectable design concepts and stop | AUTHORIZED by current request | Local HTML/CSS prototypes and design documentation; no full app, production implementation or deployment |

## Worksheet A-M: copied unknowns and safe defaults

| ID | Question / current answer | Safe default / blocked dependency | Needed before / responsible role |
| --- | --- | --- | --- |
| A | Official sponsor/publication/logo approver: UNKNOWN | Local/private unapproved concept; public institutional use BLOCKED | Public deployment / CVIS sponsor and university communications |
| B | Official content reviewer: UNKNOWN | Sources remain draft; unverified facts withheld | Final content approval / CVIS content owner |
| C | Existing DNS/TLS/hosting/backups owner: UNKNOWN | No infrastructure actions; cutover BLOCKED | Provider/cutover / university IT |
| D | Required hosting or permitted new provider: UNKNOWN | Provider-neutral plan; final hosting/deployment BLOCKED | Final hosting/CI-CD / university IT |
| E | Approved original logos/fonts/photos: UNKNOWN | Text concept, no unlicensed imagery | Final branding/media / brand and rights owner |
| F | Authoritative publications/people/events/media export: UNKNOWN | Preliminary inventory only; completeness BLOCKED | Complete migration / content administrator |
| G | Join applications required, recipient/access/deletion/retention/notice/system: UNKNOWN | No collection in prototypes; new intake BLOCKED. Any required existing workflow must continue through an approved retention/migration plan; omission is not an accepted launch default | Form backend/launch behavior / data controller and CVIS |
| H | Contact form versus public links: UNKNOWN | Approved links/instructions only; endpoint BLOCKED | Contact integration / communications and data controller |
| I | Analytics/monitoring service approval: UNKNOWN | No user tracking; operational services only if approved | Third-party scripts/services / privacy and IT |
| J | Git-reviewed files versus institutional CMS: UNKNOWN | Reviewed Markdown/typed JSON; CMS/admin BLOCKED | CMS decision / maintainer and IT |
| K | Design direction / approved references: NOT SELECTED | Three options in Phase 1; production UI BLOCKED until human selection | Production UI / project owner or designer |
| L | Legal/security/vendor/accessibility review requirements: UNKNOWN | No data collection or compliance claims; release sign-off BLOCKED | Security/privacy sign-off / qualified university reviewers |
| M | Launch/monitoring/incident/rollback operators: UNKNOWN | No production release | Release / university IT and sponsor |

Unknowns do not prevent local conceptual design after Phase 0 approval. Approving this plan does not approve any of A-M by implication.

## Safe-default register D01-D16

| ID | Worksheet mapping / unresolved decision | Status and default |
| --- | --- | --- |
| D01 | A: official commission and approvers | BLOCKED for public branding/deployment; private labeled concept |
| D02 | E: official marks/source/rules | BLOCKED for logo use; prototype text identity |
| D03 | C/D: hosting/domain/SSO/CMS requirements | BLOCKED for deployment; same hostname, portable app plan |
| D04 | B/F: content owner and datasets | BLOCKED for publication approval; draft inventory only |
| D05 | J: editing workflow | UNKNOWN; default Git-reviewed structured content, no CMS |
| D06 | G: Join data handling | BLOCKED for new collection; informational prototype, existing route untouched. Required application workflow continuity is a cutover gate |
| D07 | H: Contact processing | BLOCKED; approved public contact instructions only |
| D08 | E: commissioned photography/3D/art budget and rights | UNKNOWN; original abstract CSS/SVG baseline, no unlicensed media |
| D09 | K: visual direction | BLOCKED for production UI; user selects after three concepts |
| D10 | B: verified metrics/collaborations/director roles | BLOCKED for unverified claims; omit them |
| D11 | Additional: Bangla and translation/accessibility owner | UNKNOWN; English-first, future locale support, no invented translation |
| D12 | I: analytics/session monitoring | BLOCKED; no tracking scripts |
| D13 | Additional: deadline/reviewers/devices | UNKNOWN; no promised deadline; preserve phase gates |
| D14 | Additional: rights-cleared project case studies | BLOCKED for optional projects; no empty routes |
| D15 | L/G: retention/legal/vendor controls | BLOCKED for PII processing; qualified review required |
| D16 | E/B: portrait rights/consent | BLOCKED for photos; typographic profile fallback |

## Proposed implementation interpretations (awaiting review)

| ID | Context and proposal | Impact / follow-up |
| --- | --- | --- |
| P01 | Primary docs/18 Prompt 3 is narrower than older docs/12 and docs/00 slice description: hero + research section now; first detail in Phase 4 | No expansion of future prompt scope; human can explicitly change scope; record structural ADR if needed |
| P02 | Slashless route labels in docs/02 versus legacy path preference in docs/17 | Preserve old reachability; choose consistent canonical/slash policy after full inventory and test for one-hop resolution |
| P03 | Strict CSP and static/cached rendering may require framework/host-specific choices | Deferred ADR after evidence; never add broad unsafe directives to force a build to pass |
| P04 | docs/01 requires visual browser audit; Phase 1 browser inventory is still empty | BLOCKED visual audit; user permits inspectable concepts while exact reference request is supplied. Complete audit before finalizing direction; see legacy-visual-audit.md |
| P05 | Static-first Next/React/strict TS, Markdown/JSON, CSS modules, pnpm | Planning approach accepted for exploration; static-first means delivery/security, not a limit on interaction. Exact versions remain unverified; hosting and implementation not approved |

No default-changing architectural decision has been approved. When one is needed, create `docs/decisions/NNN-title.md` with context, alternatives, privacy/security/a11y/performance effects, migration/rollback, evidence, owner and status, then reconcile affected specs after approval.

## Approval log

| Decision | Approver | Date | Evidence | Status |
| --- | --- | --- | --- | --- |
| Phase 0 scope and plan | Project owner | 2026-10-25 | Explicit user approval after reviewing phase-0-plan.md and decisions.md, subject to nine clarifications | APPROVED FOR PHASE 1 ONLY |
| Phase 1 Design Exploration | Project owner | 2026-10-25 | Explicit instruction to execute Prompt 1 and stop after three prototypes | AUTHORIZED; artifacts presented for review |
| Phase 1 selected direction | Project owner / art director | Pending | Three local concepts and design-review.md; visual audit remains outstanding | NOT SELECTED |
| Institutional/content/privacy/hosting/release approvals | Relevant university roles | Unknown | Not supplied | BLOCKED for dependent operations |

## Record future answers without secrets

```text
Decision ID:
Answer:
Approver role:
Date:
Evidence / policy reference:
Scope and expiry if relevant:
Design/code/test implications:
Status: Proposed / Approved / Superseded
```

Review now: all three prototypes, responsive publication layouts, purposeful interactions, joining continuity and legacy visual references. Sponsor/IT/content answers may arrive later. Do not send credentials, applicant records or private backups to fill this log.

## Owner clarifications binding on Phase 1 and subsequent work

Recorded 2026-10-25 from the owner's Phase 0 approval message:

1. Complete the outstanding legacy visual audit before finalizing the direction. If browser access is unavailable, identify the exact screenshots/references required. Browser inventory remains empty; the full request is in [legacy-visual-audit.md](legacy-visual-audit.md).
2. Static-first is the content-delivery/security approach, not a restriction on interactive visual design.
3. The final result must be exceptionally polished, distinctive, modern, engaging, responsive and professionally art-directed. Reject generic AI layouts, repeated cards, meaningless gradients and effects unrelated to research.
4. Produce three genuinely different directions, covering desktop/mobile home, navigation, publications, typography, research visualization and interaction.
5. Every direction must be visually inspectable. Local standalone HTML/CSS prototypes are authorized; text-only descriptions are insufficient. Three homes and three publication specimens are supplied in design/phase-1/.
6. Suggest useful 3D/interactive research visualizations, with accessible reduced-motion, no-JS and low-performance fallbacks. Phase 1 demonstrates lightweight controls; no full 3D runtime is implemented.
7. Preserve important functionality and deep links. Do not silently eliminate required joining/application workflows. Unknown backend/data approvals block new intake, not the requirement to plan approved continuity before replacement.
8. Unresolved institutional/security/privacy/deployment decisions stay BLOCKED. No live-site modification or security tests.
9. Record these instructions in implementation documents, present all three directions and stop. The human personally inspects/selects; no full website or Phase 2 work is authorized.

Artifacts and provisional recommendation: [design-review.md](design-review.md). These clarifications do not approve a logo, content record, dependency install, external service, form processing or production operation.
