# Palette's Journal - Critical UX & Accessibility Learnings

## 2026-02-16 - Preprinted Form Designer Accessibility
**Learning:** In highly interactive visual drag-and-drop interfaces like form designers, accessible keyboard fallbacks are crucial. Interactive items in sidebar palettes (such as draggable fields) must be implemented using semantic `<button>` elements instead of static layout elements (like `<div>` or `<span>`), ensuring they are focusable, accessible via tab key, and support interaction via Keyboard (Enter/Space to add to canvas). Additionally, form inputs in properties palettes must be explicitly mapped to their labels using unique `id` and `htmlFor` pairings to guide screen readers correctly.
**Action:** Always map sidebar controls to `<button>` elements with clear instructions and ensure proper label-input associations via `id`/`htmlFor`.
