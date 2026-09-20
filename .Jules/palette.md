# Palette Journal - Critical Learnings

## 2025-05-15 - Form controls accessibility in Property Palette
**Learning:** Labels in form property panels must be explicitly linked to their corresponding inputs using `id` and `htmlFor` attributes to support screen readers and click-to-focus behavior.
**Action:** Always generate unique `id`s or standard `id` conventions for property panel inputs and pair them with `htmlFor` on `<label>`.
