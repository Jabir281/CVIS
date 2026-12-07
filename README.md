# CVIS website replacement — local vertical slice

This workspace contains the CVIS Next.js development preview, based on the selected Stitch references under `reference/`.

Read [the current handoff](docs/implementation/FINAL_HANDOFF.md) and `AGENTS.md`. The old university website and domain remain untouched.

## Local setup

Use Node **24.22.1** from `.node-version` and npm **10.9.3** from `package.json`. PowerShell users can use `npm.cmd` without changing execution policy.

```text
npm ci
npm run format
npm run format:check
npm run lint
npm run typecheck
npm run validate:content
npm test
npm run audit:dependencies
npm exec -- playwright install
npm run test:e2e
npm run dev
```

Use the reviewed `package-lock.json` with `npm ci` for reproducible installs. On this Windows workspace, use `npm ci --cache D:\npm-cache` to keep package downloads on the D drive.

Development URL: `http://127.0.0.1:3000`. `npm run build` validates content and builds Next; `npm start` runs production mode. Browser tests build/start their own production server; keep port 3000 free.

Offline checks available now:

```text
node scripts/check-design-inputs.mjs
node scripts/validate-content.mjs
node --test tests/*.test.mjs
```

## Source organization

- `app/`: homepage, research details, joining, loading, error, 404, robots.
- `features/home/`: separate homepage sections; `components/layout/`: navigation/footer.
- `components/three/`: posters, controls, lazy renderer, scene models, geometry and frame scheduling.
- `content/`: draft site data and exact proposed goal copy; `lib/content/`: runtime validation and shared adapter.
- `lib/security/` and `proxy.ts`: nonce CSP and response policy.
- `styles/`: approved tokens/responsive styling; `tests/`: Node checks and pending Playwright/axe suite.

Edit facts only in shared content records. Draft statuses are enforced until a reviewed publication workflow is added. The reference's citations, people, photographs, equipment and claims are not verified content. See [source inspection](docs/implementation/stitch-source-audit.md).

Full directories, publication search/citations, verified content and standalone about/contact/privacy/accessibility pages remain after the build and screenshot gate. See the [dependency repair evidence](docs/implementation/dependency-repair.md) and [deployment preparation](docs/VERCEL_DEPLOYMENT.md) for the current verification status.
