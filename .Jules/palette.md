## 2026-02-16 - Explicit Form Label Associations in Property Palette
**Learning:** Form controls in side palettes like `PropertyPalette.tsx` were rendered with unassociated `<label>` elements, preventing screen reader announcement and label-click focusing.
**Action:** Always provide explicit `id` attributes on form inputs/selects and corresponding `htmlFor` attributes on their `<label>` elements.
