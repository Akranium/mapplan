# Timeline

Notes for `components/Timeline.tsx` and `utils/timeline.ts`.

- `HEADER_HEIGHT` (44) and `ROW_HEIGHT` (32) must match the
  `height: calc(44px + 8 * 32px)` of `.timeline-scroll` in `App.css`.
- Touch dragging needs the native `touchstart` listener with
  `{ passive: false }`: Chrome ignores `touch-action` inside SVG, and
  React's touch handlers can't block scrolling.
- Drags store pixels (`deltaX`); move/resize round to whole days, the
  progress grip rounds to `PROGRESS_STEP` (5%). The same `dragged()` helper
  makes the preview and the saved result.
- Fit-or-scroll layout comes from `getTimelineLayout`: a project that fits
  is centered, a longer one gets `PADDING_DAYS` and scrolls. No snapping to
  weeks or months.
