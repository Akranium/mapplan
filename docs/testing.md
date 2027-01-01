# Testing

## Commands

```bash
npm run dev           # dev server (does NOT type-check)
npm test              # Vitest in watch mode; `npm test -- --run` runs once
npm run build         # tsc + vite build: the type check
npm run lint          # ESLint
npm run format        # Prettier (format:check to only check)
npm run check         # all of the above checks, once (scripts/check.mjs)
```

Before every commit: `npm run format`, then `npm run check`. Unit tests live
in `tests/`, in the same folders as the code they test: `src/utils/dates.ts`
is tested by `tests/utils/dates.test.ts`. The dev server strips types without checking them, so a
type error only shows up in the editor, in `build`, and as a failed Vercel
deploy.

## In a browser

Chromium and Playwright are preinstalled in cloud sessions. Run
`npm run build && npx vite preview --port 4173`, then drive it with a
Playwright script. Open a project with `#/p/<id>` (the app starts on the
homepage), and wait ~300 ms after load before measuring bars: they grow in
with an animation.

## Screenshots for review

Show what changed in light and dark mode, and on a phone (e.g. an emulated
iPhone) when the layout is affected.
