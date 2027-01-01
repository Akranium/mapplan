// Runs everything that must pass before a commit: `npm run check`.
// Stops at the first failure.
import { spawnSync } from "node:child_process"

const checks = ["format:check", "test -- --run", "lint", "build"]

for (const check of checks) {
  console.log(`\n> npm run ${check}`)
  // shell: true finds npm on Windows too
  const { status } = spawnSync(`npm run ${check}`, {
    shell: true,
    stdio: "inherit",
  })
  if (status !== 0) {
    console.error(`\n"${check}" failed.`)
    process.exit(1)
  }
}
console.log("\nAll checks passed.")
