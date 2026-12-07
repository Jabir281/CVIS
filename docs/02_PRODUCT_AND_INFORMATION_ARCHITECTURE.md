# 02 — Product requirements, journeys and routes

## Audiences and goals
- **Prospective researchers/students:** understand the lab, find research themes, evidence of work, people, facilities, and how to join.
- **Academic and industry collaborators:** quickly assess expertise, authentic outputs, collaboration routes and contact channels.
- **Faculty/students/alumni:** discover current work, publications, people, events and news.
- **Content maintainer:** change roles, publications and events without editing page layout code.

## Core user journeys (must be demonstrable)
1. From homepage -> research theme -> related real publication -> external DOI/venue.
2. From homepage -> people -> faculty detail or verified external profile -> contact/collaboration CTA.
3. From mobile navigation -> events -> filter upcoming/past -> correct event detail / honest no-upcoming empty state.
4. From `/join` -> understand criteria/privacy -> application route **only if backend approved**; otherwise safe contact instructions without collecting submissions.
5. From legacy publication URL -> **the same route where possible or a one-to-one permanent redirect** to the appropriate new page; no silent 404 for known high-value pages. The final domain stays `cvis.bracu.ac.bd`.

## Navigation and IA (proposed, editable via content/config)
**Top-level:** Research, Publications, People, Events, About, Join / Collaborate. Contact accessible from nav or prominent CTA. Do not overcrowd with one nav item per research subfield.

| Route | Must contain | Dynamic behavior |
| --- | --- | --- |
| `/` | Distinctive hero, mission, selected areas, real featured research, people/community proof, opportunity CTA, selected news/events | Purposeful responsive animation and lightweight interaction |
| `/about` | Lab mission, objectives, facilities, leadership, partners (approved only), location | On-page navigation, media gallery when licensed |
| `/research` | Theme overview, context/real-world problems, related outputs | Accessible category navigation |
| `/research/[slug]` | Topic detail, lab evidence, related papers/people | Cross-linked content |
| `/publications` | Authentic cards/list with author, year, venue, DOI, taxonomy | Search and topic/year sort/filter, URL-reflected state when useful |
| `/publications/[slug]` | Bibliography, abstract, tags, citations, DOI link | Copy citation if verified; share links |
| `/people` | Leadership, faculty, assistants, students, alumni where current | Accessible role filters |
| `/events` | Upcoming and past events | Localized date/time and honest empty states |
| `/events/[slug]` | Verified date, venue, organizer, description, optional signup URL | Calendar link only for verified data |
| `/join` | Eligibility, benefits, how it works, privacy notice and form only if approved | Accessible validated submission when enabled |
| `/contact` | Approved channels/location, directions, working hours (if verified), feedback if approved | Semantic contact links; error states |
| `/privacy` | Real privacy notice for any data collected | Owner-approved before collecting PII |
| `/accessibility` | Contact route for issues, supported interactions, known limitations | Transparent claims |
| `not-found`, `error` | Helpful routes and recovery | No stack traces to visitors |

**Legacy URL requirement:** `/people/`, `/events/`, `/contact/`, `/join-us/` and publication permalinks must be inventoried and tested; where the preferred new nav URL differs (e.g., `/join`), install a correct HTTP 301/308 mapping or preserve the old URL. See docs/17.

`/projects` and `/projects/[slug]` are **optional**, not evidence of existing formal project content; enable only when authoritative case studies and rights exist. `/news` optional after deduplicating legacy posts. Avoid building blank pages simply to inflate a sitemap.

## Global UI & behaviors
- Consistent global shell; skip-to-content; semantic landmarks; keyboard-operable mobile nav with correct focus management; search/filter and empty state.
- Hero CTA points to an existing meaningful page; no `#` links, fake counters, or decorative buttons with no action.
- All cards have a single obvious accessible action; links announce purpose. External links have safe `rel` where opening new tabs.
- Robust loading, none-found, missing-media and error states. Respect reduced-motion and low-end devices.
- Footer: institutional identity, research links, verified contact, privacy/accessibility, copyright year set correctly, only verified social links.

## Copywriting and authenticity
Voice: confident, research-led, curious, human, measured; **not** corporate AI buzzwords. Specific work beats slogans. Example *tone direction only*: “Teaching machines to interpret the visual world” (check institutional acceptance); avoid “revolutionizing the future of everything”. All research claims require source/approval, all statistics a named maintainer. Bangla-language support is a future decision, not silently assumed.

## Required page states
Loading / empty / 404 / network failure / offline as applicable; short/very long names; missing photos; event with changed time; data with no DOI; filter with zero results; Unicode names and punctuation; motion disabled; small screens at 320px and text zoom 200%; slow devices; JS disabled showing core static content.

## Product acceptance
- All approved content types represented and findable within 2-3 deliberate navigation steps.
- No fake people, events, numbers, affiliations, projects or endorsements.
- Content-owner review passed; content metadata verified; all major public URLs mapped.
- Every route has working title, meta description, canonical, heading and share card strategy.
