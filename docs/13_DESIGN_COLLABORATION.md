# 13 — Getting truly excellent visuals when AI code generation is not enough

## Realistic division of labor
Coding agents can implement interfaces, build interactions and refine CSS from specific references, but they are not a substitute for **art direction, typographic judgment, original imagery, motion study and human critique**. Treat design as a separate approved asset. This is especially important for a university laboratory representing real scientific research.

## Recommended design workflow (best quality)
1. **Brand/brief workshop** with CVIS director/content owner: collect official logo permission, real research visual assets, lab photography, audience priorities and a shortlist of comparable sites. Distinguish inspiration from copying.
2. **Senior UI/visual designer** produces three contrasting art directions in **Figma** or open-source **Penpot**. A good designer should show typography, composition, photography, creative 3D direction, hover/motion notes, and a deliberate mobile layout—not a component-library screenshot.
3. **Pick and refine one**, then produce a *design contract*: tokens, desktop/mobile approved frames, component states, spacing, font source/licenses, media manifest and motion storyboard.
4. **Motion/3D artist** creates one distinctive lab-relevant asset using Blender, Spline or equivalent (license/performance checked). Export a static poster as a first-class fallback; don't insist on 3D if a beautiful authored 2D motion is better.
5. **Codex engineers** implement exact approved components, then compare pixel/screenshots and device motion behavior. Human art director gives two rounds of critique; agent iterates against concrete comments.
6. **Independent QA/accessibility review** verifies the sophisticated interactions remain usable.

## Alternative ways to source design
- **Best overall:** commission a designer with strong editorial/interactive portfolio and use Codex only for engineering. Ask to see deployed projects and mobile details, not just Dribbble concepts.
- **Budget-conscious:** create the design yourself in Figma/Penpot using a thoughtful moodboard and a small number of curated layouts; have a designer review the homepage and typography before Codex scales it.
- **AI-assisted with human direction:** generate 3 different **wireframe concepts and critiques** with AI, then manually edit alignment, visual hierarchy, typography and art. AI output is a draft, not an approved final.
- **3D-specialist collaboration:** for a science-themed hero commission a small Blender/Spline/Rive piece and optimize it as an isolated scene. Standard interaction should remain HTML/CSS.
- **Do not** ask Codex to imitate proprietary code/assets from award sites or copy their entire look. Learn compositional principles, source only licensed assets, develop a CVIS-specific voice.

## How to select designers or reference sites
Evaluate sites for information architecture, mobile behavior, typography, accessible navigation and meaningful interaction. References for *design qualities*, not templates to clone: experimental studio portfolios, serious research lab websites, polished technology/editorial publications and motion-heavy microsites **paired** with accessible content sites. Use side-by-side annotations: “what to borrow as principle / why it fits CVIS / what not to copy.”

A good request to a freelancer:
> Design a distinctive, high-end website for BRAC University's Computer Vision and Intelligent Systems Lab. Deliver a homepage and publication detail desktop/mobile, design tokens, research/people/event page patterns, interactive hero storyboard, component states and accessible motion behavior. Use only approved university branding and real/labeled abstract scientific imagery. A coding engineer will implement it; provide editable source, licensed asset details and a design QA handoff.

## Required handoff from designer to Codex
- Approved responsive frames: homepage (1440/390), research topic, publication detail, people, mobile nav/form status.
- Figma/Penpot source; fonts and licenses; component variants; export naming; media rights and original 3D sources; responsive constraints rather than fixed pixel-only coordinates.
- Motion storyboard with intent, trigger, duration, easing, interaction affordance and reduced-motion variant.
- Explicit accept/reject criteria for each experience. Human can annotate screenshots “change 64px -> 80px” etc. Agent must not substitute unrelated components when matching exact references.

## Indicators of a successful look
The first viewport says **CVIS and research**, not generic startup. Interior pages are as refined as the homepage. Research imagery has credible provenance, hierarchy is clear on mobile, and motion adds depth without distracting. People and publications are easy to scan. Accessibility and performance strengthen—not spoil—the design.
