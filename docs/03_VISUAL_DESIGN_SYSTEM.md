# 03 — High-end visual art direction and design system

## Design thesis
**“A research instrument you can explore.”** An editorial, technical and lively identity inspired by optics, imaging sensors, reconstruction and depth. Make science legible and welcoming. The experience should have *recognizable composition and visual rhythm*, not a standard AI SaaS page with centered hero, gradient blobs, glass cards, giant numbers, endless uniform rectangles and random neon.

## Phase 1 — never skip
Before implementation produce **three genuinely different visual concepts** as annotated frames in Figma/Penpot or equivalent:
- **A / Optical editorial:** bright mineral-white canvas, dense inky headings, precision grid, large authentic research imagery, sharp blue identifiers, magazine-like asymmetry.
- **B / Midnight observatory:** dark slate, restrained spectral cobalt/cyan highlights, luminous depth-field hero, atmospheric but very legible content surfaces.
- **C / Museum of experiments:** warm near-white with structured graphite typography, intentional oversized research media and simple interactive artifacts; cobalt accent only where meaningful.

For *each*: desktop 1440px homepage, mobile 390px homepage, publication detail frame, component sample, motion storyboards, sources of licensed content/assets, approximate performance impact and accessibility considerations. If Codex has no Figma/Penpot connector, it must **not claim to have created a Figma design**: deliver annotated design boards or isolated local HTML/CSS prototype mockups for human review instead, or accept mockups supplied by a designer. Recommend one with explicit rationale. **A human picks the winner.** Do not generate and hardcode a generic site before this approval.

## Brand integration
The original BRAC University logo's historical colour values are `#253494` blue, `#999999` silver, `#000000` black per the official Media Centre, but not mandatory whole-site colours. Prototype tokens (not purported institutional standards):

| Token | Proposed concept value | Application |
| --- | --- | --- |
| `--color-ink` | `#111827` | Major text, dark foreground |
| `--color-canvas` | `#F8FAFC` | Primary reading background |
| `--color-surface` | `#FFFFFF` | Focused information panels |
| `--color-accent` | `#253494` | Research identity and actions, only after contrast check |
| `--color-muted` | `#586174` | Secondary copy, validate text contrast |
| `--color-stroke` | `#D7DFEA` | Dividers, outlines |
| `--color-night` | `#0B1023` | Intentional immersive section |
| `--color-spectral` | `#77C5F9` | Graphics/data visualization, NOT small text without testing |

These are **starter hypotheses**. Verify colour contrast programmatically and adjust for accessible states, dark mode and branded logo treatment. No UI theme or logo becomes official without approvals. Do not blindly invert the corporate logo or modify its colors.

## Composition rules
- Grid: editorial 12-column on wide screens; max content width roughly 1200–1360px, adjustable to media/content; comfortable mobile gutters, consistent baseline/spacing tokens.
- Typography: one distinctive licensed display face plus a reliable, legible body sans (e.g. open-license options vetted); no six-font mashup. Editorial hierarchy through scale, tracking, measure, and whitespace. Body typically 16–18px; line length ~60–75 characters.
- Components: cards can differ by **semantic content type** (publication = typographic bibliography, people = portrait + credentials, research = visual feature, event = time-led editorial panel), not the same four-column card everywhere.
- Pages should include quiet stretches and focal immersive moments. Use deliberate negative space, varied section pacing, media crops and typographic contrast.
- Each page has its own hierarchy; not all page headers should be the exact same gradient/centered layout.
- Strong mobile composition is designed independently, not shrunk desktop. No horizontal scroll, microscopic cards, truncated scholarly titles or hover-only discovery.
- Fine interactions: contextual hover/focus states, responsive navigation, elegant filter transition, reading progress on long paper detail only if useful. Resist cursor hijacking and scroll-jacking.

## Anti-template checks — reviewers must reject
- Synthetic glowing brains, robots, circuit-board wallpaper, phony scientific figures or stock “AI hands”; only honest scientific visualizations/commissioned illustrations.
- Repeated soft-glass “bento” grids; gradient background behind every section; outline pill labels everywhere; excessive emoji/icons; unexplained hologram imagery.
- All-CAPS tiny captions and 12px body copy; intrusive kinetic text; jumpy page transitions; meaningless stats.
- Arbitrary full-page 3D that slows down browsing publications or hides navigation.

## Real media strategy
Priority: (1) CVIS-owned research figures with rights cleared and contextual captions; (2) original studio photography of lab/equipment/people with consent; (3) commissioned data art; (4) clearly labeled abstract procedural imagery. Keep figure provenance, captions, alt text, licenses and permissions in `content/media-manifest` (schema defined later). No AI-generated image should be presented as real experimental evidence.

## Design deliverables and governance
Maintain `design/tokens.md` or token definitions in code with explanations; `design/frames/` exports if needed; a small UI library: `Button`, `Link`, `Header`, `Footer`, `SectionHeading`, `PublicationItem`, `PersonProfile`, `EventItem`, `ResearchFeature`, `EmptyState`, `FormField`, `MotionBoundary`. Storybook optional if justified; do not add tooling for appearance alone.

After humans approve the direction: create a **visual acceptance board** of homepage, two interior types, mobile and interaction states. Codex compares each implementation screenshot to the board and records discrepancies; humans make the final art-direction decision.
