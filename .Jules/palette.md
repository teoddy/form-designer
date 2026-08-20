# Palette Journal - Learnings

## 2025-05-20 - Explicit Label-Control Association in Property Palette
**Learning:** Form inputs in sidebar property sheets (like PropertyPalette.tsx) lacked explicit `id` and `htmlFor` attributes, which prevents screen readers from announcing field names and disables focusing inputs when clicking their textual labels.
**Action:** Always associate `<label>` elements with their corresponding inputs/selects using matching `htmlFor` and `id` attributes.
