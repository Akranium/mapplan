import "./App.css"
import { useEffect, useReducer, useState } from "react"
import { sampleProject } from "../data/sampleProject"
import HomePage from "./pages/HomePage"
import ProjectPage from "./pages/ProjectPage"
import TasksPage from "./pages/TasksPage"
import WeekPage from "./pages/WeekPage"
import { useHashRoute } from "./state/useHashRoute"
import weekReducer from "./state/weekReducer"
import workspaceReducer from "./state/workspaceReducer"
import { loadProjects, saveProjects } from "./storage/projectStorage"
import {
  loadSettings,
  saveSettings,
  type Theme,
} from "./storage/settingsStorage"
import { loadWeek, saveWeek } from "./storage/weekStorage"
import type { Task } from "./types"
import { HOME_HASH } from "./utils/route"

function App() {
  // The third argument runs once on startup: use saved projects if there
  // are any, otherwise start with the sample project
  const [projects, dispatch] = useReducer(
    workspaceReducer,
    [sampleProject],
    (fallback) => loadProjects() ?? fallback,
  )
  const [week, dispatchWeek] = useReducer(weekReducer, [], () => loadWeek())
  const [settings, setSettings] = useState(() => loadSettings())
  const route = useHashRoute()
  const project =
    route.page === "project"
      ? projects.find((p) => p.id === route.projectId)
      : undefined

  // Save after every change
  useEffect(() => {
    saveProjects(projects)
  }, [projects])
  useEffect(() => {
    saveWeek(week)
  }, [week])

  // The theme: "system" leaves it to the browser (see index.css). index.html
  // applies the saved choice before the first paint; this keeps it in step.
  const theme = settings.theme
  useEffect(() => {
    const root = document.documentElement
    if (theme === "system") delete root.dataset.theme
    else root.dataset.theme = theme
    saveSettings({ theme })
  }, [theme])
  const themeProps = {
    theme,
    onThemeChange: (next: Theme) => setSettings({ ...settings, theme: next }),
  }

  // An address for a project that doesn't exist (deleted, or a typo):
  // go to the homepage. replace() keeps it out of the back-button history.
  const missing = route.page === "project" && !project
  useEffect(() => {
    if (missing) window.location.replace(HOME_HASH)
  }, [missing])

  // The browser tab shows the project's name
  const title = project
    ? `${project.name || "Untitled"} – Mapplan`
    : route.page === "tasks"
      ? "Tasks – Mapplan"
      : route.page === "week"
        ? "Weekly program – Mapplan"
        : "Mapplan"
  useEffect(() => {
    document.title = title
  }, [title])

  // Each page starts at the top
  const pageKey = project?.id ?? route.page
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pageKey])

  if (project) {
    return (
      <ProjectPage
        key={project.id} // a fresh page (zoom, pop-up) for each project
        project={project}
        openTaskId={route.page === "project" ? route.taskId : undefined}
        dispatch={(action) =>
          dispatch({ type: "updateProject", id: project.id, action })
        }
        {...themeProps}
      />
    )
  }

  if (route.page === "tasks") {
    return (
      <TasksPage
        projects={projects}
        onTaskChange={(projectId: string, task: Task) =>
          dispatch({
            type: "updateProject",
            id: projectId,
            action: { type: "updateTask", task },
          })
        }
        {...themeProps}
      />
    )
  }

  if (route.page === "week") {
    return <WeekPage entries={week} dispatch={dispatchWeek} {...themeProps} />
  }

  return (
    <HomePage
      projects={projects}
      onAdd={(newProject) =>
        dispatch({ type: "addProject", project: newProject })
      }
      onDelete={(id) => dispatch({ type: "removeProject", id })}
      {...themeProps}
    />
  )
}

export default App
