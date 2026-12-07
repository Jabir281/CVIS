# Phase 0 project plan

Date: 2026-10-25. Status: **APPROVED FOR PHASE 1 DESIGN EXPLORATION ONLY**, subject to the owner's nine clarifications in [decisions.md](decisions.md).

This remains the historical Phase 0 plan. Current design deliverables are in [design-review.md](design-review.md). Static-first delivery/security must support rich accessible visual design. Required application workflows must be preserved through approved continuity or migration, not silently omitted. Legacy visual inspection remains blocked until browser access or the [requested references](legacy-visual-audit.md) are available; final direction selection is the owner's decision.

This project replaces the existing website at **https://cvis.bracu.ac.bd/** on the same hostname. The old service, forms, hosting and DNS remain unchanged throughout development. This delivery executes **Prompt 0 only** from [docs/18](../18_COPY_PASTE_CODEX_PROMPTS.md). No application, dependencies, forms, deployment or production changes are included.

## Reading checklist

Read in full, including acceptance criteria and linked local specifications:

- [x] `AGENTS.md`
- [x] `START_HERE_EASY_GUIDE.md`
- [x] `README_START.md`
- [x] `docs/00_START_HERE.md`
- [x] `docs/01_LEGACY_AUDIT_AND_BRAND.md`
- [x] `docs/02_PRODUCT_AND_INFORMATION_ARCHITECTURE.md`
- [x] `docs/03_VISUAL_DESIGN_SYSTEM.md`
- [x] `docs/04_INTERACTION_MOTION_AND_3D.md`
- [x] `docs/05_TECHNICAL_ARCHITECTURE.md`
- [x] `docs/06_CONTENT_MODEL_AND_MIGRATION.md`
- [x] `docs/07_SECURITY_AND_THREAT_MODEL.md`
- [x] `docs/08_FORMS_AND_PRIVACY.md`
- [x] `docs/09_ACCESSIBILITY_PERFORMANCE_SEO.md`
- [x] `docs/10_TEST_PLAN_AND_MANUAL_QA.md`
- [x] `docs/11_CI_CD_DEPLOYMENT_OPERATIONS.md`
- [x] `docs/12_CODEX_EXECUTION_PROTOCOL.md`
- [x] `docs/13_DESIGN_COLLABORATION.md`
- [x] `docs/14_OPEN_DECISIONS.md`
- [x] `docs/15_RELEASE_GATES_AND_HANDOFF.md`
- [x] `docs/16_SOURCES.md`
- [x] `docs/17_REPLACEMENT_AND_CUTOVER.md`
- [x] `docs/18_COPY_PASTE_CODEX_PROMPTS.md`
- [x] `docs/19_HUMAN_TESTING_PLAYBOOK.md`
- [x] `docs/20_DECISION_WORKSHEET.md`

These were all 21 Markdown files under `docs/` before this delivery. The five files in this directory are new planning artifacts.

## Phase 0 assumptions, constraints and proposed changes (historical scope)

- Only local documentation is authorized for this phase. Future phases require the user's review; public institutional use requires separate institutional approval.
- Existing page text is evidence of what is displayed, not proof of accuracy, ownership or consent. No legacy record is approved for publication by this plan.
- Default to English, versioned Markdown/JSON, no CMS/login, no analytics and no collection of personal information, as prescribed by [docs/14](../14_OPEN_DECISIONS.md).
- Use an explicitly unapproved text identity in later private concepts until assets and permissions arrive. No invented people, research results, counters, partners or dates.
- Hosting, deadline, reviewers, content owner and institutional permissions remain unknown. Unknown decisions block their dependent work, not all local planning/design.
- Create only `phase-0-plan.md`, `migration-inventory.md`, `risk-register.md`, `phase-checklist.md` and `decisions.md` under `docs/implementation/`.
- Verification for this change: check required artifact presence, reading coverage, links, phase coverage, decision coverage and unchanged input documents. Application tests are not applicable to a documentation-only folder without an app.

## Users and journeys

| User | Main outcome | Acceptance journey |
| --- | --- | --- |
| Prospective students/researchers | Understand themes and a truthful joining route | Home -> research -> verified paper -> join instructions |
| Academic/industry collaborators | Find expertise and an approved contact | Home -> people -> verified faculty profile -> contact |
| Faculty, students and alumni | Find accurate outputs and community activity | Publications search/filter; events upcoming/past with honest empty states |
| Content maintainers | Update records without changing layouts | Edit one record -> validate -> preview -> reviewed change |
| Returning visitors and search users | Retain access to existing deep links | Old URL -> same content or one permanent redirect |

Requirements: [docs/02](../02_PRODUCT_AND_INFORMATION_ARCHITECTURE.md), [docs/06](../06_CONTENT_MODEL_AND_MIGRATION.md).

## Page and content matrix

Route notation below is logical. Final slash/canonical behavior must preserve existing links and avoid extra redirects.

| Page / route | Authoritative content needed | Required behavior and failure states |
| --- | --- | --- |
| `/` | Mission, selected themes, approved featured work and opportunity copy | Semantic hero and research section; missing media; no-JS baseline |
| `/about` | Objectives, facilities, leadership, approved partners | Clear editorial hierarchy; suppress unverified claims |
| `/research`, `/research/[slug]` | Verified topics and relationships to publications/people | Accessible category links; unknown slug 404 |
| `/publications`, `/publications/[slug]` or preserved legacy permalink | Bibliography, ordered authors, source, optional DOI/abstract | Search, year/topic filters, stable sorting/reset, zero results, long titles, no DOI |
| `/people` | Reviewed roles, affiliations, dated alumni details, optional consented portraits | Role filters, Unicode/long names, missing portrait fallback |
| `/events`, `/events/[slug]` | Dates, timezone, venue, organizers, cancellation/registration details | Upcoming/past, no upcoming items, changed time, invalid slug |
| `/join` with `/join-us/` preserved or mapped | Approved eligibility, process and public contact instructions | No collection; clearly say online applications are not enabled until approved |
| `/contact` | Verified location, hours and public channels | Working semantic links; no guessed address or active form |
| `/privacy` | Actual processing/hosting disclosures approved by owner | No invented legal claims; mandatory notice before collection |
| `/accessibility` | Actual supported behavior, limitations and approved issue channel | Honest statement supported by manual checks |
| 404 and error states | Safe recovery wording | Working routes; no internal stack traces; network/media failure recovery |
| Optional `/news`, `/projects`, `/projects/[slug]` | Distinct authoritative stories/case studies with rights | Omit until useful verified content exists; no empty route inflation |

The [migration inventory](migration-inventory.md) records public page observations and evidence limitations. Public pages contain mission/facilities, people, research topics, publications, events, posts and join/contact interfaces. Full navigation and visual styling are not yet inspected.

## Old-to-new path strategy

1. Preserve `/`, `/people/`, `/publications/`, `/events/` and `/contact/` where practical; treat existing publication detail slugs as valuable public identifiers.
2. Resolve `/join-us/` versus `/join` explicitly. Proposed default: keep legacy path reachable, use a single 301/308 only if the approved canonical changes.
3. Do not invent bulk mappings for `/posts/`, categories, tags, pagination or attachments. Classify records individually after receiving an authorized public URL/content export.
4. Record every known URL in the future `legacy-url-map.csv` with `old_url,new_url,status,content_verified,redirect_test,owner_note`, per [docs/17](../17_REPLACEMENT_AND_CUTOVER.md). The preliminary Markdown inventory is not that complete export.
5. Test exact paths, slash normalization, query semantics where relevant, direct navigation, single-hop redirects, loops and destination content on local/authorized staging only. Never redirect unknown material indiscriminately to home. Removal/404/410 requires content-owner decision.

## Proposed architecture

Recommend the specification's **single static-first Next.js App Router application with strict TypeScript**, shared validated content and small client components for interactions. It supports the intended content pages while keeping interactive code bounded. Next.js documents server-rendered page/layout defaults and isolated client interactivity in its [App Router](https://nextjs.org/docs/app) and [server/client component guidance](https://nextjs.org/docs/app/getting-started/server-and-client-components). This is a proposed architecture, not an installed or compatibility-tested stack.

```mermaid
flowchart TD
  A[Reviewed Markdown and JSON plus media provenance] --> B[Typed content adapter and schema validation]
  B --> C[Build-time routes and metadata]
  B --> D[Safe publication search index]
  C --> E[Accessible HTML and CSS served through approved host]
  D --> F[Small client islands for filters and navigation]
  E --> F
  F -. Optional later approval .-> G[Lazy hero scene with static fallback]
  H[Reviewed source changes] --> I[CI tests and artifact checks]
  I --> J[Access-restricted approved staging]
  J -. Separate IT release approval .-> K[Same public hostname]
```

Content enters through one adapter; pages never duplicate faculty, publications or events. Use stable IDs/slugs, draft/published/archived status, sources, review dates and nonpublic reviewer metadata. Publications retain ordered authors and optional DOI; people retain role/current-as-of; events retain ISO timestamps and timezone; media has creator, rights, attribution, alt text, dimensions and approval. Invalid dates, duplicate DOI/IDs, missing references/assets or unsafe links must fail validation. Render plain Markdown through a safe element/link policy, never executable MDX or raw injected HTML.

### Future directory tree (not created in Phase 0)

```text
app/                    # routes, metadata, layouts, errors; no data blobs
components/ui/          # accessible primitives
components/site/        # shared header, navigation, footer
features/               # publications, people, events; optional hero-scene later
content/                # publications, people, events, research, site config
content/media-manifest.json
lib/content/            # single parser, schemas, relations and index
lib/security/           # server-only boundaries when needed
lib/seo/
styles/                 # tokens and global styles
design/                 # approved references, tokens, acceptance board
tests/                  # unit, component, integration, E2E, synthetic fixtures
.github/workflows/      # only real executable checks
docs/decisions/         # approved architectural changes when needed
docs/implementation/    # plan, migration and phase evidence
```

No API directory is needed under the safe default. An approved future form would require browser -> server validation/abuse controls -> server-only provider adapter -> approved destination, with acknowledged delivery and failure tests. No browser-to-database access.

### Dependency candidates, not installation approvals

Exact versions are **DEFERRED / UNVERIFIED**, not guessed. Prompt 0 requires choices and rationale; the older alternative prompt in docs/12 does not override docs/18. Before any install in Phase 2, verify official stable releases, security advisories, support/maintenance, licenses, Node/React compatibility, target browsers and actual need; record evidence and pin one pnpm lockfile and compatible Node runtime. No dependencies changed here.

| Candidate | Rationale | Risk / alternative | Later verification |
| --- | --- | --- | --- |
| Next.js, React, React DOM, TypeScript | Specification default; typed routes, rendering and bounded interaction | Framework/runtime maintenance; reconsider architecture if IT hosting requires it | Production render, types, advisory review, browser tests |
| Node supported LTS and pnpm | Reproducible runtime/install | Version mismatch; alternate manager only by documented decision | Engines, frozen lockfile install, clean build |
| Zod | Runtime content validation | Schema drift; equivalent validator if justified | Malformed fields, duplicate IDs/DOIs, relation/date/URL negatives |
| Vetted plain-Markdown/frontmatter parser | Editable research copy | Parser/HTML exposure; structured JSON for simpler content | Unsafe schemes, raw HTML, oversized/malformed input |
| CSS modules and CSS variables | Editorial layouts without another styling runtime | Token inconsistency; utilities only if justified | Contrast, responsive screenshots, focus/reduced motion |
| ESLint and formatter (Prettier candidate) | Strict checks and reviewable changes | Configuration drift | Executable format/lint scripts and import boundaries |
| Vitest and Testing Library | Behavior and pure-function tests | Excessive mocks; browser tests remain necessary | Navigation focus, filter state, date/validator failures |
| Playwright and axe integration | Real user journeys and automated accessibility | Browser/tool support; manual reader/touch checks still required | Built app, invalid slug, no JS, keyboard, mobile |
| Lighthouse CI / bundle measurement tooling | Enforce performance evidence | Lab scores do not prove field performance | Representative built routes and device/network profiles |
| Three.js / React Three Fiber, only if Phase 5 justified | Optional meaningful depth scene | GPU/bundle/accessibility cost; static CSS/SVG preferred baseline | Lazy loading, disposal, context loss, mobile budgets |

No CMS, auth, database, form provider, tracking or third-party embed dependencies by default. Dependency candidates beyond the framework are specification-based proposals; none has received a complete current-version/security assessment.

### Why IT must decide hosting

The same hostname does not identify the current server, permitted provider or deployment mechanism. IT must confirm existing services, TLS/CDN/headers, runtime support, access restrictions, backups, email/form dependencies, monitoring and rollback ownership. Static-first rendering does not automatically mean static export: required server integrations affect hosting. Do not choose a vendor, enable static export, provision staging or generate host-specific cutover commands before those constraints are known.

## Prioritized, reviewable work packages

Each row may be several small reviewed changes; no later phase is authorized by this plan. Detailed pass/fail gates are in [phase-checklist.md](phase-checklist.md).

| Priority / phase | Small work packages | Evidence before advancing |
| --- | --- | --- |
| P0 / 0 | Five planning files, preliminary sources, decisions and risk review | Documentation checks; user scope review; visual-audit limitation recorded |
| P1 / 1 | Three separate directions; desktop/mobile home, publication treatment, components and motion boards; comparison | Licensed sources/contrast evidence; human selects one; complete missing legacy visual audit |
| P1 / 2 | Repository/runtime setup; content schemas; design tokens and accessible shell; test/CI/security baseline | Real install/build/lint/type/format/tests, mobile menu failure tests, human shell review |
| P1 / 3 | Hero and one research feature; responsive refinement against approved frames | 1440/390/320 screenshots, no-JS/reduced-motion/keyboard checks and explicit quality approval |
| P1 / 4 | One family at a time: about, research, publications, people, events, join, contact; policies and system states | Verified records, invalid/empty/error states, links/metadata/redirects and family review |
| P2 / 5 | Approved motion; optional single scene; profiling/fallbacks | Mobile/device evidence, resource cleanup and budget compliance |
| P1 / 6 | Content/rights audit; informational forms default or separately approved integration | Owner sign-off; FORM NOT ENABLED or sandbox delivery and negative tests |
| P1 / 7 | Threat model/ASVS applicability, full QA, fix findings, maintainer exercise | Traceable release evidence, no unexplained failures/high exploitable risks |
| P1 / 8 | Approved protected staging; owner backup/restore and rollback rehearsal; release review | Named IT operator and separate launch authorization; no autonomous cutover |

## Specification interpretation records for review

These are **proposed**, not approvals or exceptions to security requirements. See [decisions.md](decisions.md).

- **P01, phase scope:** docs/00 and the older docs/12 vertical-slice text mention a detail page; the primary Prompt 3 in docs/18 limits work to hero plus one research section. Follow that narrower prompt; build the first publication detail in the approved publications family, unless the user explicitly expands Phase 3.
- **P02, canonical paths:** docs/02 suggests slashless routes while docs/17 favors preserving legacy paths. Route labels are conceptual; decide actual slash policy after inventory, prioritize continuity and single-hop redirects.
- **P03, CSP/static rendering:** investigate framework-compatible hashes/nonces and hosting before implementation. Do not weaken CSP to make static output pass; record measured caching/rendering consequences in an ADR.
- **P04, visual audit:** docs/01 requires browser inspection during Phase 0. No connected browser was available. Text discovery and planning can be reviewed now, but visual audit is explicitly BLOCKED, to be completed before relying on legacy visual evidence in Phase 1.

## What the owner should review now

1. Confirm this scope replaces the existing same-domain site, including people, publications, events and valuable deep links.
2. Review page priorities, optional news/projects, informational join/contact defaults and proposed architecture.
3. Review migration gaps and the browser-audit limitation; do not interpret this as a complete live-site audit.
4. Review all unknown decisions and the three major risks: institutional/operational approval, unverified content/URL continuity, and personal-data handling.
5. Approve Phase 0 or request changes. Prompt 1 authorizes only three visual concepts, not the website. Choose a visual direction after those concepts exist.

Institutional inputs can arrive later: named sponsor/content reviewer/IT owner, public URL export, approved facts and source media/rights, hosting constraints, form purpose/ownership/retention, privacy/security review and launch operators. Do not put credentials, backups or applicant records in this repository.

## Verification and limitations

- Read commands: `Get-Content -LiteralPath AGENTS.md, START_HERE_EASY_GUIDE.md, README_START.md`; `Get-Content -Encoding UTF8 -LiteralPath ...` for docs/00 through docs/20 in ordered batches. Reads returned exit 0. A long output was truncated; docs/15 through docs/18 were read again in smaller batches to recover the missing content.
- Inventory commands: `rg --files -g '*.md' -g '!node_modules' -g '!vendor' docs` found the 21 source documents; `rg --files --hidden -g '!.git/**' -g '!node_modules/**' -g '!*.env*'` found only the specification files (exit 0).
- `git status --short` returned exit 1: this directory is not a Git repository. No Git history/diff is available; no repository initialization or commit was performed.
- Browser attempt: `cua.createBrowserTab` reported Edge unavailable; `cua.listBrowsers()` returned an empty list. No screenshots or browser viewport/interaction claims are made.
- Read-only web retrieval: seven public seed pages and three observed links; two detail/category retrievals succeeded, the pagination link retrieval returned an internal tool error. No conclusion about the live pagination's health follows. Tool crawl dates varied; observations are preliminary. Two official Next.js documentation pages informed architecture only.
- Files changed: only the five planning Markdown files listed above. No app preview URL or screenshot exists. No build, lint, unit/E2E, vulnerability or live-server tests ran.
- Final local document validation and any limitations are recorded in [phase-checklist.md](phase-checklist.md). Phase 0 subsequently received approval for Phase 1 only; visual inspection and complete inventory remain open.
