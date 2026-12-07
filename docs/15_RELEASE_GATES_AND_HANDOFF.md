# 15 — Traceability, release gates, institutional acceptance and handoff

## Definition of a production-ready result
A polished visual is not enough: **content accuracy + authorization + accessibility + security + maintainability + operational readiness** must all pass. Pass/fail needs specific evidence, never an AI confidence statement.

## Requirements to gates
| User requirement | Primary spec | Evidence demanded before release |
| --- | --- | --- |
| Secure against realistic threats | `07`, `08`, `11` | Threat model/ASVS applicability map, secure forms or disabled intake, scan results, staging headers/TLS checks, authorized review |
| Elegant, creative, smooth 3D experience | `03`, `04`, `13` | Approved art direction, real screenshots, mobile design, fallback/reduced motion, measured performance |
| Modular scalable human-editable architecture | `05`, `06` | Repo walkthrough, tests, content guide, typed boundaries, ADRs, successful change simulation |
| Industry-standard pipeline | `10`, `11`, `12` | Protected branch/CI/CD/staging, deploy rollback exercise, monitoring and maintainer runbook |
| Match legacy concept and improve it | `01`, `02`, `06` | Brand permission, content owner approvals, URL migration, no fake publications/persons/partners |
| AI should not miss details | `12`, `10`, `14` | Phase-by-phase evidence, human testing logs, blockers resolved, no premature “done” claims |

## Mandatory release checklist (copy and check with evidence)
- [ ] University/BRACU mark usage, domain and publication approvals documented.
- [ ] Content owner approved all visible names, roles, stats, publications, images and contact details; false/synthetic fixtures excluded.
- [ ] Approved design references and mobile layouts matched, polished and reviewed by human.
- [ ] Core site works with keyboard, touch, disabled WebGL, reduced motion, assistive tech; WCAG 2.2 AA audit recorded, issues resolved/accepted by qualified owner.
- [ ] All routes/pages, empty/error states, filters, CTAs, metadata and redirects function; E2E browser matrix run and results recorded.
- [ ] Unit, integration, E2E, lint, typecheck, format, production build, content validation all passing; no flakey ignored tests.
- [ ] No unsupported third-party/unlicensed assets and no fabricated published claims.
- [ ] Performance budgets measured on representative network/device; major regressions resolved; 3D removed if it cannot meet bar.
- [ ] Security ASVS applicability mapping done; OWASP risk review, dependency/SAST/secret scans and deploy/header checks completed; no open critical/high risk without explicit appropriate acceptance (high exploitable issues block).
- [ ] Production environment variables isolated; TLS/redirects/CSP configured and verified in **deployed staging**, WAF/throttling applied to any enabled endpoints.
- [ ] Join/contact form **either honestly disabled or operational** with approved data processing, privacy notice, retention owner and synthetic sandbox tests.
- [ ] Staging content access protected; no sensitive production PII in test/preview environments, analytics or logging.
- [ ] Deployment is reproducible, protected and rollback tested, with uptime/error alerts and incident escalation contacts.
- [ ] Root README and content-editing guide work when tested by a second developer, who can add one sample publication without altering layout code.
- [ ] Reviewer signs off desktop/mobile visual details and post-deployment live smoke test.

## Handoff exercise: maintainability must be proven
Ask a human developer unfamiliar with the project to: (1) clone/install/run, (2) edit homepage hero heading in approved config, (3) add one test publication and link to topic, (4) change a research area summary, (5) run tests, preview and open a PR. Observe time/confusion and fix docs or architecture. If routine content edits require rewriting complex components, the architecture failed its primary purpose.

## Final deliverable package (when site is later implemented)
- Repository + conventional README; lockfile, no secrets.
- Approved UI frames / asset rights and source register; design tokens.
- Information architecture + schemas + content guide + redirect map.
- Test reports, screenshots, performance/a11y/security evidence and threat model.
- CI/CD, staging/prod environment architecture, runbook and rollback notes.
- Named owners and approved future backlog.

## Non-goals: things not to claim
- Not “100% hack-proof,” “penetration-tested” (unless a qualified, authorized test truly occurred), “WCAG certified,” “fully GDPR/Bangladesh law compliant” without legal review, “approved by BRAC University” without institutional approval, or “all submissions functional” unless real integration tested.

## Last human decision
The authorized BRACU/CVIS stakeholder controls production release. Codex produces artifacts and evidence, not organizational approvals or security guarantees.


## Same-domain replacement release gate (mandatory)
The old site stays available during development. No production release is complete without authorization by the university/domain owner, a verified legacy URL map, encrypted backup and restore rehearsal, authorized staging, HTTPS/header/form validation at the real deployment layer, change window, monitoring and a tested/reviewed rollback plan. The new site serves the **existing** `https://cvis.bracu.ac.bd/` hostname. Follow `docs/17_REPLACEMENT_AND_CUTOVER.md` and document owner sign-off.
