# Preliminary migration inventory

Date: 2026-10-25. Status: **PRELIMINARY / NEEDS_APPROVAL**. This is not an exhaustive URL map or approved production content.

Phase 1 update: browser inventory was rechecked and remains empty. See [legacy-visual-audit.md](legacy-visual-audit.md) for exact desktop/mobile capture requirements. The owner explicitly requires important functionality/deep links and any needed joining/application workflow to survive replacement. An informational prototype is not approval to discontinue intake at launch.

## Method and evidence limits

Read the supplied docs/01, docs/06, docs/16 and docs/17, then retrieved the seven named public pages below using ordinary read-only web access. Followed one publication, one category and one pagination link. No crawl, form submission, login, infrastructure inspection, vulnerability test or mutation occurred. No personal records were collected.

The web tool served text with crawl labels ranging from today to two months ago. These confirm retrieved content, not necessarily the current browser appearance or freshness. Browser creation failed (Edge unavailable), and browser inventory was empty. **Desktop/mobile header, logo, favicon, full menu, colors, typography, image presentation and footer appearance are UNVERIFIED / BLOCKED pending browser access or human review.** A tool error opening pagination is not a finding against the website.

## Public page inventory

| Source | Retrieved observations | Candidate migration | Verification needed |
| --- | --- | --- | --- |
| [Home](https://cvis.bracu.ac.bd/) | Mission, objectives, facilities, leadership, collaborations, topics, featured work, join CTA and numerical counters | Keep `/`; move longer institutional narrative into `/about`; relate research to outputs | Current claims, counts, facilities, leadership and partner permissions; no automatic reuse |
| [People](https://cvis.bracu.ac.bd/people/) | Directors, faculty, research assistants, current students and alumni; profile links and portraits | Preserve listing; shared Person records with multiple/historical roles where approved | Current roles/affiliations, duplicated identities, external links, portrait consent and dates |
| [Publications](https://cvis.bracu.ac.bd/publications/) | Topic-tagged article links, excerpts, pagination and load-more text | Preserve listing and valuable permalinks; validated Publication records | Full export, bibliographic metadata, author order, DOI, deduplication, all pages and pagination behavior |
| [Events](https://cvis.bracu.ac.bd/events/) | No-current-events message and past-event entries, including dated 2019, 2024 and 2025 material | Preserve listing and event deep links; timezone-aware classification | Dates/years for ambiguous entries, venue history, organizers, cancellations and detail URLs |
| [Posts](https://cvis.bracu.ac.bd/posts/) | Research-related entries overlap publication subjects; one repeated display title appears twice; categories and pagination | Review item-by-item as publication, news, duplicate or archive | Repeated title is only a duplicate candidate; compare records before merging, preserve distinct URLs |
| [Join Us](https://cvis.bracu.ac.bd/join-us/) | Form labels include name, student ID, department, institutional/personal email, topic preferences, experience and motivation; JavaScript notice | Preserve path or single permanent redirect to informational `/join` | Whether intake must continue; controller, necessity of fields, destination, retention, privacy and transition plan |
| [Contact](https://cvis.bracu.ac.bd/contact/) | Room/floor, hours, phone entries, map link and feedback form; body/footer contact lists differ in extent | Preserve `/contact/`; use approved public instructions only | Confirm current channels/hours/location and differences; feedback destination and owner; do not guess obscured email addresses |

Observed form fields do not demonstrate successful delivery, security or owner approval. No form behavior was tested. Existing forms stay untouched; disabling intake in the replacement requires an explicit owner-approved continuity plan before cutover if the old workflow remains operationally required.

## Sample deep links and route classes

| Old path / class | Evidence | Proposed handling | Status |
| --- | --- | --- | --- |
| `/3d-brain-image-segmentation-using-3d-tiled-convolution-neural-networks/` | [Public detail URL](https://cvis.bracu.ac.bd/3d-brain-image-segmentation-using-3d-tiled-convolution-neural-networks/) retrieved from publication listing | Prefer same URL or one-to-one mapping to a reviewed publication detail | URL observed; content metadata not verified; redirect NOT TESTED |
| `/category/3d-vision/` | [Public category](https://cvis.bracu.ac.bd/category/3d-vision/) retrieved via listing | Preserve context through approved research topic or equivalent filtered output | Destination equivalence needs editorial review |
| Publication pagination | Listing exposes numbered pages and Next; opening page-two link returned tool internal error | Obtain exact URLs/query semantics from export; preserve navigation intent | UNVERIFIED; no guessed page-two path or live-site fault claim |
| Other publication/event permalinks | Visible detail links exist; not exhaustively followed | Preserve or map each specific item | BLOCKED on complete authorized public export |
| Other categories, tags, post archives | Categories/posts observed; complete taxonomy unknown | Per-item editorial decisions | No assumed wildcard redirect |
| Media, papers and download paths | Image links observed; attachment inventory absent | Preserve or map licensed files and verify integrity | BLOCKED on authorized media/file inventory |
| Unknown retired URLs | No authoritative removal list | Owner determines archive/removal; never homepage catch-all | BLOCKED on owner decision |

No new destination in this table is implemented or tested. Do not infer traffic rankings from the visible pages.

Phase 1 ordinary read-only retrieval of the sampled publication detail also exposed a public comment form with name/email/website/comment labels and a privacy acknowledgment. Its operation, business necessity and processing are UNVERIFIED; no input or submission occurred. Add comments to the owner workflow inventory before deciding preservation, migration or removal. This does not authorize a comment backend in the replacement.

## Content normalization and permissions work

| Type | Capture from approved source | Publication gate |
| --- | --- | --- |
| Site/about/contact | Mission, public contact channels, location, hours, editorial owner and review date | Owner confirms current values; historical facts identified |
| Research theme | Stable ID/slug, summary, real questions, related papers/people | Evidence supports each relationship; approved image if used |
| Publication | Title, ordered authors, year, venue, type, DOI/canonical URL, permitted abstract, topics, original URL/date if available | Canonical publisher/DOI/author evidence and CVIS review; no invented missing fields |
| Person | Name, roles, current-as-of, reviewed affiliations, approved links/photo | Consent/rights and accurate current/historical roles |
| Event | Verified timestamps, timezone, location, organizer, status and permitted description | No invented dates; ambiguous events withheld pending review |
| Media | Creator/source, license/consent, attribution, alt/caption, dimensions, variants and reviewer | Exclude if rights uncertain; no scraping/rehosting by default |

Every item needs stable identity, source links, verification status and review trail. Use **VERIFIED / NEEDS_APPROVAL / WITHHELD** for migration evidence, separately from editorial draft/published/archived state. All current observations are NEEDS_APPROVAL. Synthetic test fixtures belong only in tests.

## Missing owner-supplied inputs

- Authorized sitemap/CMS public-content export covering all pages, publication records, event details, categories, tags, pagination, redirects, aliases and attachments. No credentials, submission records or private database dumps.
- Original publication metadata, dates, bibliography and duplicate-resolution decisions.
- Current people/alumni and leadership review, verified counters or instruction to omit them, approved public contacts and facilities.
- Original media and institutional mark permission; research-figure licenses, portrait consent and font guidance.
- IT-owned inventory of hosting and workflow dependencies, especially forms/mail/jobs, provided as nonsecret architecture information.
- Named reviewer for each collection and explicit archive/remove decisions. Production backup/restore stays in the institution's private system.

## Next migration steps (planned, not executed)

1. Reconcile exported public URLs against this seed inventory; label gaps and assign owners.
2. Classify records: keep/rewrite/deduplicate/archive/redirect/remove with reason and approval.
3. Build the docs/17 CSV columns `old_url,new_url,status,content_verified,redirect_test,owner_note` with exact URLs, never route-pattern guesses presented as complete rows.
4. Validate shared content and relationships; review source/rights evidence before publishing.
5. Implement and test approved mappings locally and on authorized staging, including slash/query behavior, equivalent destinations, no loops/chains and direct deep-link access.
6. Obtain content/IT sign-off and an in-flight-submission/content-delta plan before the separately authorized same-domain switch.
