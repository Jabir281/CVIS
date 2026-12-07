# Approved Stitch sources

**Update 2026-10-26: RESOLVED.** Complete exports are now available under `reference/`: homepage 91,425 bytes, goal 6,123 bytes, brain 6,519 bytes. All three were read in full. That directory is the authoritative export location; do not duplicate files. See [source audit and hashes](../../docs/implementation/stitch-source-audit.md). The initial empty-file observations below are historical.

The project owner selected these references:

- `approved-homepage.html`
- `goal-visualization.html`
- `brain-visualization.html`

Save the complete exports here, including their CSS, JavaScript, and any associated image/model assets. The same filenames currently exist under `reference/`, but each was **0 bytes** when inspected on 2026-10-25. They contain no usable design or scene implementation.

The older `design/phase-1/` alternatives are retained as history and are not the approved implementation reference.

Run `node scripts/check-design-inputs.mjs` from the repository root to check availability. It accepts nonempty exports here or under `reference/`. Passing this check only means files are nonempty; the complete design, geometry, camera, lighting, behavior, external dependencies and rights must still be inspected manually.

This directory is reference material, not public web assets. Do not copy original CDN scripts or unverified images into the application. Future Vercel packaging must exclude this directory and `reference/` from deployed application assets.
