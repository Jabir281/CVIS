# 01 — Legacy website audit and brand boundaries

**Public reference:** https://cvis.bracu.ac.bd/ (reviewed via public indexed pages and linked content on 25 October 2026). **This is a content reconnaissance, not a complete visual, security, infrastructure or accessibility audit.** Some visual/logo assets and the exact main menu could not be definitively verified through the available page text. The agent must visually inspect the official site with an authorized browser during Phase 0 and report findings, not assert nonexistent evidence.

## What the existing site represents
Name: **Computer Vision and Intelligent Systems Research Lab (CVIS), BRAC University**. A research and student community working in computer vision, AI/ML, data science, image processing, medical image analysis, 3D vision and AR/VR/MR. Its positioning emphasizes student research, prototypes, training, publications, scientific community, international collaborations, and alumni.

Public pages observed:
| Legacy URL | Observed purpose | New destination candidate |
| --- | --- | --- |
| `/` | About lab, objectives, facilities, directors, collaboration, research areas, sample publications, join CTA | `/` with `/about` for depth |
| `/people/` | Directors, research faculty/assistants/students, alumni | `/people` |
| `/publications/` (paginated) | Publications with article/detail links and categories | `/publications` and `/publications/[slug]` |
| `/events/` | Upcoming or past events; some items dated 2019, 2024, 2025 | `/events` and approved event details |
| `/posts/` | Miscellaneous research/news posts | Audit -> `/news`, `/publications`, or redirects |
| `/join-us/` | Membership form requiring name, student ID, department, institutional/personal email, selected topics, experience, motivation | `/join` (approval-gated processing) |
| `/contact/` | Room, hours, phone, feedback form and map | `/contact` |
| `/category/.../` | Topic lists | `/research/[slug]`, filtered publications, redirects as appropriate |

Do not silently delete high-traffic legacy URLs. Build a verified **old URL -> new URL -> 301/308 redirect** map, retain query semantics if needed, and test links/redirect chains. Capture full legacy URL inventory via approved methods (existing sitemap, content export, index), not intrusive crawling.

## Content that must not be assumed current
- Homepage shows roughly `10+` faculty/RAs, `200+` papers, `50+` students/enthusiasts and `150+` alumni. **Marketing counters are unverified**; do not publish them until a lab owner certifies their definition, current value and update responsibility.
- Legacy pages list two directors and many named people. Roles and student/alumni affiliations can change; every profile needs validation before display.
- The events page currently shows no upcoming events. Empty-state design is required; do not invent workshops or dates.
- Publications need authentic bibliographic metadata, author order, year, journal/venue, DOI or canonical URL. Repeated or mislabeled legacy entries may exist—deduplicate with editorial review.
- Legacy contact page includes room `12B-24L`, 12th floor, Dhaka, opening hours and phone numbers. These are **review candidates, not verified new-site contact commitments**.

## Logo and branding: important distinction
- **BRAC University** official media centre: https://www.bracu.ac.bd/media-center explains the university logo as blue `#253494`, silver `#999999`, black `#000000`. Those are the official university logo's historical colours, **not automatically a required full UI palette**.
- Institution policy: https://www.bracu.ac.bd/sites/default/files/Proctor_office/bu_disciplinary_policies/9.%20Use%20of%20the%20name%20and%20the%20logo%20of%20the%20Brac%20University.pdf describes approval restrictions on university marks. Seek registrar/communications approval before public use.
- The separate **BRAC NGO magenta identity is not interchangeable with BRAC University's**. Never borrow its brand guidelines as the university rulebook.
- A third-party Dribbble image titled “CVIS Lab Brac University Logo” exists; a design contest entry is **not evidence of an adopted official logo**. Do not use it without authorization.
- Ask CVIS for the **source SVG/AI/PNG**, acceptable lockups, clear space, colour variants, and use authorization. Until provided: use a text-only `CVIS / BRAC University` **prototype wordmark**, clearly labeled *unapproved concept* and not a fabricated “official” seal.
- Do not scrape and rehost faculty photos, research imagery or university marks without rights/permission, attribution where required, and accessible descriptions.

## What to inspect manually before art direction
1. Actual header, menu, logo, favicon and footer (desktop/mobile), colours, typography and image usage.
2. Real lab photography, footage, microscopy, reconstruction outputs, VR devices, publications and project demos that CVIS can legally license.
3. Site map, current article URL structure, sitemap/XML feeds, institutional policy and an official contact.
4. Whether membership and feedback submissions remain necessary, where they currently go, who receives them, data deletion process, whether a university SSO is mandated.
5. Ownership of DNS/subdomain, hosting, TLS certificate and deployment path. Do **not** infer details from the visible site or probe systems.

## Visual preservation rules
Preserve **identity and trust**, not legacy layout. A premium CVIS brand language can combine academic credibility, lens/depth motifs, precision typography and research media; it must not misrepresent project results or substitute fake research imagery. Make the result feel connected to CVIS and BRAC University yet notably more refined than a common marketing template.

## Reference URLs
- https://cvis.bracu.ac.bd/
- https://cvis.bracu.ac.bd/people/
- https://cvis.bracu.ac.bd/publications/
- https://cvis.bracu.ac.bd/events/
- https://cvis.bracu.ac.bd/join-us/
- https://cvis.bracu.ac.bd/contact/
- https://www.bracu.ac.bd/media-center
