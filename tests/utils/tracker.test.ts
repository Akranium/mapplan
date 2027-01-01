import { describe, expect, it } from "vitest"
import type { Project, Task } from "../../src/types"
import { groupTasks } from "../../src/utils/tracker"

function task(
  id: string,
  startDate: string,
  endDate: string,
  progress = 0,
): Task {
  return { id, name: id, startDate, endDate, progress }
}

function project(id: string, tasks: Task[]): Project {
  return { id, name: id, version: 1, tasks }
}

const ids = (entries: { task: Task }[]) => entries.map((e) => e.task.id)

// Friday 25 Dec 2026; that week runs Mon 21 – Sun 27
const TODAY = "2026-12-25"

describe("groupTasks", () => {
  it("puts each task in one group", () => {
    const p = project("p", [
      task("late", "2026-12-01", "2026-12-20", 40),
      task("now", "2026-12-20", "2027-01-10", 10),
      task("later-this-week", "2026-12-27", "2026-12-28"),
      task("next-week", "2026-12-28", "2027-01-02"),
      task("finished", "2026-12-01", "2026-12-05", 100),
    ])
    const groups = groupTasks([p], TODAY)
    expect(ids(groups.overdue)).toEqual(["late"])
    expect(ids(groups.thisWeek)).toEqual(["later-this-week", "now"])
    expect(ids(groups.upcoming)).toEqual(["next-week"])
    expect(ids(groups.done)).toEqual(["finished"])
  })

  it("counts a task ending today as overdue (end dates are exclusive)", () => {
    const groups = groupTasks(
      [project("p", [task("t", "2026-12-20", TODAY)])],
      TODAY,
    )
    expect(ids(groups.overdue)).toEqual(["t"])
  })

  it("never calls a finished task overdue", () => {
    const groups = groupTasks(
      [project("p", [task("t", "2026-12-01", "2026-12-02", 100)])],
      TODAY,
    )
    expect(groups.overdue).toEqual([])
    expect(ids(groups.done)).toEqual(["t"])
  })

  it("sorts by deadline and keeps each task's project", () => {
    const a = project("a", [task("a1", "2026-12-21", "2026-12-31")])
    const b = project("b", [task("b1", "2026-12-21", "2026-12-26")])
    const groups = groupTasks([a, b], TODAY)
    expect(ids(groups.thisWeek)).toEqual(["b1", "a1"])
    expect(groups.thisWeek[0].project).toBe(b)
  })

  it("handles no projects", () => {
    expect(groupTasks([], TODAY)).toEqual({
      overdue: [],
      thisWeek: [],
      upcoming: [],
      done: [],
    })
  })
})
