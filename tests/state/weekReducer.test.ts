import { describe, expect, it } from "vitest"
import type { WeekEntry } from "../../src/types"
import weekReducer from "../../src/state/weekReducer"

const gym: WeekEntry = { id: "gym", name: "Gym", day: 0 }
const read: WeekEntry = { id: "read", name: "Read", day: 1 }

describe("weekReducer", () => {
  it("adds, updates and removes entries without changing the old state", () => {
    const state = [gym]
    const added = weekReducer(state, { type: "addEntry", entry: read })
    expect(added).toEqual([gym, read])

    const moved = { ...read, day: 4 }
    expect(weekReducer(added, { type: "updateEntry", entry: moved })).toEqual([
      gym,
      moved,
    ])
    expect(weekReducer(added, { type: "removeEntry", id: "gym" })).toEqual([
      read,
    ])
    expect(state).toEqual([gym])
  })
})
