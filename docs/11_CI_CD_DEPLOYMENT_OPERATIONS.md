# 11 — Industry-standard pipeline, staging, deployment and operations

## Repository rules
- Git protected `main`; feature branches; small pull requests with issue/task and acceptance checks; human review required (for production and security-affecting code, a second authorized reviewer is ideal).
- Conventional commits optional; meaningful commit history required. Enforce PR templates, code owners for security/deployment/content, and change documentation.
- No local build output, `.env` secrets, applicant data or credentials in git. Keep reproducible lockfile and runtime version.
- Reproducible dev experience documented in root `README.md` (Codex creates app README during implementation); never expect a new maintainer to intuit commands.

## CI checks — mandatory on PR
1. Checkout, use pinned Node LTS and npm, then install from `package-lock.json` with `npm ci`.
2. `format:check`, `lint`, `typecheck` with zero errors and no unsafe blanket suppressions.
3. Validate content data and licensed media manifest; check internal links, broken slugs, duplicate DOI/IDs, unauthorized placeholder status.
4. Unit and component tests; integration tests; Playwright E2E on a built preview (at least critical route smoke tests per PR; full matrix nightly/before release).
5. A11y automated axe assertions, representative screenshot diffs reviewed by human; Lighthouse/performance budgets with intentional baseline.
6. Dependency vulnerability/license audit (SCA), CodeQL/semgrep-equivalent SAST, secret scanning, SBOM if tooling permits; failure triaged transparently.
7. Production build and artifact inspection to ensure no debug, secrets or personal data.

**Important:** Set up CI only with commands and workflows that actually exist. Codex must create matching `package.json` scripts and executable tests; placeholders don't count. CI actions should use minimal permissions, pinned versions/SHA as supported and no PR access to deployment secrets.

## CD architecture
- **Environments:** local -> ephemeral preview on every PR (synthetic/approved data) -> protected staging on approved branch -> production after authorized approval.
- **Host choice:** managed provider that supports Next App Router/static caching, TLS, WAF/rate limit, CSP/security headers, protected environment variables, audit logs, deploy preview, recovery/rollback. The university may mandate institutional infrastructure; confirm before selecting provider.
- **Promotion:** build immutable revision, identify git SHA, smoke test staging, security/header check, content and art-direction sign-off, gated production approval, deploy same tested artifact where possible, postdeploy smoke and monitoring.
- **Credentials:** OIDC identity federation preferred where supported, least-privilege scopes, secret rotation, scoped environment; no personal access tokens in workflow YAML and no public `NEXT_PUBLIC_` secrets.
- **Routing:** old-to-new redirects verified, canonical domain set, HTTPS forced, CDN cache rules documented. Staging is `noindex` **and protected** (robots/noindex alone cannot secure confidential content).

## Deployment smoke tests
- Homepage and 2+ interior routes load with no client errors, correctly served fonts/assets/images, semantically correct metadata.
- TLS and redirect verified on authorized domain; CSP and other response headers appear on actual deploy (not only local Next config).
- Navigation and publication link work on desktop/mobile; WebGL fallback works.
- Content source and timestamps correct; old URL redirects sample; sitemap/canonical coherent.
- Live forms either explicitly disabled with truthful UI or deliver to approved backend after sandbox testing; secrets not exposed in JS/HTML.
- Analytics/monitoring only if privacy approved; no accidental third-party scripts added by hosting defaults.

## Monitoring and incident readiness
- Synthetic uptime monitoring and basic error alerting with named on-call/contact; metrics for errors, latencies, page failures and request throttling. Avoid user-level tracking where not required.
- Structured logs with privacy redaction; limited retention and access, correlation IDs that do not embed student IDs. Alerts for sustained 5xx spikes, deployment failures, WAF anomalies/abuse and certificate expiry.
- Runbook with domain owner, hosting owner, repository maintainers, security response person and communications contact. Escalation and handling of personal data incidents require institutional policy.
- Backups: repo and static assets versioned; if data services introduced, encrypted backups, retention, restore verification, RPO/RTO assigned. Test at least one rollback and restore exercise (where applicable).
- Document clean rollback: previous immutable deployment, content schema backward compatibility, stale caches, DNS operations only if institution approved. No ad hoc hotfix directly on prod without review.

## Routine cadence (choose named owner)
- Weekly: dependence/security alert triage; uptime/error spot check.
- Monthly: patch deps, run accessibility/performance smoke, verify contacts/people/event accuracy and WAF rules.
- Quarterly: permissions audit, backups/recovery drill, response drill, verify dependency and hosting support status.
- After material change: refresh threat model and architecture decision record.

## Handoff artifacts
`README.md`, `docs/decisions/`, deployment runbook, environment variables list with **names and purposes only**, secrets rotation method (without values), security review record, content-editing guide, content ownership matrix and known-issues list. Production change is incomplete without these.
