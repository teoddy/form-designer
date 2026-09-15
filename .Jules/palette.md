# Palette Journal - Form Designer

## 2026-02-16 - Semantic Button for Field Palette
**Learning:** Interactive items in palette lists (such as available form fields) should be semantic `<button>` elements rather than draggable `<div>` elements. This enables screen readers to announce them as actionable controls and allows keyboard users to focus and activate them via Enter/Space.
**Action:** Always wrap interactive palette items in standard `<button type="button">` elements with explicit `aria-label` attributes and keyboard event handlers.
