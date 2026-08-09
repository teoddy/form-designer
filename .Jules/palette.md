## 2026-02-16 - Accessible Label and Input Associations in Property Palette
**Learning:** In the form preprinted designer Property Palette, standard form labels were not linked to their respective input fields. Explicitly mapping `htmlFor` on `<label>` elements to matching `id` attributes on `<input>` and `<select>` controls ensures that assistive technologies (like screen readers) correctly announce the context and purpose of each option.
**Action:** Always map labels and inputs/selects with unique, structured `id` and `htmlFor` attributes on all form properties or controls.

## 2026-02-16 - Prevent Accidental Deletions in Form Canvas
**Learning:** Destructive actions such as deleting a form field from the designer canvas can happen accidentally (e.g., via a misclick in the context menu). Utilizing `window.confirm` with explicit identification of the field being deleted protects user layouts from accidental data loss.
**Action:** Implement confirmation dialogs for all destructive UI operations.
