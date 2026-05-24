## 2026-05-24 - [Property Palette Accessibility]
**Learning:** All form labels in `PropertyPalette.tsx` must be explicitly associated with their inputs using `id` and `htmlFor` attributes to ensure screen readers can correctly identify fields and users can click labels to focus inputs.
**Action:** Always include unique `id` on inputs and corresponding `htmlFor` on labels in property palettes.
