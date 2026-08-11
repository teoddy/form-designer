## 2026-02-15 - Explicit Label Association in Form Palettes
**Learning:** All form labels in PropertyPalette.tsx must be explicitly associated with their inputs using `id` and `htmlFor` attributes to meet accessibility requirements and support screen readers.
**Action:** Always use matching `id` on form inputs/selects and `htmlFor` on labels in all form-related components.