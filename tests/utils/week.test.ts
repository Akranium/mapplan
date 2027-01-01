import { describe, expect, it } from "vitest"
import type { WeekEntry } from "../../src/types"
import {
  dayOfWeek,
  formatTimes,
  groupByDay,
  validateWeekEntry,
} from "../../src/utils/week"

const entry = (changes: Partial<WeekEntry> = {}): WeekEntry => ({
  id: "e",
  name: "Gym",
  day: 0,
  ...changes,
})

describe("dayOfWeek", () => {
  it("counts from Monday", () => {
    expect(dayOfWeek("2026-12-21")).toBe(0)
    expect(dayOfWeek("2026-12-27")).toBe(6)
    expect(dayOfWeek("2027-01-01")).toBe(4)
  })
})

describe("groupByDay", () => {
  it("gives seven lists, untimed entries first, then by start time", () => {
    const days = groupByDay([
      entry({ id: "late", startTime: "18:00" }),
      entry({ id: "early", startTime: "09:30" }),
      entry({ id: "untimed" }),
      entry({ id: "sunday", day: 6 }),
    ])
    expect(days).toHaveLength(7)
    expect(days[0].map((e) => e.id)).toEqual(["untimed", "early", "late"])
    expect(days[1]).toEqual([])
    expect(days[6].map((e) => e.id)).toEqual(["sunday"])
  })
})

describe("formatTimes", () => {
  it("shows a range, a start, or nothing", () => {
    expect(formatTimes(entry({ startTime: "18:00", endTime: "19:00" }))).toBe(
      "18:00–19:00",
    )
    expect(formatTimes(entry({ startTime: "18:00" }))).toBe("18:00")
    expect(formatTimes(entry())).toBe("")
  })
})

describe("validateWeekEntry", () => {
  it("accepts entries with a range, a start only, or no time", () => {
    expect(validateWeekEntry(entry())).toBeNull()
    expect(validateWeekEntry(entry({ startTime: "18:00" }))).toBeNull()
    expect(
      validateWeekEntry(entry({ startTime: "18:00", endTime: "19:00" })),
    ).toBeNull()
  })

  it("rejects broken entries", () => {
    const broken: Partial<WeekEntry>[] = [
      { name: "  " },
      { day: 7 },
      { day: 1.5 },
      { startTime: "25:00" },
      { startTime: "18:00", endTime: "18:60" },
      { endTime: "19:00" },
      { startTime: "18:00", endTime: "18:00" },
      { startTime: "18:00", endTime: "17:00" },
    ]
    for (const changes of broken) {
      expect(validateWeekEntry(entry(changes))).not.toBeNull()
    }
  })
})
