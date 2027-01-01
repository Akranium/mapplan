// The page to show, read from the part of the address after "#":
//   #/                 the homepage (also any address it doesn't recognise)
//   #/p/<id>           one project
//   #/p/<id>/t/<id>    one project, with a task's edit form open
//   #/tasks            all tasks
//   #/week             the weekly program
// Using the "#" part needs no server setup: Vercel always serves index.html.
export type Route =
  | { page: "home" }
  | { page: "project"; projectId: string; taskId?: string }
  | { page: "tasks" }
  | { page: "week" }

export function parseRoute(hash: string): Route {
  if (hash === "#/tasks") return { page: "tasks" }
  if (hash === WEEK_HASH) return { page: "week" }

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
export const TASKS_HASH = "#/tasks"
export const WEEK_HASH = "#/week"

export function projectHash(projectId: string, taskId?: string): string {
  const base = `#/p/${encodeURIComponent(projectId)}`
  return taskId === undefined ? base : `${base}/t/${encodeURIComponent(taskId)}`
}
