# 17 — Replace the EXISTING `cvis.bracu.ac.bd` site safely

**Binding requirement:** This project is an actual replacement of the existing CVIS website on the **same public hostname**; it is not a second public website. Work locally and on protected staging first. Production changes require explicit permission from authorized BRACU/CVIS personnel. Codex must never autonomously change DNS, run production migrations, turn off services, access confidential backups or deploy without a reviewed launch approval.

## 1. Exactly what 'replacement' means

- **Visitor outcome:** `https://cvis.bracu.ac.bd/` shows the new site after launch; existing important deep links still work through preserved paths or precise redirects.
- **Not decided yet:** whether hosting remains on the university's current server or moves to a university-approved different provider. **Do not infer the old stack or hosting provider from page appearance.**
- **Never do:** push experimental code to the production root, delete the current CMS first, point DNS to a random preview, or route the new domain without university authorization.
- **What stays intact during development:** old site, public URL, content ownership, existing email routing and any submission workflows.

## 2. Inventory the old live system — owner + IT, not penetration testing

Codex may inspect **public pages at ordinary browsing frequency** to prepare a preliminary mapping. To finalize the inventory, ask the site's authorized administrator to export or disclose in an approved way:

| Needed information | Why it matters | Store sensitive details where? |
|---|---|---|
| Content inventory / sitemap / exported URLs | Avoid missing papers, pages and attachments | Store **public URLs only** in repo |
| Current server/CMS and deployment method | Decide actual installation and rollback commands | Keep infrastructure secrets out of repo |
| DNS zone and routing ownership | Coordinate same-domain cutover | Record contact name/role; not auth tokens |
| TLS cert, CDN/WAF/reverse proxy | Prepare HTTPS, headers, logging, cache | Record design, not private keys |
| Website database/backups and media | Ensure all content survives | Encrypted, access-controlled backup system |
| Join Us/contact workflow and submissions | Keep operational services working; protect personal data | Approved institutional data system only |
| Forms, notification email, scheduled jobs, analytics | Avoid hidden loss of functions | Document integration names, not credentials |
| Security policies/access requirements | Ensure institution accepts hosting | Approved decision record |

**Initial public starting routes (verify, not a complete inventory):**

| Old URL | Preferred new handling | Evidence to collect |
|---|---|---|
| `/` | New homepage at same path | Route + screenshots |
| `/people/` | Prefer keep `/people/` | People and alumni content reviewed |
| `/events/` | Prefer keep `/events/` | Past/upcoming content reviewed |
| `/contact/` | Prefer keep `/contact/` | Working and accurate contact methods |
| `/join-us/` | Prefer keep existing route **or** permanent redirect to `/join` | Form behavior and privacy approval |
| Existing publication permalinks | Prefer stable old slugs or one-to-one permanent redirects | Full publication export and URL map |
| Media/download file URLs | Preserve or redirect where feasible, verify copyright and integrity | Attachment list and path map |

The above is only a seed list. Create **`docs/implementation/legacy-url-map.csv`** during the project with columns `old_url,new_url,status,content_verified,redirect_test,owner_note`. Source it from the authorized sitemap/CMS export as well as public pages; do not claim completeness from a search engine listing. Include old categories, tags, pagination and document URLs if relevant. No redirect to unrelated pages. Use 404/410 only after content-owner approval, not as default for unknown valuable content.

## 3. Content migration before any technical cutover

1. Retrieve permissioned public-copy source content and approved original image assets; keep provenance, licenses and consent evidence.
2. Normalize publications (titles, authors, year, venue, identifiers, DOI/links) with source checks. No fabricated bibliographic fields.
3. Resolve conflicts: lab director names, current member status, facilities, numerical counters, contacts, new vs old campus location and office hours need owner review. Source pages may be stale.
4. Build pages and route adapters from one structured content source; human maintainer can edit without touching React layout code.
5. Validate redirects and internal links against new routes. Generate an XML sitemap, canonical URLs, metadata and accessible image descriptions.
6. Mark content as **VERIFIED / NEEDS_APPROVAL / WITHHELD**. Unverified material must not silently appear in production.

## 4. Two approved technical cutover patterns (choose only after discovering infrastructure)

### Pattern A: old and new served by university infrastructure

Use university-approved service or reverse-proxy replacement in coordination with IT. Deploy new app to a **separate** staging/production-ready target. Verify production-mode runtime, health, headers, logs, backup strategy and resource capacity. At approved release, IT redirects/routes the existing hostname to the tested new target or makes an atomic app release as supported by their platform. Keep old deployment restorable.

### Pattern B: new site on a different university-approved hosting service

Set up tested new origin and CDN/TLS, staging with authentication, correct host routing and secrets. University IT controls DNS/proxy changes, assesses email-related records and downstream university dependencies, and chooses cutover method. Plan DNS TTL before the window when appropriate; DNS convergence varies. **Never modify unrelated MX, SPF, DKIM, DMARC, CAA or other records.** DNS edits and edge rules must be reviewed by the owner. Prefer routing switch over ad hoc hand editing of production files.

**If forms require server-side execution:** static-only hosting is insufficient unless a separately approved backend processes submissions. No browser-to-database connections; no claim of success without verified persisted/delivered submission and error handling.

## 5. Pre-launch required evidence and named approvals

Create `docs/implementation/release-evidence.md` and check all items with real results:

- [ ] Named CVIS content approver approved content, logos, photos, contacts and research claims.
- [ ] Named IT/hosting approver approved production method, domain, infrastructure and security controls.
- [ ] Hosting and privacy/data controller approved live Join Us/contact if enabled; otherwise those pages truthfully show an offline contact route with **no collection**.
- [ ] Verified backup exists and **restore has been tested** by authorized personnel.
- [ ] Staging is access-restricted and tested with production-like configuration.
- [ ] All application CI checks and production-mode build pass; known security vulnerabilities triaged.
- [ ] CSP, headers, TLS, WAF/rate limits (where applicable), logging and error reporting verified **on staged HTTP responses**.
- [ ] Domain-specific canonical URLs, robots/sitemap, redirects, media and 404 behavior verified.
- [ ] Real browser testing: desktop, phone, narrow width, keyboard, screen reader, reduced-motion, WebGL disabled, slow connection.
- [ ] Safe load/capacity tests performed **only on an authorized test environment**, if required by IT.
- [ ] Rollback owner, previous version, configuration snapshot, and rollback triggers approved.
- [ ] Launch window and communications to affected stakeholders agreed.

No passing automated test substitutes for university approvals or manual design review.

## 6. Exact change-day checklist (execute only by authorized deployment owner)

**Before switching:**
1. Freeze old-site content updates/submissions as needed **only under owner direction**; establish a plan for in-flight submissions and any delta migration. Do not lose records.
2. Confirm backup timestamp, restore path, old/new artifact identities and launch roles; confirm new site is green in staging.
3. Confirm certificate/hostname setup and old URL mapping. Announce the window to stakeholders if required.

**Switch:**
4. Approver authorizes change. IT uses the previously reviewed host-specific release or route change. Codex may generate commands to review but must not execute production action unprompted.
5. From a normal browser outside internal staging, verify the actual domain loads the new homepage and several deeper routes; test on a phone.
6. Validate HTTPS/certificate, security headers, actual external media, forms (if live), canonical tags, robots and sitemap.
7. Check representative old URLs: 200 if preserved, otherwise a single-hop 301/308 to the corresponding page. Ensure no redirect loops and no redirect-everything-to-home fallback.
8. Confirm logs, error alerts, and uptime monitor work. Record exact new release version and timestamp.

**After switching:**
9. Review logs and broken-link/404 trends frequently for first 24–72h, then daily for at least a week; investigate submissions/notifications and SEO indexing.
10. Submit/update sitemap in authorized Search Console property; keep redirects long-term, generally at least 12 months, preferably longer for useful URLs.
11. Schedule content, vulnerability and dependency upkeep; hand over maintainers' access and instructions.

## 7. Rollback (write specific provider commands ONLY after infrastructure is known)

Rollback triggers include: inaccessible homepage, high persistent 5xx/errors, broken critical pathways, security exposure, serious privacy issue or data-loss risk, failed forms and broken canonical/redirect behavior at scale. A named IT owner decides and performs rollback to a **previous verified deployment** using platform controls; verify database/content compatibility before rollback, restore routing and retest. Reconcile any form submissions during the interval; don't blindly overwrite data. Record incident, timestamp, root cause, recovery verification and follow-up.

Codex must output **provider-specific commands for review only** after the chosen environment, not imaginary one-size-fits-all terminal instructions. If hosting is unknown, label deployment and cutover `BLOCKED` but continue local/staging-safe development.

## 8. Launch deliverables required from Codex

- `legacy-url-map.csv` and redirect tests with results.
- Content inventory/verification report and authorized media provenance manifest.
- Staging deployment guide, exact environment variable **names only**, operations checklist and backed-up previous deployment procedure.
- Accessible test results, performance budget, CSP/headers screenshots or response checks, OWASP/CI reports, privacy/form review.
- Release evidence, sign-off record, cutover and rollback runbooks personalized to the approved host.

**References:** Google Search Central site-move documentation: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes ; Next.js production checklist: https://nextjs.org/docs/app/guides/production-checklist ; OWASP ASVS: https://asvs.owasp.org/ . Recheck their latest guidance during implementation.
