import { describe, expect, it } from "vitest"
import type { WeekEntry } from "../../src/types"
import {
  loadWeek,
  parseWeek,
  saveWeek,
  WEEK_KEY,
} from "../../src/storage/weekStorage"

const gym: WeekEntry = {
  id: "gym",
  name: "Gym",
  day: 0,
  startTime: "18:00",
  endTime: "19:00",
}
const read: WeekEntry = { id: "read", name: "Read", day: 6 }

function fakeStorage(data: Record<string, string> = {}) {
  return {
    getItem: (key: string) => data[key] ?? null,
    setItem: (key: string, value: string) => {
      data[key] = value
    },
  }
}

describe("weekStorage", () => {
  it("loads what it saved", () => {
    const storage = fakeStorage()
    saveWeek([gym, read], storage)
    expect(loadWeek(storage)).toEqual([gym, read])
  })

  it("starts empty with nothing saved, or broken JSON", () => {
    expect(loadWeek(fakeStorage())).toEqual([])
    expect(loadWeek(fakeStorage({ [WEEK_KEY]: "{" }))).toEqual([])
  })

  it("leaves out damaged and duplicate entries, keeping the rest", () => {
    const entries = [
      gym,
      null,
      { ...gym, id: "" },
      { ...gym, id: "a", day: 9 },
      { ...gym, id: "b", startTime: 18 },
      { ...gym, id: "c", endTime: "17:00" },
      { ...read, id: "gym" },
      read,
    ]
    expect(parseWeek({ version: 1, entries })).toEqual([gym, read])
  })

  it("ignores data of an unknown shape or version", () => {
    expect(parseWeek([gym])).toEqual([])
    expect(parseWeek({ version: 99, entries: [gym] })).toEqual([])
  })

  it("doesn't crash when storage is blocked", () => {
    const blocked = {
      getItem: () => {
        throw new Error("blocked")
      },
      setItem: () => {
        throw new Error("blocked")
      },
    }
    expect(loadWeek(blocked)).toEqual([])
    expect(() => saveWeek([gym], blocked)).not.toThrow()
  })
})
