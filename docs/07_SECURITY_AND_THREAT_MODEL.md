# 07 — Security engineering, threat model and verification

## Security goal and scope
A site cannot be made “unhackable.” We instead target **OWASP ASVS 5.0.0 Level 2 where applicable**, document nonapplicable controls with justification, review against **OWASP Top 10:2025**, and have a qualified human conduct authorized prelaunch security review. Both standards must be checked against their current official versions at implementation. This document sets minimum controls, not an external certification.

**Assets:** lab's domain/reputation, public site availability/integrity, publication data, source code and deployment credentials, prospective applicant personally identifiable information (PII), contact form submissions, DNS/TLS, third-party services. **Actors:** anonymous users, legitimate editors/developers, malicious bots, compromise of an npm dependency, compromised content/vendor account, cloud operator, mistaken staff actions.

**Trust boundaries:** browser -> CDN/WAF -> Next app/API (if enabled) -> managed delivery/storage/email; CI -> deploy platform; content files -> build pipeline. User-input, vendor webhooks and edited content must be considered untrusted. No public logins, no CMS admin and no writable backend in phase 1 = reduced exposure.

## Threat model (maintain as `docs/threat-model.md` during implementation)
| Threat | Scenario | Required control and verification |
| --- | --- | --- |
| Spoofing / account takeover | Compromised deploy/CMS/editor account | SSO where available, hardware-backed MFA, scoped roles, short-lived access, audit log, no shared admin |
| Tampering / supply chain | Malicious dependency/CI action modifies JS | Pinned lockfile/actions, provenance review, SCA/SAST/secret scanning, protected branches, mandatory review |
| Repudiation | Untraceable content or deployment change | PR history, deployments linked to commits, least-sensitive audit logs, versioned content approvals |
| Information disclosure | Leaked student IDs, forms, tokens, source maps | Never client-bundle secrets, redacted logs, access controls, encrypted provider storage, no-store for PII, data lifecycle |
| Denial of service / spam | Bot traffic/submission flooding | CDN rate controls and limits, edge WAF where approved, application-level throttling, resource caps, queue limits |
| Privilege escalation | Server action/API missing authz | Per-action authorization (if privileged feature exists), deny-by-default, forced-browse negative tests |
| Injection/XSS | Search params, Markdown, links, submitted messages | Context-aware escaping, schema validation, safe Markdown renderer, strict CSP, no unsafe HTML |
| SSRF/open redirect | External URL fetch or redirect from query | Avoid user-selected server fetches; origin allowlist, DNS/IP protections, fixed redirect destination map |
| CSRF/cross-origin abuse | State-changing form called from another origin | CSRF design appropriate to auth/session model, origin checks, SameSite cookies where used; no open CORS |
| Broken security config | Missing HTTPS/security headers, debug exposed | Infrastructure-as-code review, deploy checks, fail closed, production health checks |

## Mandatory controls by layer

### 1. Transport, DNS and hosting
- HTTPS everywhere; TLS 1.2+ or institution policy (prefer TLS 1.3), modern certificates and automatic renewal, strict HTTP->HTTPS redirect, valid canonical host.
- HSTS (`Strict-Transport-Security`) after confirmed HTTPS readiness; only consider `includeSubDomains`/preload with **explicit domain owner approval** because they affect other subdomains.
- DNS protection: restricted admin, MFA, registrar lock where supported, reviewed DNS records. DNSSEC if institution supports/owns it; do not change university DNS without approval.
- CDN + supported WAF/bot rules + per-route limiting for forms; backup origin shielding if provider supports it; protect infrastructure against direct origin access where applicable. WAF complements, never replaces code controls.
- Patch OS/runtime/build image, use managed environment where possible, keep prod/staging isolated and minimal privileges.

### 2. HTTP security headers and CSP
- `Content-Security-Policy`: design the strongest tested policy possible (script/style/image/font/connect/frame/worker sources, `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'none'` or approved exception, `form-action` allowlist); start report-only in staging, audit reports, then enforce. **Do not casually add `'unsafe-inline'` or `'unsafe-eval'`.** Choose hash/nonces carefully: dynamic nonces can change caching/static behavior in Next.js; document strategy and test production static output and third-party scripts. Avoid third-party embeds if they force weak CSP.
- `X-Content-Type-Options: nosniff`; `Referrer-Policy: strict-origin-when-cross-origin` (or stricter if desired); reasonable `Permissions-Policy` disabling unused camera/mic/geolocation; safe frame policy via CSP. Set secure cache headers by content type.
- Never rely only on legacy `X-XSS-Protection`, CORS, meta tags or `robots.txt` for security. CORS is not auth.
- Ensure no framework debugging pages, version disclosure where avoidable, verbose errors, secrets or credentials in public output.

### 3. Content and code
- React escapes interpolated strings by default; retain escaping in all content and prohibit raw user HTML. Markdown must not execute JS/JSX (no untrusted MDX), allowed href schemes only; validate image domains.
- Zod/schema validation at server boundary, with maximum string lengths, sizes, accepted character sets where appropriate, MIME checking if uploads someday exist.
- If DB later added: prepared statements/ORM parameterization, minimum-privilege DB roles, per-resource authorization, no raw query interpolation, access policies tested with negative fixtures.
- No arbitrary server-side `fetch` from user-supplied URL; restrict redirects to fixed internal route mappings to avoid open redirects.
- No direct upload endpoint in initial scope. If institution later approves uploads, require MIME/content sniffing, AV scan, quotas, non-executable private object storage, randomized names, authorization, retention policy and safe download response.

### 4. State-changing requests, auth and PII
- `/api/*` and Server Actions are public endpoints unless guarded. Every mutation validates its own input and abuse boundaries; frontend validation is *only UX*.
- Public contact and join submissions: origin/referer consistency as appropriate; CSRF tokens when sessions/cookies create a CSRF threat, one-time challenge or honeypot + server-side throttling, size limits, spam filtering, safe recipient/store and generic success/failure responses (avoid enumeration). Do not blindly assume Origin checks alone defeat automated abuse.
- If auth is introduced: use institution-approved IdP/OIDC, well-tested sessions with Secure/HttpOnly/SameSite cookies, rotation, session expiry, explicit role and object checks, logout/invalidation, MFA for staff. **Do not implement custom passwords or JWT-based auth just because an AI suggests it.**
- Applicant PII requires explicit purpose, approved retention/deletion schedule, ownership, access policy, privacy notice, encrypted-in-transit/at-rest managed destination, restricted audit access. Never send student IDs or email contents to analytics or observability payloads.
- Avoid exposing a public API where no business requirement exists. Never store student ID/email in URL parameters, localStorage, public repository or page-rendered props.

### 5. Secrets, CI and dependencies
- Secrets live only in environment secret manager; `NEXT_PUBLIC_` variables are public and must contain no secret. `.env*` excluded except an innocuous `.env.example` with placeholders. Automated secret scanning and precommit checks.
- `package-lock.json` checked in; regularly patch dependencies; enable automated dependency alerts/PRs, CodeQL or equivalent SAST, dependency vulnerability audit, license allowlist, provenance checks, pinned CI action commit SHA where feasible.
- CI jobs have minimal read permissions by default; deploy jobs isolated to approved protected environment, use OIDC/short-lived credentials where available, no secrets in untrusted fork PR jobs, no unsafe `pull_request_target` execution of untrusted code.
- Logs redact inputs by default; no full request body logging on PII endpoints; audit administrative changes without logging content secrets. Errors sent to monitoring with access controls, retention and deletion configured.

## Required test/verification matrix
| Test | Minimum evidence |
| --- | --- |
| SAST + typecheck + lint | CI artifact with results; no unexplained high/critical findings |
| Dependency and secrets | SCA/lockfile audit and secret scan; alerts resolved or time-bound risk accepted |
| Unit/integration negative tests | Bad types/oversize, XSS-like strings safely escaped, bad links, malicious return URL rejected |
| API abuse controls (if present) | Requests exceeding size/rate rejected; forged origins/cookie conditions evaluated; no PII in logs |
| Headers/TLS | Automated tests against **authorized staging** verify HTTPS redirect, CSP, HSTS plan, security headers |
| Authorization (if introduced) | Unauthenticated/unauthorized identity, horizontal access and direct route access denied server-side |
| Build artifact review | No private keys, source maps with secrets, dev-only routes, sample PII, internal stack traces |
| Backup/restore and rollback | Controlled recovery drill and documented RTO/RPO where applicable |
| External security review | Owner-approved scope and remediation verification before production |

**Stop the release** for exposed secrets, high/critical exploitable findings, unauthorized PII access, missing server-side input validation on enabled forms, insecure deployment secrets, or broken TLS. Trivial passing scans are not proof of complete security.

## Approved security references
- OWASP ASVS 5.0.0 https://asvs.owasp.org/
- OWASP Top 10:2025 https://top10.owasp.org/2025/
- OWASP Cheat Sheet Series https://cheatsheetseries.owasp.org/
- Next.js authentication/authorization guidance https://nextjs.org/docs/app/guides/authentication
- GitHub Actions security guidance https://docs.github.com/en/actions/security-for-github-actions

Perform only authorized testing against owned local/preview/staging systems. **Do not test the existing university site's vulnerabilities.**
