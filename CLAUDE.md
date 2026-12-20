# Mapplan

A Gantt chart project planner. Static React app, no backend: all data lives
in the browser's localStorage. Deployed on Vercel at
https://mapplan.vercel.app (GitHub: Akranium/mapplan).

## How we work

Work goes in plans: new features, polish, bug fixes, or a mix.

1. **Propose a plan** when asked: numbered steps, each small enough to
   review on its own, with what changes and why. Don't write code yet.
2. **The owner reviews it** and may ask for changes, now or at any later
   point. Follow the current version of the plan.
3. **Implement one step at a time, locally.** When a step works (format,
   tests, build and lint pass), send screenshots of what changed (light and
   dark mode, and phone if the layout is affected) and explain the change.
   Don't commit yet.
4. **When the owner approves the step**, commit it on the plan's branch
   (a new branch per plan, created from the latest `main`) and push, so the
   owner can pull and review it locally.
5. **When the owner approves the pulled step**, move on to the next one.
   Fix anything they find in that step before going on.
6. **When the plan is complete**, the owner merges the branch. Then a new
   plan is drafted and the cycle repeats.

- **Never merge into `main`, and don't ask or suggest merging.** Open a
  pull request only when asked.
- Pushing to `main` deploys to production; other branches get Vercel
  preview links.

## Commands

```bash
npm run dev           # dev server (does NOT type-check)
npm test              # Vitest in watch mode; `npm test -- --run` runs once
npm run build         # tsc + vite build: the type check
npm run lint          # ESLint
npm run format        # Prettier (format:check to only check)
```

Before every commit: `npm run format`, `npm test -- --run`, `npm run build`,
`npm run lint`. The dev server strips types without checking them, so a
type error only shows up in the editor, in `build`, and as a failed Vercel
deploy.

## Code layout

| Folder            | Contents                                                     |
| ----------------- | ------------------------------------------------------------ |
| `src/types/`      | `Task`, `Project`                                            |
| `src/utils/`      | Pure logic with tests: dates, timeline layout, drag, deps    |
| `src/storage/`    | localStorage, JSON import/export, validation of unknown data |
| `src/state/`      | `projectReducer`, `workspaceReducer`, `useHashRoute`         |
| `src/pages/`      | `HomePage`, `ProjectPage`                                    |
| `src/components/` | `Timeline`, `TaskList`, `TaskForm`, `Modal`, `ZoomControl`   |

`utils/` and `storage/` never import React. Logic goes there, with a
`.test.ts` next to it; components stay thin.

## Rules that are easy to break

- **Dates are `"YYYY-MM-DD"` strings**, never `Date` objects in state or
  storage. Convert only inside `utils/dates.ts` (`toDate`, `toDateString`).
  `formatDisplayDate` is for showing dates only.
- **End dates are exclusive**: Jul 1 → Jul 2 is one day. The form requires
  end > start. A future "show inclusive" setting may change display only,
  never stored data.
- **Ids are strings** from `crypto.randomUUID()`, never names. The sample
  project uses fixed ids (`task-1`, …).
- **Reducers are pure.** Anything random or time-based (new ids) is created
  by the caller and passed in the action (see `copyTask`).
- **Never trust stored or imported data.** It goes through `parseProject` /
  `parseProjectList` in `storage/projectStorage.ts`. New optional fields
  must load when missing.
- **Changing the saved format**: bump `CURRENT_VERSION` and convert older
  versions in `parseProject`. Storage key: `mapplan:projects` (a JSON
  array). The old `mapplan:project` key is migrated on load.
- **Addresses**: `#/` is the homepage, `#/p/<id>` a project (`utils/route.ts`).
  Hash routing keeps Vercel config-free; don't add a router library.

## TypeScript and style

- Prettier: no semicolons, double quotes. Type-only imports use
  `import type` (`verbatimModuleSyntax` is on).
- React 19 types: use `SubmitEvent` for form submit handlers; `FormEvent`
  is deprecated.
- Name things for what they are; comments explain _why_, briefly.

## CSS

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

## Timeline gotchas (`components/Timeline.tsx`)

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

## Testing in a browser

Chromium and Playwright are preinstalled in cloud sessions. Run
`npm run build && npx vite preview --port 4173`, then drive it with a
Playwright script. Open a project with `#/p/<id>` (the app starts on the
homepage), and wait ~300 ms after load before measuring bars: they grow in
with an animation.
