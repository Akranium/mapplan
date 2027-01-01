import type { WeekEntry } from "../types"
import { validateWeekEntry } from "../utils/week"

// The weekly program, saved separately from the projects as
// { version, entries }. Raise the version when the format changes.
export const WEEK_KEY = "mapplan:week"
export const WEEK_VERSION = 1

function parseEntry(value: unknown): WeekEntry | null {
  if (typeof value !== "object" || value === null) return null
  const { id, name, day, startTime, endTime } = value as Record<string, unknown>
  if (typeof id !== "string" || id === "") return null
  if (typeof name !== "string" || typeof day !== "number") return null
  if (startTime !== undefined && typeof startTime !== "string") return null
  if (endTime !== undefined && typeof endTime !== "string") return null
  const entry: WeekEntry = { id, name, day, startTime, endTime }
  return validateWeekEntry(entry) === null ? entry : null
}

// Checks saved data before the app uses it. A damaged entry is left out
// without losing the others.
export function parseWeek(value: unknown): WeekEntry[] {
  if (typeof value !== "object" || value === null) return []
  const { version, entries } = value as Record<string, unknown>
  if (version !== WEEK_VERSION || !Array.isArray(entries)) return []
  const seen = new Set<string>()
  return entries.flatMap((item) => {
    const entry = parseEntry(item)
    if (!entry || seen.has(entry.id)) return []
    seen.add(entry.id)
    return [entry]
  })
}

// The part of localStorage these functions use. Tests pass a fake.
type KeyValueStorage = Pick<Storage, "getItem" | "setItem">

export function loadWeek(storage: KeyValueStorage = localStorage): WeekEntry[] {
  try {
    return parseWeek(JSON.parse(storage.getItem(WEEK_KEY) ?? "null"))
  } catch {
    // Broken JSON or storage blocked by the browser
    return []
  }
}

export function saveWeek(
  entries: WeekEntry[],
  storage: KeyValueStorage = localStorage,
): void {
  try {
    storage.setItem(
      WEEK_KEY,
      JSON.stringify({ version: WEEK_VERSION, entries }),
    )
  } catch {
    // Storage full or blocked: changes last until the page closes
  }
}
