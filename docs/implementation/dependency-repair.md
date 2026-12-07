# Dependency and production build repair

The original `package-lock.json` contained entries without versions or integrity hashes. An install using that lock failed with `Invalid Version`, and an attempted repair that retained invalid platform flags failed with `EBADPLATFORM` on Windows. The installed Three.js declarations referenced missing directories, including `src/renderers`. Zod also had an installed entry without npm version metadata. npm regenerated the lock from the manifest in a clean directory. The replacement pins 423 entries with integrity hashes and restores optional platform metadata, including the Linux SWC binary for Vercel.

| Dependency | Before | After |
| --- | --- | --- |
| `next`, `eslint-config-next` | 16.4.3 | 16.5.0 |
| `@types/three` | 0.185.4 | 0.186.0 |
| `zod` | Invalid nested entry | 4.6.7, shared by the lint plugin and validator |
| `cross-spawn` | 7.0.6 | 7.1.1 |
| `typescript-eslint` | 8.72.0 | 8.74.0 |
| `minimatch` through `typescript-eslint` | 10.2.6 | 11.0.10 |

Three.js stays at 0.186.1, TypeScript at 6.0.3, and the shared Playwright core at 1.64.1. ESLint 9.39.5 is end of life. `eslint-plugin-jsx-a11y` 6.10.2 declares support through ESLint 9, so upgrading requires compatible plugin support. [ESLint release support](https://eslint.org/version-support/)

The original npm audit reported one critical and six moderate findings. `eslint → cross-spawn` accounted for the Windows command and argument injection advisories. `eslint-config-next → typescript-eslint → @typescript-eslint/typescript-estree → minimatch` accounted for the glob advisories and dependent entries. Both are development tooling. The production dependency `next` accounted for the cache disclosure and poisoning, image optimizer, Edge cookie and forwarded response advisories. The complete lockfile audit now reports zero findings.

- Windows command and argument injection. [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m), [GHSA-m6qr-m48x-3xhh](https://github.com/advisories/GHSA-m6qr-m48x-3xhh), [GHSA-w3gc-668g-rf8f](https://github.com/advisories/GHSA-w3gc-668g-rf8f)
- Glob resource exhaustion and escaping behavior. [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249), [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4)
- Next.js advisories affecting 16.4.3. [GHSA-mfr8-8qww-v76h](https://github.com/advisories/GHSA-mfr8-8qww-v76h), [GHSA-vc7v-qv4w-wrv8](https://github.com/advisories/GHSA-vc7v-qv4w-wrv8), [GHSA-7qx7-33qx-rqx2](https://github.com/advisories/GHSA-7qx7-33qx-rqx2), [GHSA-f3mh-rxg3-f5g2](https://github.com/advisories/GHSA-f3mh-rxg3-f5g2), [GHSA-pc58-hwjq-p385](https://github.com/advisories/GHSA-pc58-hwjq-p385), [GHSA-rhh4-g77r-r9qj](https://github.com/advisories/GHSA-rhh4-g77r-r9qj), [GHSA-vvgp-ww4w-46vf](https://github.com/advisories/GHSA-vvgp-ww4w-46vf)

## Local verification

Used Node 24.22.1 from `D:\npm-cache` and npm 10.9.3. System Node 22.18.0 is below the repository's minimum of 22.23.4 or 24.22.1. Node 24.22.1 is the existing project pin and an LTS security release. [Node 24.22.1 release](https://nodejs.org/en/blog/release/v24.22.1)

| Command | Result |
| --- | --- |
| `npm ci --cache D:\npm-cache --prefer-offline --no-audit` | Passed with 362 installed packages on Windows |
| `npm ls three @types/three playwright-core zod cross-spawn minimatch --all` | Passed. Playwright and Zod each deduped to one version |
| `npm run typecheck` | Passed. All 19 original errors cleared |
| `npm run lint` | Passed with zero warnings after fixing internal links and excluding local agent tooling from site lint |
| `npm test` | Passed, 11 tests |
| `npm run validate:content` | Passed. Editorial approval remains pending |
| `npm run build` | Passed with Next.js 16.5.0 |
| `npm audit --json --cache D:\npm-cache` | Passed, zero known vulnerabilities reported |
| `npm run format:check` | Failed on existing formatting across 37 files. The CI gate remains enabled |
| `npm run test:e2e -- --config=.cache/playwright-local.config.ts --workers=1` | Three passed and three failed using the laptop's existing Chromium headless shell and the production build. Playwright's pinned browser binaries were unavailable |

The browser failures concern accessible names and landmarks on the homepage, missing goal content when JavaScript is disabled, and an invalid research URL responding with HTTP 200 instead of 404. Mobile navigation, reduced motion, and WebGL fallback passed. Sandboxed Cloudinary requests also logged `EACCES`. These browser checks targeted localhost. The runner was interrupted during teardown after all six cases reported results.

The lockfile is valid and unignored. Git reports it as untracked, so it must accompany the manifest when the repair is committed. CI and Playwright now use npm. The production build is verified locally. GitHub CI and a Vercel build remain unverified, and formatting and browser failures still block release readiness.

## Files changed

- Dependencies and tooling — `package.json`, `package-lock.json`, `.github/workflows/ci.yml`, `playwright.config.ts`, `eslint.config.mjs`, `.prettierignore`.
- Internal links — `app/error.tsx`, `app/research/[slug]/page.tsx`, `components/layout/Header.tsx`, `components/layout/Footer.tsx`.
- Documentation — `README.md`, `START_HERE_EASY_GUIDE.md`, `docs/05_TECHNICAL_ARCHITECTURE.md`, `docs/07_SECURITY_AND_THREAT_MODEL.md`, `docs/10_TEST_PLAN_AND_MANUAL_QA.md`, `docs/11_CI_CD_DEPLOYMENT_OPERATIONS.md`, `docs/18_COPY_PASTE_CODEX_PROMPTS.md`, `docs/19_HUMAN_TESTING_PLAYBOOK.md`, `docs/VERCEL_DEPLOYMENT.md`, and this note.
