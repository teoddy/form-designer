## 2025-05-18 - Explicit Label-Input Association in Property Palette
**Learning:** The PropertyPalette form fields were missing explicit `htmlFor` and `id` associations, causing screen readers to fail to announce input labels when focused.
**Action:** Always ensure form labels are explicitly linked to input/select controls with `htmlFor` and `id` across all palette components.
