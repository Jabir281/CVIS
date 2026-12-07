# 05 — Technical architecture, source layout and coding conventions

## Architecture decision: one maintainable application
Default: **Next.js App Router + React + strict TypeScript + npm**, standard modern CSS with CSS variables/design tokens and a minimal, selected utility approach where justified. Prefer CSS modules for complex editorial components; if Tailwind is chosen, document conventions and avoid inline class explosions. Use the stable actively maintained versions **available at initialization** (verify official docs/advisories; do not pin guessed 2026 versions here). Pin lockfile and Node LTS via `.node-version`/`engines`.

Static/cached public routes, React Server Components by default, minimum `'use client'` boundaries only for interactivity. Use Next.js route handlers for approved server-side integrations only. Choose hosting capable of this rendering mode; **do not enable `output: 'export'` if server APIs are needed**. Avoid microservices, Kubernetes, GraphQL, Redux, monorepo or dedicated DB before they solve a real requirement.

## Conceptual data flow
```text
Versioned content (Markdown, JSON/YAML) -> validated content loader (Zod)
            |                                   |
            v                                   v
      index/search data                 server-rendered route
                                                |
                                   accessible HTML + CSS
                                                |
                                    isolated client islands
                                                |
                                     optional 3D on home

approved /api/contact or /api/join -> validate -> abuse controls ->
                                       secure approved recipient/store
```

Content adapters are interfaces. When a managed CMS is approved later, replace the adapter while keeping route UI unchanged. **Never compile arbitrary uploaded MDX/JSX** or fetch untrusted HTML for direct injection.

## Suggested directory shape (adapt to actual Next conventions)
```text
AGENTS.md
app/
  (site)/page.tsx
  (site)/about/page.tsx
  (site)/research/page.tsx
  (site)/research/[slug]/page.tsx
  (site)/publications/page.tsx
  (site)/publications/[slug]/page.tsx
  (site)/people/page.tsx
  (site)/events/page.tsx
  (site)/events/[slug]/page.tsx
  (site)/join/page.tsx
  (site)/contact/page.tsx
  privacy/page.tsx
  accessibility/page.tsx
  api/              # create only when approved, secure and tested
  layout.tsx
  not-found.tsx
components/
  ui/               # accessible primitives
  site/             # nav, footer, wrappers
features/
  publications/     # filtering, citations, repository logic
  people/
  events/
  hero-scene/       # isolated optional WebGL island
content/
  publications/     # vetted Markdown with frontmatter
  events/
  people/           # typed structured records
  research/
  site.json
  media-manifest.json
lib/
  content/          # parser, validation, search index, adapter
  security/         # server-only validators and guards
  seo/
  utils/
styles/
  tokens.css
  global.css
tests/
  unit/
  integration/
  e2e/
  fixtures/         # synthetic only
.github/workflows/
docs/
```
No rule requires exact folders beyond sensible boundaries. Never use app pages to assemble massive objects of data or a single 2000-line component; keep presentation, loading, validation and business logic separate.

## Dependency and boundary contracts
- `app/` composes views and metadata only; no persistence implementation, permissions logic or large algorithms in pages.
- `components/ui/` uses no feature-specific data or server secrets.
- `features/` owns feature UI and client state; imports only stable content interfaces.
- `lib/content/` is only place that parses/validates/indexes local content; all routes reuse it.
- `lib/security/` is server-only; guard imports to prevent client bundling.
- `/api` (if any) validates on server and talks to a provider through a boundary; never the browser directly to a private provider key.
- Dependency direction is one-way: pages -> features/ui -> stable adapters/types. Avoid circular dependencies.

## Core contracts / correctness
- Content IDs are stable; slugs unique and validated; typed optional values, not magic defaults.
- Use `zod` or equivalent for external and local content validation; fatal build errors for malformed content. Explicitly distinguish optional, draft and published.
- Search/filter can be client-side for small static datasets using a prebuilt safe index; for large sets use server search with bounded pagination, no unbounded fetch.
- Use `next/image` (or host-equivalent) with vetted allowed domains, dimensions and responsive sizes; avoid externally supplied arbitrary URLs.
- Markdown renderer uses an allowlist of safe elements/links; no unsanitized HTML or executable MDX from untrusted content.
- Use Error Boundaries and not-found handling; identify and report broken content during build, not silently swallow.
- All timestamps use ISO-8601 in storage; display with a deliberate timezone (Asia/Dhaka for local events) and visible timezone labels.

## Code standards and review size
- `strict: true`, TypeScript types on public boundaries and input/output; explicit error handling and `unknown` rather than `any`.
- Components should have one reason to change. Avoid clever abstractions before there are at least two concrete use cases; shared design tokens, not copy-pasted random values.
- Files typically ~100–300 lines per component/module unless justified; split on responsibility, not arbitrary line cap. Keep data separate.
- ESLint + formatter; consistent imports/naming, lint import boundaries if available; no magic network origins.
- Tests colocated with features or under tests, documented commands; ADR for material changes, not just comments.
- Always validate production build and representative page rendering, not just dev server.

## Architecture evolution
If the institution needs a CMS, evaluate **managed** editing with MFA, scoped tokens, workflow and webhooks; new `ContentRepository` adapter must be versioned and cached, with preview/draft separate from public output. Keep deployment/environment topology documented. If forms or member portals grow into workflows, reassess data model, auth and privacy architecture before implementing them.
