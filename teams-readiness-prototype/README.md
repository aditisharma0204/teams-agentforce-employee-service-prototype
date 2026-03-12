## Teams Employee-Agent: Engineering Readiness (Clickable Prototype)

### What this is
A **static, clickable** prototype that renders **pixel-perfect design frames** (exported screenshots) with invisible hotspots for navigation. This avoids UI drift versus Figma.

### How to run
- Open `teams-readiness-prototype/index.html` in a browser.
- Or run a local server and open it on `localhost` (recommended).
- Click the invisible hotspots (prompt chips / buttons) to advance the story.

#### Debugging hotspots (optional)
Add `?debug=1` to the URL to show hotspot outlines and labels.

### Files
- `index.html`: Frame viewer
- `styles.css`: Viewer styling + hotspot debug mode
- `app.js`: Frame list + hotspot routing
- `assets/`: Exported frame screenshots used by the viewer
- `spec.md`: Script/copy reference (may not match 1:1 with frame-only viewer)

