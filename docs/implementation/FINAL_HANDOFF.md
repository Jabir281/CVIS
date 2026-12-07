# Current handoff — vertical slice authored; validation blocked

Updated 2026-10-26. **The complete requested website is not finished.** Complete references are now supplied and read; substantial Next.js application source has been written. Dependencies cannot be downloaded in this execution environment. No running app, successful production build, browser screenshot or verified visual fidelity is claimed.

## 1. Implemented source features

Root Next.js App Router structure; strict TypeScript; centralized approved tokens; responsive homepage composition; institutional header/native mobile navigation/footer; research cards and detail routes; publication/brain panel; honest people/facilities/event review states; joining/contact/policy information; `/join` and `/join-us` redirect; loading/error/404 states; robots/noindex.

Three scientific experiences are ported into scoped modules: hero point cloud/scan plane, goal stage transformations and procedural brain. Source includes lazy loading, static SVGs, keyboard/pointer controls, reduced motion, pause/reset, failure/retry, visibility suspension and teardown. These are **authored, not browser-verified**.

## 2. Architecture

`app/` composes `features/home/` and shared layout. `lib/content/` validates the only two content records. `components/three/SceneFigure.tsx` imports the renderer after mount/intersection. Pure geometry and the injected frame scheduler are independently testable.

Per-request nonce CSP uses Proxy and dynamic HTML via the layout's headers access; responses are private/no-store. This deliberate caching trade-off is recorded in [ADR 002](../decisions/002-vertical-slice-and-rendering.md). Real response/browser CSP checks remain pending.

## 3. Content sources

`content/site.json` contains preview identity, navigation, draft topic introductions, the legacy title/source and pending-review labels. `content/goal.json` contains the exact user-supplied copy with explicit review notice. `lib/content/schema.ts` bounds and validates values, rejects unsafe URLs/markup/duplicates and prevents silently marking this preview published.

No author/year/venue/DOI, equipment inventory, profile, affiliation, partner, achievement or event was fabricated. Generated photos from the source are withheld. Full publication/person/event schemas and approved records remain outstanding.

## 4. Three.js structure and references

The initial zero-byte blocker is **resolved**. All three full HTML files under `reference/` were read, including scripts. [Source audit](stitch-source-audit.md) records sizes, hashes, cameras, geometry, dependencies and unsafe/unverified source content.

- `geometry.ts`: deterministic hero/goal samples and stable-buffer morphing.
- `scenes.ts`: cloud/cage/scan/bounds, stage visuals, procedural brain surfaces.
- `renderer.ts`: lighting, responsive camera/DPR, controls, lifecycle and disposal.
- `frame-loop.ts`: one injected cancellable animation loop.
- `ScenePoster.tsx`: server-renderable SVG illustrations.
- `SceneFigure.tsx`: client controls, lazy mounting, status/fallback/retry.

No anatomical asset or patient imaging was downloaded. The prescribed illustrative brain caption is present. Actual GPU/context-loss/mount teardown remains unverified.

## 5. Actual results

| Command/check | Result |
| --- | --- |
| Complete source reading and SHA-256 inventory | Completed; original exports unchanged |
| `node scripts/check-design-inputs.mjs` | PASS: all three references available |
| `node scripts/validate-content.mjs` | PASS: both preview records validate |
| `node --test tests/*.test.mjs` | PASS: **11 tests**, zero failures |
| Unit coverage | Content loading; unsafe URL/markup/oversize/duplicate/review failures; reference availability; ten contrast pairs; finite deterministic geometry; morphing; loop scheduling/disposal; production CSP construction |
| npm registry version query | FAIL: EACCES |
| Corepack pinned pnpm download, with workspace-local COREPACK_HOME | FAIL: EACCES |
| `npm.cmd run build` | FAIL: content validation passes, then `next` executable is missing |
| Git status/remote/branch/log | FAIL: not a repository |
| Git remote lookup | FAIL: github.com:443 unreachable |
| Source grep for raw HTML, ts-ignore, any, global scene functions, CDN scripts and fake application success in new app code | No matches; not a full SAST/secrets audit |

Formatter, ESLint, TypeScript, dependency/license audit, Playwright, axe, screenshots, performance, real-device checks, production artifact review and GitHub CI are **NOT RUN**. Authored browser tests target 1440/1024/768/390/320, mobile navigation, routes, no-JS, reduced motion, WebGL failure, mount/unmount, 404, redirects and response headers. Authored tests are not passing evidence.

The actual local Node is 22.18.0. `.node-version` now selects inspected LTS 24.22.1; no runtime upgrade occurred. See [dependency review](dependency-review.md) for researched pins and unresolved compatibility/audit checks.

## 6. Security and risk

No backend, personal-data collection, tracking, browser storage, authentication, CMS or database. No Stitch CDN scripts/fonts/generated photographs are included. CSP denies frames/objects/inline script attributes and production eval; dev-only eval is scoped to Next tooling. No private data or credentials were used.

The manifest is not installed, resolved, audited or locked. TypeScript 7 was rejected because maintainers report lint API incompatibility; 6.0.3 selected. Three declaration/runtime minor compatibility must be checked. No peer/type/lint gate was disabled. CI intentionally fails until a real reviewed lockfile exists. HSTS waits for approved HTTPS deployment readiness.

## 7. Vercel

[Deployment guide](../VERCEL_DEPLOYMENT.md): Next.js preset, repository root, pnpm 12.15.0, Node 24.22.1, framework default build/output, no required application secrets, protected preview only. No project, integration, deployment or domain change was performed. Do not configure `cvis.bracu.ac.bd`.

## 8. Remaining implementation

Current phase is the homepage vertical slice, blocked at install/build/browser review. Restore permitted registry access, use the pinned patched runtime, install with strict peers, generate/review the actual lockfile, run format/lint/types/content/units/audit/build/browser checks, fix failures and inspect screenshots against Stitch.

Then complete the remaining families: about, research directory, publication directory/details/search/filters/verified BibTeX, people/roles/alumni, events, facilities, standalone contact/privacy/accessibility. Homepage sections do not replace those routes. Complete verified content, full URL migration, security/SAST/secrets/performance evidence and human review. No new design selection or ordinary implementation permission is needed.

## 9. Institutional approvals

Still required: sponsor/mark permission, current content/contact verification, media rights, joining-workflow continuity, intake data controller/provider/retention/privacy notice if enabled, IT/security/accessibility review, protected staging, backups/restore, release/rollback owners and publication approval. The old website remains unchanged.

## 10. Git delivery

Target: https://github.com/Jabir281/CVIS.git. No local `.git`; remote history cannot be inspected through Git. No branch, commit SHA, push or PR exists. Suggested branch after remote verification: `feat/approved-stitch-implementation`. No force-push or unrelated initialization was performed.

Current failure is connectivity, not established missing authentication. If credentials are requested after connectivity is restored, use local Git credential-manager sign-in or GitHub CLI browser login; never send tokens in chat. Preserve remote history and validate all quality gates before pushing.

Changed areas: root application/tool configuration, `app/`, `components/`, `features/`, `lib/`, `content/`, `styles/`, `scripts/`, `tests/`, `.github/workflows/`, README and current implementation/decision/deployment records. Original reference HTML and Phase 1 artifacts are preserved.

---

# Historical initial handoff — before complete sources arrived

The following record describes the earlier attempt. Its empty-file/no-application observations are superseded by the current report above.

Date: 2026-10-25. This is an honest interim handoff, **not a completion or production-readiness report**. The requested website has not been implemented or pushed. Existing university services were not changed or security-tested.

## 1. Implemented features

- Centralized approved concept colors, action/focus semantics, spacing, button radius and motion duration in `styles/tokens.css`.
- Exact user-supplied goal copy in `content/goal.json`, explicitly draft and pending CVIS review.
- Executable source-availability check and three focused foundation tests.
- `.gitignore` for secrets, dependencies, caches, local deployment configuration and generated outputs.
- Recorded latest authorization and supersession of old art-direction instructions in ADR 001 and current-status notices.

No rendered page, route, navigation, publication filter, citation copy, form, gallery or 3D experience exists yet. Nothing in the old prototype gallery is presented as the completed replacement.

## 2. Architecture

The authorized target is a single root Next.js App Router application with strict TypeScript, server-rendered content, small client components, validated shared content, security headers, executable CI and isolated Three.js scenes. This architecture is not scaffolded yet. Dependency versions, advisories, licenses, compatibility and lockfile installation could not be verified through the local package manager.

No monorepo, backend, database, CMS, authentication, third-party tracking or personal-data collection was introduced.

## 3. Content sources

`content/goal.json` is the only new content record. Its copy comes directly from the owner's directive and is **NEEDS_APPROVAL**, not an official mission. Render its review notice whenever used in a development preview. The prior migration inventory remains preliminary; no people, papers, equipment, events, DOI records, metrics, photos or partners were invented or promoted to approved content.

## 4. Three.js structure and source blockers

All three requested files are absent from `design/stitch/`. Matching files were found under `reference/`, each **0 bytes**:

- `approved-homepage.html`
- `goal-visualization.html`
- `brain-visualization.html`

There is no geometry, camera, lighting, animation code, stylesheet or referenced media to inspect in those files. No associated glTF/model asset was found in the workspace file inventory. Do not fabricate replacement scenes or use the older unselected prototypes. Complete exports belong under `design/stitch/` or `reference/`; preserve associated assets and their provenance.

After source inspection, implement shared renderer lifecycle utilities and isolated hero, goal and brain clients with static fallbacks and the user's required controls. Mount/unmount, context loss, reduced motion, offscreen/hidden-tab suspension, resource disposal and touch interaction remain **NOT IMPLEMENTED / NOT TESTED**.

## 5. Actual verification results

| Command / check | Observed result |
| --- | --- |
| Read AGENTS, easy guide, README_START, docs/00–20 and all seven existing implementation Markdown files | Completed; truncated source reads were recovered in smaller reads |
| Workspace file inventory including hidden files and reference directory sizes | No app or Git history; three reference files are 0 bytes |
| `node --version` | `v22.18.0` |
| `npm.cmd --version` | `10.9.3`; PowerShell `npm` shim was blocked by execution policy, so the native `.cmd` entry point was used without changing policy |
| `pnpm --version` | Command unavailable |
| `npm.cmd view next version --fetch-retries=0 --fetch-timeout=15000 --cache .cache/npm` | FAILED: registry request returned `EACCES`; no dependency version/install established |
| `node --test tests/foundation.test.mjs` | PASS: 3 tests, 0 failures; reference failure/discovery cases, 10 selected token contrast pairs, draft copy/stage status |
| `node scripts/check-design-inputs.mjs` | Exit 1, expected BLOCKED: missing canonical references and empty alternate exports |
| `git status --short`, `git remote -v`, `git branch --show-current`, `git log --oneline -5` | FAILED: not a Git repository |
| `git ls-remote https://github.com/Jabir281/CVIS.git` | FAILED: connection to github.com:443 unavailable |
| GitHub connector repository metadata read | FAILED: connector returned `Unknown tool` |

Formatting, ESLint, TypeScript, full content schema validation, component/integration/E2E, browser screenshots, axe, production build, dependency audit, SAST and production artifact review are **NOT RUN**. No package scripts or CI workflow claim otherwise. Browser tooling availability was not evaluated for an application because no application exists. Token contrast tests are not a rendered-interface accessibility audit.

Run the two Node commands above from the repository root; they require no package download. Tests use a temporary subdirectory of workspace `.cache/` and remove only that verified temporary directory.

## 6. Security and remaining risks

No services, credentials, applicant records, external runtime scripts, network listeners, forms or backend were added. The ignore file excludes secrets and generated artifacts. That is preparatory hygiene, not a security assessment. CSP, response headers, dependency supply chain, XSS behavior, deployment controls and production errors still require implementation and validation.

The empty source files prevent visual/behavioral verification. The local registry restriction prevents installation and production validation. Remote connection failure prevents inspecting history, determining access or safely pushing. These blockers must not be disguised by generating an arbitrary replacement or a guessed lockfile.

## 7. Vercel

See [VERCEL_DEPLOYMENT.md](../VERCEL_DEPLOYMENT.md) for provisional root-app settings and explicit prerequisites. No Vercel project, domain, deployment or Git integration was created. Node/package versions and deployability remain unverified. No localhost-dependent application code exists.

## 8. Known limitations and continuation

1. Save the **nonempty complete Stitch exports**, including scene code and assets. Existing filenames alone are insufficient.
2. Use an execution environment that permits package-registry downloads and GitHub Git traffic. This session's restrictions do not allow sandbox escalation; no elevated retry or bypass was attempted.
3. Verify current dependencies and advisories, install one package manager/lockfile, inspect remote history and continue the already-authorized local implementation.
4. Implement and validate the vertical slice, page families, all three scenes, security controls, CI and full responsive/browser checks. Compare against the actual approved design before claiming fidelity.
5. Commit/push only after destination/history, diff, secret hygiene and all required quality gates pass. If a later connection reports missing authentication, sign in locally using the installed Git credential manager or `gh auth login --web` after GitHub CLI is installed. Do not paste credentials into chat. Current failures establish a connection problem, **not an authentication diagnosis**.

## 9. Institutional approvals

Still required: sponsor/publication and marks, content owner and verified datasets, media rights/consent, contact channels, required joining-workflow continuity, data controller/retention/provider/privacy notice for any future intake, protected staging, hosting/IT/security review, backups/restore, release operators and rollback. These block their dependent operations. They do not require repeating the approved design selection or asking again for ordinary local engineering permission.

## 10. Git delivery

- Authorized repository: https://github.com/Jabir281/CVIS.git
- Local repository: none; initialization intentionally deferred until remote history can be inspected.
- Branch: none. Suggested future feature branch: `feat/approved-stitch-implementation`, subject to checking existing branches.
- Commit SHA: none.
- Push: **NOT PERFORMED**.
- Pull request: none.

Changed/new files: `.gitignore`, `styles/tokens.css`, `content/goal.json`, `scripts/check-design-inputs.mjs`, `tests/foundation.test.mjs`, `design/stitch/README.md`, `docs/decisions/001-approved-stitch-implementation.md`, `docs/VERCEL_DEPLOYMENT.md`, this handoff, and current-status notices in `decisions.md`, `phase-checklist.md` and `design-review.md`. Historical specifications and prototypes are preserved. Package-manager logs are local ignored files under `.cache/`.
