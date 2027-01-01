import { describe, expect, it } from "vitest"
import { parseRoute, projectHash, tasksHash } from "./route"

describe("parseRoute", () => {
  it("reads the homepage", () => {
    expect(parseRoute("")).toEqual({ page: "home" })
    expect(parseRoute("#/")).toEqual({ page: "home" })
  })

  it("reads a project id", () => {
    expect(parseRoute("#/p/abc-123")).toEqual({
      page: "project",
      projectId: "abc-123",
    })
  })

  it("reads a task inside a project", () => {
    expect(parseRoute("#/p/abc/t/task-1")).toEqual({
      page: "project",
      projectId: "abc",
      taskId: "task-1",
    })
  })

  it("reads the tasks page and its views", () => {
    expect(parseRoute("#/tasks")).toEqual({ page: "tasks", view: "list" })
    expect(parseRoute("#/tasks/week")).toEqual({ page: "tasks", view: "week" })
    expect(parseRoute(tasksHash())).toEqual({ page: "tasks", view: "list" })
    expect(parseRoute(tasksHash("week"))).toEqual({
      page: "tasks",
      view: "week",
    })
  })

  it("goes home for addresses it doesn't know", () => {
    expect(parseRoute("#/settings")).toEqual({ page: "home" })
    expect(parseRoute("#/p/")).toEqual({ page: "home" })
    expect(parseRoute("#/p/%E0%A4%A")).toEqual({ page: "home" })
    expect(parseRoute("#/p/abc/t/")).toEqual({ page: "home" })
    expect(parseRoute("#/tasks/month")).toEqual({ page: "home" })
  })
})

describe("projectHash", () => {
  it("round-trips any id through parseRoute", () => {
    const id = "my project/1"
    expect(parseRoute(projectHash(id))).toEqual({
      page: "project",
      projectId: id,
    })
  })

  it("round-trips a task id too", () => {
    const route = parseRoute(projectHash("p/1", "t 2"))
    expect(route).toEqual({ page: "project", projectId: "p/1", taskId: "t 2" })
  })
})
