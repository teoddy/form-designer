# Palette's Journal - Critical UX/A11y Learnings

## 2026-02-16 - Explicit Form Control Associations in PropertyPalette
**Learning:** In React form palettes like PropertyPalette.tsx, screen readers cannot reliably associate simple text label elements with their corresponding inputs or select dropdowns unless explicit `id` and `htmlFor` attributes are provided. Unassociated controls severely degrade keyboard accessibility and screen reader navigation.
**Action:** Always generate unique IDs for each form input/select and pair them explicitly using `<label htmlFor={id}>` and `<input id={id}>` elements, ensuring full compliance with WCAG A11y standards.

## 2026-02-16 - Keyboard Accessibility in Drag-and-Drop Field Palettes
**Learning:** Exclusive reliance on HTML5 drag-and-drop (`draggable` / `onDragEnd` on `div` elements) renders the feature completely unusable for keyboard-only or screen reader users. Standardizing interactive palette options as semantic `<button>` elements with both click (`onClick`) and drag support enables full accessibility and robust automation.
**Action:** Ensure palette/sidebar items are styled `<button>` elements that trigger the action on click as well as drag-end, and include an explicit `aria-label` detailing the action (e.g., "Add field CLIENT NAME").
