# Dependency review — installation and audit blocked

Date: 2026-10-26. Official registry/package pages and maintainer documentation were inspected through read-only web access. Local package downloads fail with EACCES. **No installed tree, lockfile, transitive security/license audit, or proven peer compatibility exists.** Manifest pins remain subject to successful installation and validation.

| Package | Pin | Need / evidence |
| --- | --- | --- |
| next | 16.4.3 | Required App Router; [registry](https://registry.npmjs.org/next/latest), MIT, Node >=20.9, React 19 peer |
| react / react-dom | 19.3.1 | UI rendering; [React](https://registry.npmjs.org/react/latest), [React DOM](https://www.npmjs.com/package/react-dom?activeTab=versions), MIT |
| three | 0.186.1 | Three approved scientific scenes; [registry](https://registry.npmjs.org/three/latest), MIT |
| pnpm | 12.15.0 | One package manager; [registry](https://registry.npmjs.org/pnpm/latest), MIT |
| typescript | 6.0.3 | Compatible compiler API line described by [typescript-eslint maintainers](https://github.com/typescript-eslint/typescript-eslint/issues/12518). Current 7.0.2 examined and rejected due to incompatible lint APIs |
| eslint / eslint-config-next | 10.13.0 / 16.4.3 | Static/framework checks; [ESLint](https://www.npmjs.com/package/eslint), [Next config](https://www.npmjs.com/package/eslint-config-next?activeTab=versions) |
| prettier | 3.9.10 | Formatter; [stable tags](https://www.npmjs.com/package/prettier?activeTab=versions) |
| @playwright/test | 1.64.1 | Browser/fallback/route/screenshot checks; [tags](https://www.npmjs.com/package/%40playwright/test?activeTab=versions) |
| @axe-core/playwright | 4.14.0 | Browser accessibility checks; [package](https://www.npmjs.com/package/%40axe-core/playwright?activeTab=versions) |
| @types/react / @types/react-dom | 19.3.0 | [React declarations](https://www.npmjs.com/package/%40types/react?activeTab=versions), [DOM declarations](https://www.npmjs.com/package/%40types/react-dom?activeTab=versions) |
| @types/three | 0.185.4 | [Latest surfaced types](https://www.npmjs.com/package/%40types/three?activeTab=versions); runtime minor differs. Established APIs only; must typecheck without suppressions |
| @types/node | 22.19.21 | [Published Node 22 declarations](https://www.npmjs.com/package/%40types/node?activeTab=versions); common crypto/configuration API subset, reconcile with approved runtime during install |

The [Node download page](https://nodejs.org/en/download) lists 24.22.1 LTS and 22.23.4 LTS. `.node-version` selects 24.22.1; engines permit those patched lines. The actual machine is still 22.18.0; only dependency-free tests ran there. No runtime was replaced.

## Security, maintenance and compatibility

[Next's October 14 update](https://nextjs.org/blog/nextjs-security-update-october-14-2026) identifies fixes in 16.4.1; selected 16.4.3 is newer. This is not a complete transitive audit. [React's blog](https://react.dev/blog) and [Three's advisory page](https://github.com/mrdoob/three.js/security/advisories) were inspected; Three showed no published advisories, which is not proof of safety. Release activity indicates maintained projects.

[Next's browser baseline](https://nextjs.org/docs/architecture/supported-browsers) is Chrome/Edge/Firefox 111+ and Safari 16.4+. Three requires capable WebGL; static SVG/HTML remains available otherwise. Actual browser and device compatibility is unverified.

Use standard CSS instead of Tailwind CDN, native fonts instead of unlicensed external font assets, built-in Node tests instead of a second unit-test runtime, and bounded content validators for the two preview records. Full content families will require additional schemas. No Zod or animation framework is added unnecessarily.

CI actions are pinned to inspected official commit URLs: [checkout v7.0.1](https://github.com/actions/checkout/commit/3d3c42e5aac5ba805825da76410c181273ba90b1), [setup-node v7.1.0](https://github.com/actions/setup-node/commit/949feb2413d6458794dcd2491c4babbbce0c15c1). Permissions are read-only, credentials are not persisted, and no deployment secrets or pull_request_target execution are configured.

Next evidence: recheck metadata, install with strict peers, generate/review the real lockfile, audit licenses/advisories, run formatter/lint/types/units/build/browser tests, fix incompatibilities. Do not suppress failures or invent the lockfile. CI intentionally fails until the lockfile exists.
