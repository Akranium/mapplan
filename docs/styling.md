# Styling

- Colors are CSS variables in `src/index.css`, with a dark-mode block.
  Add new colors there for both themes; don't hard-code them in components.
- Hover-only effects go inside `@media (hover: hover)`: phones keep `:hover`
  on the last tapped element.
- Animations stay short (≤ 300 ms). `prefers-reduced-motion` is handled
  globally in `index.css`; animations started from code check
  `prefersReducedMotion()` (`utils/motion.ts`).
- Grid columns that hold inputs use `minmax(0, 1fr)`, or date inputs push
  the layout wider than a phone screen.
- Phone layout lives in the `@media (max-width: 640px)` block of `App.css`
  (the table becomes cards there).
