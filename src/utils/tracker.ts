import type { Project, Task } from "../types"
import { addDays, startOfWeek } from "./dates"

// The Tasks page: every task of every project, grouped by where it stands.
// Status comes from progress and dates, so the saved data needs nothing new.

export type TaskEntry = { project: Project; task: Task }

export type TaskGroups = {
  overdue: TaskEntry[] // ended before today, not finished
  thisWeek: TaskEntry[] // runs at some point this week, not finished
  upcoming: TaskEntry[] // starts after this week, not finished
  done: TaskEntry[] // at 100%
}

// End dates are exclusive: a task ending on `today` had its last day
// yesterday, so it counts as overdue today.
export function groupTasks(projects: Project[], today: string): TaskGroups {
  const nextMonday = addDays(startOfWeek(today), 7)
  const groups: TaskGroups = {
    overdue: [],
    thisWeek: [],
    upcoming: [],
    done: [],
  }
  for (const project of projects) {
    for (const task of project.tasks) {
      const entry = { project, task }
      if (task.progress >= 100) groups.done.push(entry)
      else if (task.endDate <= today) groups.overdue.push(entry)
      else if (task.startDate < nextMonday) groups.thisWeek.push(entry)
      else groups.upcoming.push(entry)
    }
  }

  // Soonest deadline first; upcoming by when they start; done, latest first
  const byEnd = (a: TaskEntry, b: TaskEntry) =>
    a.task.endDate.localeCompare(b.task.endDate)
  groups.overdue.sort(byEnd)
  groups.thisWeek.sort(byEnd)
  groups.upcoming.sort((a, b) =>
    a.task.startDate.localeCompare(b.task.startDate),
  )
  groups.done.sort((a, b) => byEnd(b, a))
  return groups
}

// The seven dates of the week that starts on `monday`
export function weekDays(monday: string): string[] {
  return Array.from({ length: 7 }, (_, i) => addDays(monday, i))
}

export type WeekRow = { task: Task; days: boolean[] } // one flag per day

export type WeekGroup = { project: Project; rows: WeekRow[] }

// The weekly table: per project, the tasks that run at some point in the
// week starting on `monday`, and which of its days each one covers.
// Projects with nothing that week are left out.
export function getWeekGroups(
  projects: Project[],
  monday: string,
): WeekGroup[] {
  const days = weekDays(monday)
  const nextMonday = addDays(monday, 7)
  const groups: WeekGroup[] = []
  for (const project of projects) {
    const rows = project.tasks
      .filter((t) => t.startDate < nextMonday && t.endDate > monday)
      .sort((a, b) => a.startDate.localeCompare(b.startDate))
      .map((task) => ({
        task,
        days: days.map((day) => task.startDate <= day && day < task.endDate),
      }))
    if (rows.length > 0) groups.push({ project, rows })
  }
  return groups
}
