import AppHeader from "../components/AppHeader"
import type { Theme } from "../storage/settingsStorage"
import type { Project, Task } from "../types"
import { formatDisplayDate, todayString } from "../utils/dates"
import { HOME_HASH, projectHash } from "../utils/route"
import { groupTasks, type TaskEntry } from "../utils/tracker"

type TasksPageProps = {
  projects: Project[]
  onTaskChange: (projectId: string, task: Task) => void
  theme: Theme
  onThemeChange: (theme: Theme) => void
}

const UNTITLED = "Untitled project"

// Every task of every project, grouped by where each task stands
function TasksPage({
  projects,
  onTaskChange,
  theme,
  onThemeChange,
}: TasksPageProps) {
  const today = todayString()
  return (
    <>
      <AppHeader theme={theme} onThemeChange={onThemeChange}>
        <a className="button ghost" href={HOME_HASH}>
          ← All projects
        </a>
      </AppHeader>

      <div className="tasks-bar">
        <h2>Tasks</h2>
      </div>

      <TaskGroupList
        projects={projects}
        today={today}
        onTaskChange={onTaskChange}
      />
    </>
  )
}

function TaskGroupList({
  projects,
  today,
  onTaskChange,
}: {
  projects: Project[]
  today: string
  onTaskChange: (projectId: string, task: Task) => void
}) {
  const groups = groupTasks(projects, today)
  const open = [...groups.overdue, ...groups.thisWeek, ...groups.upcoming]
  const markDone = ({ project, task }: TaskEntry) =>
    onTaskChange(project.id, { ...task, progress: 100 })

  if (open.length === 0 && groups.done.length === 0) {
    return (
      <p className="empty-message">
        No tasks yet. Open a project and add some.
      </p>
    )
  }

  return (
    <div className="task-groups">
      {open.length === 0 && (
        <p className="empty-message">Nothing left to do.</p>
      )}
      <TaskGroup
        title="Overdue"
        tone="danger"
        entries={groups.overdue}
        onMarkDone={markDone}
      />
      <TaskGroup
        title="This week"
        entries={groups.thisWeek}
        onMarkDone={markDone}
      />
      <TaskGroup
        title="Upcoming"
        entries={groups.upcoming}
        onMarkDone={markDone}
      />
      {groups.done.length > 0 && (
        // Finished work stays out of the way until asked for
        <details className="task-group done-group">
          <summary>
            <h3>
              Done <span className="count">{groups.done.length}</span>
            </h3>
          </summary>
          <TaskRows entries={groups.done} />
        </details>
      )}
    </div>
  )
}

function TaskGroup({
  title,
  tone,
  entries,
  onMarkDone,
}: {
  title: string
  tone?: "danger"
  entries: TaskEntry[]
  onMarkDone: (entry: TaskEntry) => void
}) {
  if (entries.length === 0) return null
  return (
    <section className="task-group">
      <h3 className={tone === "danger" ? "is-danger" : undefined}>
        {title} <span className="count">{entries.length}</span>
      </h3>
      <TaskRows entries={entries} onMarkDone={onMarkDone} />
    </section>
  )
}

function TaskRows({
  entries,
  onMarkDone,
}: {
  entries: TaskEntry[]
  onMarkDone?: (entry: TaskEntry) => void
}) {
  return (
    <ul className="task-rows">
      {entries.map((entry) => {
        const { project, task } = entry
        const done = task.progress >= 100
        return (
          <li key={`${project.id}/${task.id}`} className="task-row">
            <div className="task-row-main">
              {/* Opens the task's edit form inside its project */}
              <a href={projectHash(project.id, task.id)}>{task.name}</a>
              <span className="muted">
                {project.name || UNTITLED} · {formatDisplayDate(task.startDate)}{" "}
                – {formatDisplayDate(task.endDate)}
              </span>
            </div>
            <span className="progress-cell">
              <span
                className={done ? "progress-track is-done" : "progress-track"}
                aria-hidden="true"
              >
                <span
                  className="progress-fill"
                  style={{ width: `${task.progress}%` }}
                />
              </span>
              {task.progress}%
            </span>
            {onMarkDone && !done && (
              <button className="ghost" onClick={() => onMarkDone(entry)}>
                <svg
                  viewBox="0 0 16 16"
                  width="14"
                  height="14"
                  aria-hidden="true"
                >
                  <path d="M3 8.5l3 3 7-7" />
                </svg>
                Mark done
              </button>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default TasksPage
