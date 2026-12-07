# Research Leadership and faculty profiles

This is the People page-family increment. The homepage links to [Ashraful Alam](/people/md-ashraful-alam) and [Golam Rabiul Alam](/people/md-golam-rabiul-alam) from the existing People anchor. Both profiles use the same server-rendered template and preview status as the rest of the site.

The two concrete routes use the shared profile template and the site's standard HTTP 404 for unknown faculty paths. The generic loading screen now applies within Join and Research. This lets the homepage and profiles deliver readable HTML before any JavaScript runs. The shared mobile header allows its text to wrap alongside the existing logo and menu.

## Source review on 2026-12-07

| Faculty | Institutional sources | Google Scholar | Latest year | Verified entries |
| --- | --- | --- | --- | ---: |
| Dr. Md. Ashraful Alam | [University](https://www.bracu.ac.bd/about/people/md-ashraful-alam-phd), [CSE department](https://cse.bracu.ac.bd/faculty_profile/164/dr_md_ashraful_alam) | [By publication date](https://scholar.google.com/citations?hl=en&user=-o17Jo0AAAAJ&sortby=pubdate) | 2026 | 10 |
| Dr. Md. Golam Rabiul Alam | [University](https://www.bracu.ac.bd/about/people/md-golam-rabiul-alam-phd), [CSE department](https://cse.bracu.ac.bd/faculty_profile/113/dr_md_golam_rabiul_alam) | [By publication date](https://scholar.google.com/citations?hl=en&user=t4GrJR4AAAAJ&sortby=pubdate) | 2026 | 10 |

The [CVIS People page](https://cvis.bracu.ac.bd/people/) identifies both faculty members as directors. The institutional profiles supply the formal spellings and designations, public university email and office information. The departmental pages confirm the room numbers and list additional research areas. Dr. Ashraful Alam’s postgraduate deep learning course is documented on the departmental page. His [university profile](https://www.bracu.ac.bd/about/people/md-ashraful-alam-phd) has no verified patent list for him.

- The university and department publish different career publication totals for both researchers. The figures are omitted. Dr. Golam Rabiul Alam is listed as Professor in both current headings and on CVIS. An older professional activity entry still says Assistant Professor. The university biography and experience list also disagree on the postdoctoral end month, so the profile uses 2017–2018.
- The CVIS directory uses “Dr. Golam Rabiul Alam.” Both university profiles for him include “Md.” The site uses the university spelling.
- Scholar’s publication-date view is the scope of both lists. Every displayed entry was opened and checked as a distinct dated Scholar detail record. Same-year records follow source order or the more precise documented publication or proceedings dates.
- For Ashraful Alam, the [pharmaceutical sciences paper](https://pubs.thesciencein.org/journal/index.php/ira/article/view/a1414), [onion production paper](https://doi.org/10.9734/APRJ/2024/V12I2247), [nutrition trial](https://pubmed.ncbi.nlm.nih.gov/38331348/) and [EV paper](https://doi.org/10.1109/ICPC2T60072.2024.10474694) have same-name or conflicting author evidence. The 2024 Graphics Interface listing titled “Exploring the Impact of Display Layouts…” has no separate publisher record and appears to be a duplicate. The [ACM proceedings record](https://doi.org/10.1145/3670947.3670984) supplies the complete title. The [IEEE VR Workshops paper](https://doi.org/10.1109/VRW62533.2024.00207) has its own DOI and is distinct. The separate [flood-mapping preprint](https://arxiv.org/abs/2612.00052) appeared in Golam Rabiul Alam’s Scholar profile, where it was included. It did not appear in Ashraful Alam’s current year-sorted profile.
- For Golam Rabiul Alam, the [employment/disability review](https://scholar.google.com/citations?view_op=view_citation&user=t4GrJR4AAAAJ&citation_for_view=t4GrJR4AAAAJ:EPG8bYD4jVwC) carries a 2026-12-23 publication date, after this check. The [workplace harassment paper](https://scholar.google.com/citations?view_op=view_citation&user=t4GrJR4AAAAJ&citation_for_view=t4GrJR4AAAAJ:wKETBy42zhYC) did not name him in the Scholar article-details byline and is outside the included set.
- Publisher records used to resolve title, author-order and date defects included [Emerging Science Journal](https://doi.org/10.28991/ESJ-2026-010-03-03), [Scientific Reports](https://doi.org/10.1038/s41598-024-79840-y), [IEEE i-COSTE](https://doi.org/10.1109/i-COSTE63786.2024.11024978) and [IEEE WIECON-ECE](https://doi.org/10.1109/WIECON-ECE64149.2024.10914940).

## Update workflow

Edit `content/faculty.json`. Preserve the slugs and open the Scholar profile sorted by publication date. Check title, complete author byline, venue, year and publication status against its detail and publisher records. Paste the individual Scholar detail URL and maintain newest-to-oldest order within each year when more precise dates are known. Record the verification date and only set `latestTen` for a complete set of ten verified items. Run `npm run validate:content` and the faculty Playwright tests before handoff.

## Portrait provenance and approval

The homepage previously rendered generic SVG placeholders and never read the faculty URLs already set in `content/site.json`. The supplied [ASA portrait](https://res.cloudinary.com/ttja25gl/image/upload/v1796551367/asa.png) and [GRA portrait](https://res.cloudinary.com/ttja25gl/image/upload/v1796551369/gra.png) are user-supplied, AI-enhanced preview assets. The original photographer, permissions, attribution and expiry have not been confirmed. Use rights, likeness and institutional approval are **BLOCKED for official publication**. Both 480 × 640 variants returned HTTP 200 in Playwright. Cloudinary serves 240- or 480-pixel images directly, with automatic format and quality. The CSP allows remote images from the existing Cloudinary account’s image-upload path and the portraits send no referrer.

## Local verification

Node 24.22.1 and npm 10.9.3 were used for the production build. Browser checks targeted the loopback preview.

| Check | Result |
| --- | --- |
| `npm run typecheck`, `npm run lint`, `npm run validate:content`, `npm run build` | Passed |
| `npm test` | 13 passed, including invalid Scholar links, duplicate entries, incomplete latest-ten claims and the scoped image policy |
| Prettier on new code and data files, `git diff --check` | Passed |
| `npm run format:check` | Existing formatting warnings in 37 files |
| `npm run test:e2e -- --config=.cache/playwright-faculty-local.config.ts --workers=1` using cached Chromium and the built app | All 3 faculty tests passed. The full run passed 7 of 9. The 2 existing failures concern whole-homepage axe findings in the global banner, wordmark and scene controls, and a missing Research slug that serves HTTP 200. The existing homepage no-JavaScript regression test now passes. |
| Playwright MCP | Both pages served HTTP 200 and an unknown People path served HTTP 404. Both portraits and the logo loaded at 1440, 768, 390 and 320 pixels with no horizontal overflow. The leadership section and biographies remained visible with JavaScript disabled. An emulated touch tap opened the GRA profile. All 20 individual Scholar detail pages returned HTTP 200 and showed a publication title. |

Desktop and mobile captures are in `.cache/faculty-screenshots/`. For human review, open `/#people` at phone and desktop sizes, follow each portrait, and confirm each profile’s likeness and affiliation. Firefox, Safari, physical devices, and screen-reader review remain pending.

## Affected files

- New routes and UI in `app/people/` and `features/people/`, wired into `features/home/Community.tsx`. Shared mobile overflow and obsolete placeholder styles were addressed in `styles/global.css`.
- Faculty data in `content/faculty.json`, backed by `lib/content/schema.ts`, `lib/content/index.ts`, `scripts/validate-content.mjs` and the existing media in `content/site.json`.
- Shared loading screen moved from `app/loading.tsx` to `components/layout/PageLoading.tsx` with entry points in `app/join/loading.tsx` and `app/research/loading.tsx`. Remote image delivery is scoped in `lib/security/policy.ts`.
- Coverage in `tests/content.test.mjs`, `tests/security.test.mjs` and `tests/e2e/faculty.spec.ts`.
