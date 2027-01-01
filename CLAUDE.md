# Mapplan

A Gantt chart project planner. Static React app, no backend: all data lives
in the browser's localStorage. Deployed on Vercel at
https://mapplan.vercel.app (GitHub: Akranium/mapplan).

## How we work

1. **Propose a plan** when asked (features, polish, bug fixes): numbered,
   small steps saying what changes and why. No code yet. The owner may
   change the plan at any time; follow its latest version.
2. **Build one step at a time, locally.** When its checks pass, send
   screenshots of what changed and explain it. Don't commit yet.
3. **When the owner approves**, commit the step on the plan's branch (one
   branch per plan, from the latest `main`) and push for them to pull.
4. **When they approve the pulled step**, fix anything they found, then go
   on to the next step.
5. **When the plan is done**, the owner merges and a new plan starts.

**Never merge into `main`, and don't ask or suggest merging.** Open a pull
request only when asked. Pushing to `main` deploys to production.

## Folders

- `src/`: the app's code
- `tests/`: unit tests, in the same folders as `src/`
- `data/`: the sample project
- `public/`: files served as they are
- `scripts/`: developer scripts
- `docs/`: notes for working on the code (index below)

## Before every commit

`npm run format`, then `npm run check` (formatting, tests, lint, build).
`npm run dev` doesn't check types: only the editor and `build` do.

## Always

- Dates are `"YYYY-MM-DD"` strings; **end dates are exclusive**.
- Ids are strings from `crypto.randomUUID()`, never names.
- Reducers are pure: the caller creates ids and passes them in.
- Stored and imported data is always checked first: `parseProject`,
  `parseWeek` or `parseSettings`.
- `src/utils/` and `src/storage/` never import React; new logic there gets a
  `.test.ts` in the matching `tests/` folder.

## Docs: read before working on

- Data, state, storage, pages or routes: [docs/architecture.md](docs/architecture.md)
- Any visual change (CSS, colors, layout, animations, copy): [docs/styling.md](docs/styling.md), which has the palette and the no-slop check
- `Timeline.tsx` or `utils/timeline.ts`: [docs/timeline.md](docs/timeline.md)
- Checking a change or taking review screenshots: [docs/testing.md](docs/testing.md)
