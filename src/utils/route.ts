// The page to show, read from the part of the address after "#":
//   #/                 the homepage (also any address it doesn't recognise)
//   #/p/<id>           one project
//   #/p/<id>/t/<id>    one project, with a task's edit form open
//   #/tasks            all tasks, as a list
//   #/tasks/week       all tasks, as a weekly table
// Using the "#" part needs no server setup: Vercel always serves index.html.
export type TasksView = "list" | "week"

export type Route =
  | { page: "home" }
  | { page: "project"; projectId: string; taskId?: string }
  | { page: "tasks"; view: TasksView }

export function parseRoute(hash: string): Route {
  if (hash === "#/tasks") return { page: "tasks", view: "list" }
  if (hash === "#/tasks/week") return { page: "tasks", view: "week" }

  // Ids are encoded, so a "/" inside one can't be mistaken for a separator
  const match = /^#\/p\/([^/]+)(?:\/t\/([^/]+))?$/.exec(hash)
  if (match) {
    try {
      const projectId = decodeURIComponent(match[1])
      if (match[2] === undefined) return { page: "project", projectId }
      return {
        page: "project",
        projectId,
        taskId: decodeURIComponent(match[2]),
      }
    } catch {
      // Malformed % escapes: fall through to the homepage
    }
  }
  return { page: "home" }
}

export const HOME_HASH = "#/"

export function projectHash(projectId: string, taskId?: string): string {
  const base = `#/p/${encodeURIComponent(projectId)}`
  return taskId === undefined ? base : `${base}/t/${encodeURIComponent(taskId)}`
}

export function tasksHash(view: TasksView = "list"): string {
  return view === "week" ? "#/tasks/week" : "#/tasks"
}
