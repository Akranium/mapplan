import { useEffect, useState } from "react"
import AppHeader from "../components/AppHeader"
import TaskList from "../components/TaskList"
import TaskForm from "../components/TaskForm"
import Timeline from "../components/Timeline"
import ZoomControl from "../components/ZoomControl"
import Modal from "../components/Modal"
import type { ProjectAction } from "../state/projectReducer"
import { exportProject } from "../storage/fileTransfer"
import type { Theme } from "../storage/settingsStorage"
import type { Project } from "../types"
import { HOME_HASH, projectHash } from "../utils/route"
import type { Zoom } from "../utils/timeline"

type ProjectPageProps = {
  project: Project
  dispatch: (action: ProjectAction) => void
  // From a task link (the Tasks page): open that task's edit form
  openTaskId?: string
  theme: Theme
  onThemeChange: (theme: Theme) => void
}

// Which pop-up form is open, if any
type FormState = { mode: "add" } | { mode: "edit"; taskId: string } | null

function ProjectPage({
  project,
  dispatch,
  openTaskId,
  theme,
  onThemeChange,
}: ProjectPageProps) {
  // A task link opens the page with that task's form already open
  const [form, setForm] = useState<FormState>(() =>
    openTaskId && project.tasks.some((t) => t.id === openTaskId)
      ? { mode: "edit", taskId: openTaskId }
      : null,
  )
  const [zoom, setZoom] = useState<Zoom>("week")

  // Look the task up from state, so the form always edits the current version
  const editingTask =
    form?.mode === "edit"
      ? project.tasks.find((t) => t.id === form.taskId)
      : undefined

  // Then drop the task from the address, so closing the form doesn't leave
  // it there to open again. replace() keeps the back button simple.
  useEffect(() => {
    if (openTaskId) window.location.replace(projectHash(project.id))
  }, [openTaskId, project.id])

  const openEdit = (taskId: string) => setForm({ mode: "edit", taskId })
  const closeForm = () => setForm(null)

  function handleDelete(id: string) {
    dispatch({ type: "removeTask", id })
    if (editingTask?.id === id) closeForm()
  }

  return (
    <>
      <AppHeader theme={theme} onThemeChange={onThemeChange}>
        <a className="button ghost" href={HOME_HASH}>
          ← All projects
        </a>
        <button onClick={() => exportProject(project)}>Export JSON</button>
      </AppHeader>

      <div className="project-bar">
        {/* The pencil shows that the name can be edited */}
        <label className="project-name-field">
          <input
            className="project-name"
            aria-label="Project name"
            value={project.name}
            onChange={(e) =>
              dispatch({ type: "renameProject", name: e.target.value })
            }
          />
          <svg
            className="pencil"
            viewBox="0 0 16 16"
            width="14"
            height="14"
            aria-hidden="true"
          >
            <path d="M11.5 2.5l2 2L6 12l-2.75.75L4 10z" />
          </svg>
        </label>
        <div className="project-actions">
          <button className="primary" onClick={() => setForm({ mode: "add" })}>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M8 3v10M3 8h10" />
            </svg>
            Add task
          </button>
          <ZoomControl zoom={zoom} onChange={setZoom} />
        </div>
      </div>

      <Timeline
        tasks={project.tasks}
        zoom={zoom}
        onTaskChange={(task) => dispatch({ type: "updateTask", task })}
        onEdit={openEdit}
      />

      <TaskList
        tasks={project.tasks}
        onEdit={openEdit}
        onCopy={(id) =>
          dispatch({ type: "copyTask", id, newId: crypto.randomUUID() })
        }
        onDelete={handleDelete}
      />

      {/* One pop-up for both adding and editing. The key gives each task
          (and "new") a fresh form. */}
      <Modal open={form !== null} onClose={closeForm}>
        <TaskForm
          key={editingTask?.id ?? "new"}
          initialTask={editingTask}
          allTasks={project.tasks}
          onSubmit={(task) => {
            dispatch({ type: editingTask ? "updateTask" : "addTask", task })
            closeForm()
          }}
          onCancel={closeForm}
        />
      </Modal>
    </>
  )
}

export default ProjectPage
