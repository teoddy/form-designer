## 2026-09-10 - Explicit Label-Input Associations in Property Palette
**Learning:** In design tool sidebars like Property Palette, `<label>` elements without `htmlFor` attributes prevent screen reader announcements and prevent label clicking to focus input/select elements.
**Action:** Always add unique `id` attributes to input/select controls and matching `htmlFor` attributes on corresponding `<label>` elements.
