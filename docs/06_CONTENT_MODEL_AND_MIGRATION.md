# 06 — Content models, scholarly integrity and migration

## Core principle
A lab site is an evidence library, not a brochure. Content should be easy to edit, cross-linked and verifiable. Use repo-versioned **plain Markdown with strict frontmatter** and typed JSON for collections initially. Do not use executable MDX or client-supplied HTML. One index generates research, publication, people and event cross-links; no duplicated hardcoded lists on pages.

## Common fields
Every public record: `id` (stable), `slug` (stable URL), `title` or `name`, `status` (`draft|published|archived`), `summary`, `lastReviewedAt` (`YYYY-MM-DD`), `reviewedBy` (nonpublic maintainer identifier; do not leak unnecessary staff details), `sourceUrls` (approved/public), `mediaIds[]` referencing `media-manifest.json`, explicit `order` only if intentionally curated. `publishDate` optional; no fabricated chronology.

## Suggested schema: types, then implement Zod validators
```ts
// Documentation example. Implement as validated production types.
type TopicId = 'computer-vision' | 'image-processing' | 'machine-learning'
  | 'data-science' | 'medical-image-analysis' | '3d-vision' | 'xr' | 'machine-vision';

type Publication = {
  id: string; slug: string; title: string;
  authors: { displayName: string; personId?: string }[];
  year: number; venue?: string; publicationType?: 'journal'|'conference'|'preprint'|'chapter'|'other';
  doi?: string; canonicalUrl?: string; abstract?: string;
  topics: TopicId[]; featured: boolean;
  status: 'draft'|'published'|'archived'; lastReviewedAt: string; sourceUrls: string[];
};

type Person = {
  id: string; slug: string; fullName: string;
  roles: ('director'|'faculty'|'research-assistant'|'student'|'alumni')[];
  position?: string; affiliation?: string; bio?: string;
  photoId?: string; links?: { label: string; url: string }[];
  currentAsOf: string; status: 'draft'|'published'|'archived'; sourceUrls: string[];
};

type Event = {
  id: string; slug: string; title: string;
  startsAt: string; endsAt?: string; timezone: 'Asia/Dhaka'|string;
  location?: string; externalRegistrationUrl?: string;
  summary: string; status: 'draft'|'published'|'archived'|'cancelled';
  sourceUrls: string[];
};
```
Model research themes with descriptions, key questions, sourced projects/publications and an optional approved visual. Do not force missing DOI or headshot by creating fictitious placeholders. Where relevant, represent alumni affiliation as historical with `asOf` rather than a timeless claim.

## Media provenance registry
`media-manifest.json` or equivalent must track `id`, local asset path, source/creator, permission/license, attribution instructions, expiry (if any), descriptive `alt` (empty only for decorative media), caption, original dimensions, derivative/web-optimized variants and reviewer. For research figures, distinguish illustrative rendering from experimental outputs. If permission uncertain, exclude media from production.

## Migration steps
1. Use authorized export or public page inventory; preserve legacy URL, page title, original date, source URL, any citation/media references in an audit spreadsheet or Markdown table.
2. Classify each legacy item: keep as-is after review / rewrite / deduplicate / archive / redirect / remove for valid reason. Maintain a migration decisions log.
3. Extract publication metadata from reputable canonical records where available (DOI/Crossref/publisher or author) and have CVIS representative verify names/order, actual publication status and date.
4. Check current faculty/students/alumni roles with a designated CVIS reviewer. Do not use search snippets as current affiliation evidence.
5. Obtain owned assets and explicit use rights. Optimize variants without replacing authoritative originals.
6. Implement typed parsers, unique IDs/slugs and build-time validation; raise actionable errors for broken person references, bad dates, duplicate DOIs, unknown topics, unsafe URLs and missing assets.
7. Create a `redirects.json` with `{from,to,reason,verified}` and implement compatible permanent redirects; test representative routes and avoid loops.
8. Get sign-off on content preview pages; no placeholder or “lorem ipsum” text survives release.

## Editorial workflows and maintenance
- Each content PR is a small reviewed diff. Maintainer guide: add publication Markdown, fill frontmatter, run validation/build, preview route, submit PR, request faculty owner approval.
- New collections use shared schema/adapters. Expired events automatically classify as past based on stored timezone-aware timestamps; “upcoming” must not be hardcoded.
- Publications with DOI should link to verified external DOI URL; links are safe and may show external indicator. Render the authors in the correct order; support long titles and diacritics.
- Manage site metadata, policies and contact info in a single config record owned by the lab, not in five components.
- Last review/approval date captured for sensitive claims. Page UI need not expose editorial identifiers.

## Initial content status
Use verified legacy content **only as a draft**; request an authoritative dataset from lab stakeholders before public production. Clearly separate seeded example fixtures (fake, not publicly rendered) from publishable records.

## Content regression tests
- Unique `id`, `slug`, DOI; valid dates, timezones and external URLs (allowlist protocols `https:` and `mailto:`/`tel:` where semantically appropriate).
- No broken internal relation; no `javascript:`, `data:`, raw HTML, runnable MDX or external image origins not explicitly allowed.
- Every published item has required fields and no unapproved asset; every accessible route generated.
- Search results deterministic; filter combinations, diacritics, empty result and stable sort tested.
- Snapshots of metadata fields for sensitive public content, with human review for wording and source proof.
