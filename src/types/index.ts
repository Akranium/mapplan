export type Task = {
  id: string
  name: string
  startDate: string // Date, "YYYY-MM-DD" format
  endDate: string // Date, "YYYY-MM-DD" format
  progress: number // 0-100, progress as a percent
  dependencyIds?: string[] // ids of tasks that must end before this one starts
}

export type Project = {
  id: string
  name: string
  tasks: Task[]
  version: number
}

// One entry of the weekly program, which repeats every week. Separate from
// projects: it never shows up on a timeline.
export type WeekEntry = {
  id: string
  name: string
  day: number // 0 = Monday … 6 = Sunday
  startTime?: string // "HH:MM", 24-hour
  endTime?: string // "HH:MM", only together with startTime
}
