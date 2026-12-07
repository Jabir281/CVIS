# Task: Implement CVIS Research Leadership and Faculty Profile Pages

## Project context

- Project directory: D:\bracu-cvis-website
- Repository: Jabir281/CVIS
- Deployment: https://cvis-roan.vercel.app/
- Framework: Next.js App Router, TypeScript
- Package manager: npm
- Media provider: Cloudinary
- Current deployment is working.
- Existing website design must be preserved.

## Required skills and tools

- Read and follow AGENTS.md.
- Use the installed UI/UX Pro Max skill.
- Use the installed frontend-design skill.
- Use Playwright MCP for inspecting authoritative source websites and testing the implementation.
- Follow the existing design system instead of introducing an unrelated design.

## Phase 1 — Inspect existing implementation

Inspect only relevant homepage sections, people pages, faculty records, media configuration, shared components, routing conventions and design tokens.

Determine why the uploaded faculty photographs are not currently visible.

Reuse existing components and content structures wherever possible. Do not create duplicate faculty records or unnecessary parallel architecture.

## Phase 2 — Collect authentic faculty information

### Faculty 1 — ASA

Name: Dr. Md. Ashraful Alam

Official university profile:
https://www.bracu.ac.bd/about/people/md-ashraful-alam-phd

Supplementary official departmental profile:
https://cse.bracu.ac.bd/faculty_profile/164/dr_md_ashraful_alam

Google Scholar:
https://scholar.google.com/citations?hl=en&user=-o17Jo0AAAAJ

Cloudinary portrait:
https://res.cloudinary.com/ttja25gl/image/upload/v1796551367/asa.png

### Faculty 2 — GRA

Name: Dr. Md. Golam Rabiul Alam

Official university profile:
https://www.bracu.ac.bd/about/people/md-golam-rabiul-alam-phd

Supplementary official departmental profile:
https://cse.bracu.ac.bd/faculty_profile/113/dr_md_golam_rabiul_alam

Google Scholar:
https://scholar.google.com/citations?user=t4GrJR4AAAAJ&hl=en

Cloudinary portrait:
https://res.cloudinary.com/ttja25gl/image/upload/v1796551369/gra.png

### CVIS leadership reference

https://cvis.bracu.ac.bd/people/

Both faculty members are listed as directors on the original CVIS website.

### Information extraction requirements

Collect and verify:

- Full name and academic designation.
- Laboratory leadership role.
- Department and university affiliation.
- Short homepage introduction.
- Comprehensive, accurately paraphrased biography.
- Higher education and academic qualifications.
- Professional and academic experience.
- Research interests.
- Awards, honors and achievements.
- Patents, where applicable.
- Professional memberships and editorial activities.
- Courses taught.
- Public institutional contact information.
- Official academic and researcher profile links.

Preserve factual accuracy and academic terminology. Do not reproduce lengthy biographies verbatim. Do not invent missing information.

Record source URLs and verification dates in the appropriate content records or documentation.

If official sources disagree, document the discrepancy instead of silently guessing.

## Phase 3 — Homepage Research Leadership section

Implement a polished Research Leadership section.

### Desktop layout

- Two equally prominent faculty profile blocks displayed side by side.
- Each block contains a portrait on the left and a short introduction on the right.
- ASA appears first, followed by GRA.
- Consistent image dimensions, spacing and typography.
- Each block includes name, academic designation, lab director role and a concise research-focused introduction.
- Include a subtle View Profile link.

### Navigation

The faculty photograph, faculty name and View Profile link must navigate to the respective internal faculty profile page.

Use the existing Next.js navigation conventions.

### Responsive behavior

- Display two columns when sufficient horizontal space is available.
- Stack faculty profiles vertically on smaller screens.
- Adapt the portrait-and-text arrangement for narrow mobile screens.
- Prevent text overflow, stretched images and layout shifts.

### Visual design

- Maintain the existing blue, white and yellow CVIS palette.
- Follow the approved academic visual identity.
- Use restrained hover transitions.
- Maintain visible keyboard focus.
- Avoid excessive shadows, gradients, decorative badges, glassmorphism and generic AI-generated design patterns.
- No emojis.
- Respect reduced-motion preferences.

## Phase 4 — Dedicated faculty profile pages

Use the existing people route architecture. If no suitable routes exist, implement:

- /people/md-ashraful-alam
- /people/md-golam-rabiul-alam

Create one reusable faculty profile template rather than duplicating page implementations.

Each page should contain:

1. Breadcrumb navigation.
2. Faculty portrait.
3. Full name, academic designation and CVIS leadership role.
4. Department and affiliation.
5. Verified institutional contact and academic profile links.
6. Comprehensive biography.
7. Education and qualifications.
8. Academic and professional experience.
9. Research interests.
10. Awards and professional achievements.
11. Patents, professional activities and other relevant verified information.
12. Research publications at the bottom.

Only display sections with verified content.

Use a clean academic editorial layout with readable typography and proper visual hierarchy.

Add appropriate page-specific SEO titles, descriptions and metadata.

Unknown faculty slugs must use the project's correct not-found behavior.

## Phase 5 — Google Scholar research publications

Visit both provided Google Scholar profiles using Playwright MCP where available and permitted.

For each faculty member:

1. Select the publication sorting option based on year rather than citation count.
2. Identify the 10 most recent available, distinct, dated publications.
3. Verify publication ownership.
4. Collect the exact publication title, authors, journal or conference, publication year and individual Google Scholar article-details URL.
5. Preserve source order for publications from the same year unless more precise dates are available.
6. Store the verified information in the existing static content architecture.

### Publication display

- Display 10 publications per faculty member.
- Group publications under their respective year headings.
- Sort years from newest to oldest.
- Display publication title prominently.
- Display authors and publication venue as secondary metadata.
- Make each title clickable and link it to its corresponding Google Scholar publication entry.
- Use a subtle external-link indicator.
- Provide accessible external-link behavior.

After the 10 publications, display a button labeled exactly:

Research More

The button must open the respective faculty member's complete Google Scholar profile.

Do not redirect both faculty members to the same Scholar account.

### Data integrity

- Do not fabricate publication titles, authors, years, venues, citation counts or URLs.
- Do not use the default citation-ranked list as the latest-publication list.
- Do not bypass CAPTCHA, anti-bot restrictions or authentication.
- If Scholar is inaccessible, implement the profile and publication component with only verified data, retain the Research More link and report exactly which records require manual collection.
- Do not present an incomplete list as the verified latest 10.

### Architecture

- Static-first content.
- No runtime scraping.
- No Google Scholar API subscription.
- No database.
- No paid third-party integration.
- No unnecessary dependencies.
- Record the date the publication list was verified.
- Make future manual publication updates straightforward.

## Phase 6 — Cloudinary integration

Use the provided ASA and GRA Cloudinary URLs through the existing centralized media configuration.

- Do not download or store local image copies.
- Use appropriate Cloudinary image dimensions and automatic optimization.
- Preserve portrait aspect ratios.
- Avoid unnecessary double optimization.
- Provide accessible alternative text.
- Verify both portraits actually load.
- Do not regenerate or alter faculty faces.
- Flag the existing AI-enhanced portraits for likeness and institutional approval before official publication.

## Strict constraints

- Preserve the existing website design and functionality.
- Do not modify unrelated homepage sections.
- Do not modify the existing Three.js scenes.
- Preserve the working CVIS logo.
- Preserve existing navigation and research routes.
- Do not migrate unrelated faculty members in this task.
- Do not modify the original university website.
- Do not introduce paid services.
- Do not change the repaired dependency versions unnecessarily.
- Do not overwrite unrelated user changes.
- Do not commit, push, merge or deploy.
- Use resource-efficient operations suitable for an 8 GB RAM Windows laptop.
- Use the previously verified compatible Node.js runtime.

## Phase 7 — Verification

Run targeted checks sequentially.

Verify:

- Both faculty portraits are visible.
- Both leadership introductions are accurate.
- Portraits and names navigate to the correct internal pages.
- Both individual pages load successfully.
- Each complete verified publication list contains exactly 10 entries.
- Publications are grouped and ordered correctly by year.
- Individual publication links resolve to the corresponding Scholar entries.
- Research More buttons link to the correct Scholar profiles.
- Desktop, tablet and mobile layouts.
- Keyboard navigation and accessibility.
- Essential profile content remains accessible without JavaScript.
- No regression to existing website functionality.

Run typecheck, lint, content validation, relevant tests and production build.

Distinguish new failures from existing unrelated failures.

Capture desktop and mobile screenshots of the implemented section and profile pages using Playwright when available.

## Completion report

Provide:

1. Implemented features.
2. Files created and modified.
3. Faculty profile routes.
4. Verified information sources.
5. Latest publication year and verified publication count for each faculty member.
6. Missing or inaccessible source information.
7. Screenshots.
8. Actual test and build results.
9. Remaining issues or release blockers.

Stop after implementation and verification. Do not commit, push or deploy.