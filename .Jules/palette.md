## 2026-02-16 - [Accessibility and Safety Improvements]
**Learning:** Generic draggable items implemented as divs are inaccessible via keyboard. Converting them to buttons with `onClick` handlers provides a dual-interaction pattern (drag for mouse users, click for everyone) that satisfies both power users and accessibility needs.
**Action:** Always prefer semantic `<button>` elements for palette items and ensure destructive actions have confirmation dialogs.
