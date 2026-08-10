## 2026-02-16 - Dynamic Input Label Association in PropertyPalette
**Learning:** In a dynamic form-designer application where fields are selected one at a time and properties are edited via a sidebar panel (`PropertyPalette.tsx`), all inputs and select options must have explicit `id` and `<label htmlFor="...">` relationships. To prevent ID conflicts across selections or multiple canvas instances, the `id` should include the unique field ID (e.g., `id={\`prop-label-\${field.id}\`}`).
**Action:** Always scope input IDs to the current item's unique identifier when building interactive sidebar property editors.

## 2026-02-16 - Semantic Button elements for Palette Items
**Learning:** Draggable item lists (such as `FieldPalette.tsx`) should not use static `<div>` containers. Converting them to semantically correct `<button>` tags with `onClick={() => onAdd(item)}` ensures they are keyboard focusable, readable by screen readers, and support straightforward activation (Enter/Space to add), removing pointer-only drag-and-drop barriers.
**Action:** Build all list items in fields and drag-source palettes as standard `<button>` tags to guarantee full keyboard and assistive technology compatibility.

## 2026-02-16 - CRLF Line Endings in Source Code
**Learning:** Certain components (e.g., `src/pages/PropertyPalette.tsx`) are stored with CRLF line endings, causing standard Git merge search-and-replace block operations to fail due to mismatching carriage returns.
**Action:** Overwrite CRLF files completely using `write_file` instead of surgical `replace_with_git_merge_diff` to avoid block matching errors.
