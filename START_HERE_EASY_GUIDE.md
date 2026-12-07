# START HERE — Exact beginner-friendly guide to replacing BRACU CVIS

**Read this file first. You are the human project owner/tester; Codex writes most code.**

**Goal:** replace the public site at `https://cvis.bracu.ac.bd/` with a beautiful, secure, accessible, maintainable new version **on the same public domain**. The existing website must remain intact and available while work takes place. The university's authorized IT/domain/hosting owner performs or explicitly approves the eventual production switch.

**What this ZIP contains:** a multi-file specification, copy/paste instructions for Codex, a manual testing guide and a safe website replacement runbook. **It is not an already-built website.**

## A. What you need before you start

| Item | Why | What to do |
|---|---|---|
| **VS Code** | Edit/review code | Install the current stable VS Code from its official site. |
| **Codex in VS Code** | AI coding agent | Install the official OpenAI Codex extension or approved Codex integration, sign in, and open the **project folder**. |
| **Node.js LTS** | Run the web app locally | Install a currently supported LTS version from `nodejs.org`; verify below. Codex should verify compatibility before creating the app. |
| **Git** | Safely track changes | Install Git from `git-scm.com`. |
| **Browser** | Manual testing | Chrome or Edge plus Firefox; test on a phone if possible. |
| **GitHub/GitLab repository** | Collaboration and CI | Recommended; keep it private until authorized, protect main branch and don't store secrets. |
| **BRACU/CVIS contact** | Real production replacement | Identify who can approve branding, content, forms, domain, hosting and final launch. You do not need those answers to begin local work. |

**Check installations in VS Code > Terminal > New Terminal:**

```bash
node --version
npm --version
git --version
```

Each command should show a version. If a command is not found, install that program, then reopen the terminal. Do not guess a Node version number: use a supported LTS version compatible with the actual dependencies.

## B. Create the right folder structure — do this once

1. Create an empty folder called `bracu-cvis-website` somewhere convenient.
2. Extract this ZIP. Open the folder named `bracu-cvis-codex-blueprint` *inside* the extracted ZIP.
3. **Copy everything inside that folder** into `bracu-cvis-website`. Do not accidentally nest it one level too deep.
4. In VS Code choose **File > Open Folder > bracu-cvis-website**.
5. Check that you see exactly this structure at the top level (additional folders will be created by Codex later):

```text
bracu-cvis-website/
├── AGENTS.md                 <-- MUST be here
├── START_HERE_EASY_GUIDE.md  <-- the guide you're reading
├── README_START.md
└── docs/
    ├── 00_START_HERE.md
    ├── 01_LEGACY_AUDIT_AND_BRAND.md
    ├── ... other specification files ...
    ├── 17_REPLACEMENT_AND_CUTOVER.md
    ├── 18_COPY_PASTE_CODEX_PROMPTS.md
    ├── 19_HUMAN_TESTING_PLAYBOOK.md
    └── 20_DECISION_WORKSHEET.md
```

**Optional but recommended:** open a terminal in this folder and type `git init`, then ask Codex to prepare `.gitignore` and an initial commit. Never commit `.env` files, credentials, applicant information or unapproved assets.

## C. Follow these phases in order — one Codex prompt at a time

**The exact copy/paste prompts are in `docs/18_COPY_PASTE_CODEX_PROMPTS.md`.** Paste **only one** prompt into Codex, inspect its work, then paste the next. Do not ask it to do every phase in one reply.

| Phase | What you paste | What Codex must deliver | **You** must do before moving on |
|---|---|---|---|
| **0. Understand** | Prompt 0 | Audited page inventory, implementation plan, risks, clear missing decisions | Read and approve scope; check it knows this **replaces** the old site. |
| **1. Design options** | Prompt 1 | Three clearly different visual directions / mockups and mobile concept | Pick one; optionally have a designer improve it. **Don't let Codex choose silently.** |
| **2. Set up app** | Prompt 2 | Working Next.js/TypeScript app, folders, theme, navigation, tests/CI | Confirm `localhost` launches and nav works. |
| **3. Make homepage excellent** | Prompt 3 | Finished first impression, responsive homepage hero + selected research section | Compare desktop and phone with the design; reject generic visuals. |
| **4. Build full site** | Prompt 4, **repeat once per page family** | Research, publications, people, events, about, join, contact, etc. | Open each real page, check content and links, request fixes. |
| **5. 3D and polish** | Prompt 5 | Optimized meaningful interaction, fallbacks and reduced-motion support | Test on phone and slower hardware; disable over-heavy 3D. |
| **6. Forms and content approval** | Prompt 6 | Verified data, privacy handling; live forms ONLY if approved backend exists | Confirm actual delivery, consent, ownership and retention; otherwise do not collect data. |
| **7. QA and security** | Prompt 7 | Passing tests, security review, accessibility/performance reports, fix list | Run the manual tests from `docs/19_HUMAN_TESTING_PLAYBOOK.md`. |
| **8. Staging and replacement** | Prompt 8 | Tested staging preview, backup/cutover/rollback instructions | University owner authorizes switching the same domain; perform controlled release. |

**Stop points matter.** If you dislike the design after Phase 3, fix it **before** generating 10+ pages. That's much cheaper than redesigning finished code.

## D. What the local website looks like when it's running

After Phase 2, Codex must tell you which scripts were created. Typically you will run:

```bash
npm ci
npm run dev
```

Use the Node version in `.node-version` and the npm version in `package.json`. **Do not mix package managers or create multiple lockfiles.** Open the exact localhost URL printed in the terminal, typically `http://localhost:3000`.

**When you review each phase:**
1. Open the local website in a real browser.
2. Use responsive/mobile device view, including about 390px width and 320px width.
3. Click navigation, filters, menus, links, buttons and forms that exist.
4. Check spelling, content accuracy, keyboard navigation and missing images.
5. Give Codex a precise bug report using the **Fix prompt** at the end of `docs/18_COPY_PASTE_CODEX_PROMPTS.md`.
6. Only move to the next phase when you approve the current one.

**If the browser page is blank, terminal shows an error, or a button does nothing:** paste the exact error and repro steps into Codex; do not ask it to randomly regenerate everything. See `docs/19_HUMAN_TESTING_PLAYBOOK.md`.

## E. Design quality: how to avoid an AI-template website

**Best route for premium visuals:** a visual designer prepares approved Figma/Penpot frames, and Codex implements them. Ask for desktop + mobile designs of the homepage, research listing/detail, publication detail, people, menu, and motion storyboard. An optional 3D artist can create an original lightweight scene in Blender or Spline. Put approved references in `design/reference/` (screenshots or export specs) and tell Codex to match them. Obtain rights to every asset and font.

**No designer available?** Ask Codex in Phase 1 to create three distinct **static HTML/CSS concepts or art-direction sheets**, not a complete production site. Select the best one and refine typography, grid, content density and animation timing **before** implementation. Use the existing CVIS brand as a reference, not a rigid copy. No fake 'AI research' stock pictures, fabricated publication charts, repeated glassmorphism cards or empty decorative gradients.

## F. Your original website replacement — the part most projects miss

The current public domain **stays `cvis.bracu.ac.bd`**. You are replacing the *website*, not automatically migrating to another university-approved domain. **Changing its hosting is a separate infrastructure decision** and might require an IT-managed deployment, DNS update or reverse-proxy switch.

Before anybody switches production, an authorized admin must:
- Confirm existing hosting, domain/DNS ownership, SSL/TLS, and whether the old site has a database, CMS, uploads, forms, mail notifications or scheduled jobs.
- Back up **site files, database (if any), uploaded media, configuration and necessary content**, and **test a restore** to a safe location. Keep backups private and encrypted; no real applicant records inside this project.
- Inventory old URLs and preserve them exactly where practical, or map them to valid permanent 301/308 redirects, including publications and attachments.
- Prepare and test a nonpublic **staging** site with the actual deployment stack, headers, forms and redirects. Staging must be access-restricted; `noindex` alone is not access control.
- Approve a rollback method and name the person allowed to revert the change.
- Schedule the actual production change, smoke-test the domain right away, and monitor errors and broken links after launch.

**A Codex message saying "site complete" does NOT mean it is safe to replace production.** Use `docs/17_REPLACEMENT_AND_CUTOVER.md` for the full runbook.

## G. What files you'll receive when the project is genuinely complete

The coding agent should eventually deliver a repo that includes: actual web app code, `README.md` with setup/edit/deploy commands, content files and rights inventory, tests with meaningful passing results, CI workflows, security/release evidence, mapping of every known old URL, staged deploy instructions, rollback/restore plan and a maintainer guide. No fake data, placeholder contact functionality, hardcoded secrets or 3D feature that fails on phones.

## H. What I need from CVIS/BRACU before the last phase (not before local design)

Open `docs/20_DECISION_WORKSHEET.md`, add answers when you obtain them. The critical items are (1) authorized site/branding approver, (2) DNS/hosting administrator and production target, (3) original logos/photographs/verified content, (4) whether Join Us/contact needs live submissions and who receives them, and (5) security/hosting requirements of university IT. Unknown answers must not be silently invented by Codex.

**NEXT ACTION:** Open `docs/18_COPY_PASTE_CODEX_PROMPTS.md`, copy **Prompt 0**, paste it into Codex in the project folder, and approve the Phase 0 plan. Nothing touches the live site.
