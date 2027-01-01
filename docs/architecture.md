# Architecture

## Code layout

| Folder            | Contents                                                            |
| ----------------- | ------------------------------------------------------------------- |
| `src/types/`      | `Task`, `Project`                                                   |
| `src/utils/`      | Pure logic with tests: dates, timeline layout, drag, deps           |
| `src/storage/`    | localStorage, JSON import/export, validation of unknown data        |
| `src/state/`      | `projectReducer`, `workspaceReducer`, `weekReducer`, `useHashRoute` |
| `src/pages/`      | `HomePage`, `ProjectPage`, `TasksPage`, `WeekPage`                  |
| `src/components/` | `Timeline`, `TaskList`, `TaskForm`, `Modal`, `AppHeader`, …         |

Outside `src/`: `data/` holds the sample project, `tests/` the unit tests
(mirroring the folders of `src/`), `scripts/` developer scripts, and
`public/` files served as they are. `index.html` stays at the top level,
where Vite expects it.

`utils/` and `storage/` never import React. Logic goes there, with a
`.test.ts` in the matching `tests/` folder; components stay thin.

## Data rules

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

## Storage

- **Never trust stored or imported data.** It goes through `parseProject` /
  `parseProjectList` in `storage/projectStorage.ts`. New optional fields
  must load when missing.
- **Changing the saved format**: bump `CURRENT_VERSION` and convert older
  versions in `parseProject`. Storage key: `mapplan:projects` (a JSON
  array). The old `mapplan:project` key is migrated on load.
- **Settings** (the theme) live in `mapplan:settings`, checked by
  `parseSettings` in `storage/settingsStorage.ts`. `index.html` reads the
  same key to apply the theme before the first paint; keep the two in step.
- **The weekly program** lives in `mapplan:week` as `{ version, entries }`,
  checked by `parseWeek` in `storage/weekStorage.ts`. It is one repeating
  week, deliberately separate from projects: don't mix its entries into
  timelines or the Tasks page.

## Addresses

`#/` is the homepage, `#/p/<id>` a project, `#/p/<id>/t/<taskId>` a project
with that task's form open, `#/tasks` the Tasks page,
`#/week` the weekly program (`utils/route.ts`). Hash routing keeps Vercel config-free; don't add a router
library.

The Tasks page's groups come from `utils/tracker.ts`. Status
is derived from progress and dates (a task ending today is overdue, since
end dates are exclusive); nothing extra is stored.

## TypeScript and style

- Prettier: no semicolons, double quotes. Type-only imports use
  `import type` (`verbatimModuleSyntax` is on).
- React 19 types: use `SubmitEvent` for form submit handlers; `FormEvent`
  is deprecated.
- Name things for what they are; comments explain _why_, briefly.
