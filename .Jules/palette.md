# Palette's Journal

## 2026-02-16 - Accessibility in Property Palette
**Learning:** All form labels in `PropertyPalette.tsx` must be explicitly associated with their inputs using `id` and `htmlFor` attributes to support screen readers and click-to-focus behavior.
**Action:** Associate labels with inputs/selects by generating unique IDs or using simple conventional ones like `prop-label`, `prop-font-size`, etc.
