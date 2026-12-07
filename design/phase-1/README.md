# Inspect the three CVIS design concepts

Open `index.html` in a browser by double-clicking it in File Explorer. Use the Desktop / Mobile / Narrow controls, or open each homepage/publication concept directly. No package installation is needed.

- A: `optical.html` and `optical-publication.html`
- B: `observatory.html` and `observatory-publication.html`
- C: `museum.html` and `museum-publication.html`

For an HTTP preview from the repository root:

```powershell
python -m http.server 4173 --bind 127.0.0.1 --directory design/phase-1
```

Open `http://127.0.0.1:4173/`; stop with Ctrl+C. Loopback preview is only available on this computer. There is no deployment.

Inspect at 1440, 390 and 320 CSS pixels and 200% zoom. Open Menu, use keyboard/Escape, follow research/publication/join links, try the focus/projection controls and the sampling divider. Turn on reduced motion and disable JavaScript: essential content remains in HTML; A/B controls are CSS/native; C stays a static comparison and disables its slider truthfully. These behaviors still need real-browser verification because no browser is connected to the agent.

The design comparison, selection criteria and missing legacy screenshots are in [design-review.md](../../docs/implementation/design-review.md) and [legacy-visual-audit.md](../../docs/implementation/legacy-visual-audit.md). All colors and layout copy are proposals. Do not treat these specimens as a production website or enter personal information.

## Editing and checks

`content.json` is the single source for the sourced publication specimen and research themes. `build_prototypes.py` generates the six HTML specimens, gallery and original SVG artwork. The direction stylesheets and shared behavior files are hand-authored local prototype assets. No application framework or dependency is installed.

```powershell
python design/phase-1/build_prototypes.py
python design/phase-1/validate_prototypes.py
node --check design/phase-1/interactions.js
node --check design/phase-1/gallery.js
```

Validation produces `validation-report.json` with contrast calculations and file sizes. It checks source structure, links/fragments and local assets, not actual rendering, assistive technology, human aesthetics, screen-reader behavior or device performance. No live-site security checks are performed.
