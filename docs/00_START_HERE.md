# 00 — Start here: how to use this blueprint

**Prepared:** 25 October 2026. **Purpose:** turn a research-lab website brief into an auditable, phased implementation in VS Code with Codex. These Markdown files are specifications and review checklists, **not executable website code**.

## Replacement scope — now clarified
The user states the site is the **replacement of the existing `https://cvis.bracu.ac.bd/`**, not a second public site. Preserve the canonical hostname, legacy content/URLs as appropriate, active external links and approved forms. Keep the old production environment untouched until an authorized institution-managed launch with backup/restore and rollback. See `17_REPLACEMENT_AND_CUTOVER.md`.

**Human-friendly guide:** `../START_HERE_EASY_GUIDE.md`. **Exact copy/paste Codex prompts:** `18_COPY_PASTE_CODEX_PROMPTS.md`. **Manual tests:** `19_HUMAN_TESTING_PLAYBOOK.md`.

## What the human should do
1. Unzip the whole package at the root of a new git repository. Keep `AGENTS.md` at the root and `docs/` intact. Open that folder in VS Code with Codex.
2. Start with **Prompt 0** in `docs/18_COPY_PASTE_CODEX_PROMPTS.md`. Tell Codex to **read all files**, make an implementation plan, and build **Phase 0 only**. Do not tell it to create the entire site in one prompt.
3. Review and decide on the visual directions and outstanding institutional approvals. Confirm content, deployment, and form handling. Codex then implements one accepted phase at a time.
4. Use the human QA checklist on every phase; inspect actual desktop/mobile screenshots and the live local build, not just console logs.

## Priority / interpretation
`AGENTS.md` controls agent behavior. Privacy/security and university approval requirements supersede aesthetics. `14_OPEN_DECISIONS.md` contains safe defaults for unresolved questions. Architecture decisions that change these defaults must be documented in `docs/decisions/NNN-title.md` (create directory as needed), approved by the human, and reflected throughout the specs.

## Scope of the deliverable
- Beautiful, functional public research-lab site with typed content, pages for lab identity/research/publications/people/events/opportunities/contact, optional projects once verified, robust navigation and search/filtering where relevant.
- Production-minded software lifecycle: tests, CI, security controls, performance budgets, accessibility and SEO, deploy/rollback instructions, incident-ready ownership.
- **Not** a penetration test, security certification, branding approval, active production integration, or license to reuse all legacy content/assets. Those require the authorized people and processes.

## Quality bar and tradeoffs
- Prefer calm exceptional craft to gimmicks. Motion should communicate the subject (vision, image reconstruction, depth, light fields), not merely add spin.
- Default: **public pages are static/cached**, dynamic APIs only when justified. More servers, sessions, upload endpoints and databases create more attack surface.
- Success means a non-developer can locate and update content from a documented source and a developer can add page features without touching unrelated modules.
- The impossible requirement of “secure against every hack” is replaced by defense-in-depth, secure defaults, repeatable checks and documented residual risks. **No zero-vulnerability guarantee.**

## Phase gates
| Phase | Deliverable | Human sign-off |
| --- | --- | --- |
| 0 — discovery | Source inventory, permissions/issues, route list, ADRs, architecture diagram and risk log | Scope and assumptions |
| 1 — art direction | 3 materially different moodboards, polished homepage mockups including mobile, typography/assets list | **Must approve one direction** |
| 2 — foundation | Next/TS repo, typed content, tokens, navigation/footer, CI/testing skeleton, security baseline | Code organization and shell |
| 3 — vertical slice | Excellent first fold + one research feature + one content detail page, tested responsive | Quality before page proliferation |
| 4 — content pages | Research, publications, people, events, opportunities, contact, metadata/redirects | Real content and interactions |
| 5 — experiential polish | Accessible, progressively enhanced 3D/motion and design refinements | FPS, reduced motion and aesthetics |
| 6 — forms/integration | Only after approved destination, retention and owners; may use a safe non-collecting fallback | Privacy/security sign-off |
| 7 — hardening/QA | E2E, WCAG/performance/security gates, reviewable evidence | Human approves QA |
| 8 — staging/cutover | Protected staging, backup+restore check, same-domain URL mapping, release and rollback runbooks | **University IT approves** actual cutover |

## Recommended default platform
Use a **single Next.js App Router + React + TypeScript** application; static rendering for most public routes; Markdown (not executable MDX) / typed structured content under version control; **no public login or self-hosted CMS initially**; CSS variables plus lean styling, component tests and Playwright. Hosting must support TLS, CDN, WAF/rate limiting, logs, previews and rollback. See `05_TECHNICAL_ARCHITECTURE.md`. Revisit this if the university requires its own servers, stack, SSO or CMS.

## Stop conditions
Stop and seek human action if required university mark approval is missing, content source is unverified, applicants' data destination/retention is undetermined, deployment access is unclear, a critical vulnerability is detected, core interaction is inaccessible, or staging cannot be tested. Continue safe unrelated work; never fake completion of a blocked step.
