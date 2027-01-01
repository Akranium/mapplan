import type { WeekEntry } from "../types"
import { daysBetween, startOfWeek } from "./dates"

export const DAY_NAMES = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
]

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/

// 0 = Monday … 6 = Sunday, like WeekEntry.day
export function dayOfWeek(date: string): number {
  return daysBetween(startOfWeek(date), date)
}

// One list per day, Monday first. In each day, entries without a time come
// first (in the order they were added), then the rest by start time.
export function groupByDay(entries: WeekEntry[]): WeekEntry[][] {
  return DAY_NAMES.map((_, day) =>
    entries
      .filter((e) => e.day === day)
      // "HH:MM" sorts correctly as text, and "" comes before any time
      .sort((a, b) => (a.startTime ?? "").localeCompare(b.startTime ?? "")),
  )
}

// "18:00–19:00", "18:00", or "" for an entry without a time
export function formatTimes(entry: WeekEntry): string {
  if (!entry.startTime) return ""
  return entry.endTime ? `${entry.startTime}–${entry.endTime}` : entry.startTime
}

// Returns an error message for the first broken rule, or null if it's valid
export function validateWeekEntry(entry: WeekEntry): string | null {
  const { name, day, startTime, endTime } = entry
  if (name.trim() === "") return "Name is required."
  if (!Number.isInteger(day) || day < 0 || day > 6) return "Choose a day."
  if (startTime !== undefined && !TIME_PATTERN.test(startTime)) {
    return "Start time must be a valid time."
  }
  if (endTime !== undefined) {
    if (!TIME_PATTERN.test(endTime)) return "End time must be a valid time."
    if (startTime === undefined) return "Add a start time too."
    if (endTime <= startTime) return "End time must be after the start time."
  }
  return null
}
