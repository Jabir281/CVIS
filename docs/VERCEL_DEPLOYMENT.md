# Vercel deployment preparation

Use the Next.js preset with repository root `.`, Node 24.x and npm. The project uses per-request CSP nonces and requires normal Next.js hosting. See [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs) and [project settings](https://vercel.com/docs/project-configuration/project-settings).

## Intended dashboard settings

| Setting | Intended value / prerequisite |
| --- | --- |
| Git repository | `Jabir281/CVIS`; verify ownership/access and remote history first |
| Framework preset | Next.js |
| Root directory | Repository root (`.`), once the root application exists |
| Package manager | npm 10.9.3 with the reviewed `package-lock.json` included in Git |
| Install/build/output overrides | Leave framework defaults unless a tested requirement justifies an override |
| Node.js | Node 24.x in Vercel. Local and CI pin in `.node-version`. |
| Environment variables | None required by the intended public informational application; no integration secrets or invented settings |
| Preview access | Restrict access using deployment protection before sharing unapproved institutional content |
| Production branch | Do not select or change until remote history and release policy are verified |
| Custom domain | Do not add `cvis.bracu.ac.bd` or modify university DNS |

No Vercel account IDs, domain configuration or deployment integration were created. A provider-managed URL does not grant institutional publication approval. Keep live Join/contact integrations disabled until their data-handling requirements are approved.

## Before connecting GitHub

Complete the application and dependency verification, commit the lockfile, run all required checks, and inspect the resulting artifact. Verify reference HTML under `design/` and `reference/` is excluded from deployed assets. Confirm that imports do not read browser globals on the server, and that no runtime fetch requires a private service.

Use an authorized protected preview for HTTP header/CSP, routing, WebGL fallback, browser accessibility and asset checks. Retain noindex separately from access protection. Document the actual settings, deployment identifier and observed results here after that occurs. The production domain and existing live site remain untouched.
