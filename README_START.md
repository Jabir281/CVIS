# BRACU CVIS — Full live-website replacement plan (multi-file Codex instructions)

This package is a **project specification for VS Code/Codex**, not a website. It explicitly plans to **replace the old website at `https://cvis.bracu.ac.bd/` on the same public hostname**, while preserving its existing service until an authorized cutover. It was built from the public CVIS site and official BRAC University identity references as of 25 October 2026, with clear limits where approvals or data are needed.

## How to use — for a beginner
1. **FIRST OPEN `START_HERE_EASY_GUIDE.md`**. It has exact installation checks, folder placement, local preview steps and what to click at each phase.
2. Extract the **contents of this folder** into your new VS Code project so `AGENTS.md` and `docs/` are at project root.
3. Open **`docs/18_COPY_PASTE_CODEX_PROMPTS.md`**. Paste **Prompt 0 only** into Codex. Approve each phase before using the next prompt.
4. Manually test each phase using **`docs/19_HUMAN_TESTING_PLAYBOOK.md`**; give Codex precise bug reports, not "fix everything".
5. When building is complete, read **`docs/17_REPLACEMENT_AND_CUTOVER.md`**. **Do not touch the live domain or old site** without authorized university IT approval, tested backups, staging and rollback.
6. Fill unresolved hosting/branding/forms decisions in **`docs/20_DECISION_WORKSHEET.md`** as information becomes available.

## Contents
- `START_HERE_EASY_GUIDE.md`: plain-English step-by-step instructions — start here.
- `AGENTS.md`: rules Codex must obey.
- `docs/00_START_HERE.md`: phases, defaults, priority and human workflow.
- `docs/01_LEGACY_AUDIT_AND_BRAND.md`: findings about existing site and official branding limits.
- `docs/02_PRODUCT_AND_INFORMATION_ARCHITECTURE.md`: audience, routes, states and journeys.
- `docs/03_VISUAL_DESIGN_SYSTEM.md`: anti-template art direction, tokens, mobile and media rules.
- `docs/04_INTERACTION_MOTION_AND_3D.md`: meaningful interactive hero and graceful fallback.
- `docs/05_TECHNICAL_ARCHITECTURE.md`: static-first Next.js, modular boundaries and maintainability.
- `docs/06_CONTENT_MODEL_AND_MIGRATION.md`: schemas, content accuracy, asset provenance and redirects.
- `docs/07_SECURITY_AND_THREAT_MODEL.md`: layered security controls and test criteria.
- `docs/08_FORMS_AND_PRIVACY.md`: handling student data and secure submission approvals.
- `docs/09_ACCESSIBILITY_PERFORMANCE_SEO.md`: WCAG, web vitals and discovery.
- `docs/10_TEST_PLAN_AND_MANUAL_QA.md`: automated and human QA.
- `docs/11_CI_CD_DEPLOYMENT_OPERATIONS.md`: industry CI/CD and operational readiness.
- `docs/12_CODEX_EXECUTION_PROTOCOL.md`: exact stage prompts and AI-specific guardrails.
- `docs/13_DESIGN_COLLABORATION.md`: use Figma/Penpot/designers/3D artists for premium quality.
- `docs/14_OPEN_DECISIONS.md`: unanswered issues and safe defaults.
- `docs/15_RELEASE_GATES_AND_HANDOFF.md`: release gates and maintainer handoff.
- `docs/16_SOURCES.md`: source URLs and fact-checking limits.
- `docs/17_REPLACEMENT_AND_CUTOVER.md`: same-domain migration, staging, backups and rollback.
- `docs/18_COPY_PASTE_CODEX_PROMPTS.md`: copy/paste prompts for Phases 0–8 and bug fixes.
- `docs/19_HUMAN_TESTING_PLAYBOOK.md`: human-clickable tests, browser and form checklist.
- `docs/20_DECISION_WORKSHEET.md`: what is known, and answers needed from CVIS/IT.

## Key cautions
No specification makes a site impossible to hack. Security must be verified in the implemented system and deployment. Brand use requires institutional permission; a third-party CVIS concept logo is not automatically official. Codex must not invent real people, publications or student information. No unauthorized security testing of the live university site.
