## 2026-02-16 - [Association of Form Labels]
**Learning:** In the `PropertyPalette.tsx` component, form labels were not associated with their inputs, which is a common accessibility issue. Properly using `htmlFor` and `id` attributes improves the user experience by allowing users to click on the label to focus the input, and it ensures that screen readers correctly announce the label for each field.
**Action:** Always ensure that form labels are explicitly associated with their corresponding controls using `htmlFor` and `id` attributes in this application's property palettes.
