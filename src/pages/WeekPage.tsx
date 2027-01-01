import { useState, type CSSProperties } from "react"
import AppHeader from "../components/AppHeader"
import Modal from "../components/Modal"
import WeekEntryForm from "../components/WeekEntryForm"
import type { WeekAction } from "../state/weekReducer"
import type { Theme } from "../storage/settingsStorage"
import type { WeekEntry } from "../types"
import { todayString } from "../utils/dates"
import { HOME_HASH } from "../utils/route"
import { DAY_NAMES, dayOfWeek, formatTimes, groupByDay } from "../utils/week"

type WeekPageProps = {
  entries: WeekEntry[]
  dispatch: (action: WeekAction) => void
  theme: Theme
  onThemeChange: (theme: Theme) => void
}

// Which pop-up form is open, if any
type FormState =
  { mode: "add"; day: number } | { mode: "edit"; entry: WeekEntry } | null

// The weekly program: one week that repeats, with its own entries. It has
// nothing to do with the projects and their timelines.
function WeekPage({ entries, dispatch, theme, onThemeChange }: WeekPageProps) {
  const [form, setForm] = useState<FormState>(null)
  const closeForm = () => setForm(null)
  const today = dayOfWeek(todayString())

  // Every form button sends one change, then closes the pop-up
  const send = (action: WeekAction) => {
    dispatch(action)
    closeForm()
  }

  return (
    <>
      <AppHeader theme={theme} onThemeChange={onThemeChange}>
        <a className="button ghost" href={HOME_HASH}>
          ← All projects
        </a>
      </AppHeader>

      <div className="week-bar">
        <h2>Weekly program</h2>
        {entries.length === 0 && (
          <p className="muted">
            Use the + on a day to add something you do every week.
          </p>
        )}
      </div>

      <div className="week">
        {groupByDay(entries).map((dayEntries, day) => (
          <section
            key={day}
            className={day === today ? "week-day is-today" : "week-day"}
            aria-label={DAY_NAMES[day]}
            // Stacked on phones, the days start from today (see App.css)
            style={{ "--from-today": (day - today + 7) % 7 } as CSSProperties}
          >
            <div className="week-day-header">
              <h3>
                {DAY_NAMES[day]}
                {day === today && (
                  <span className="visually-hidden"> (today)</span>
                )}
              </h3>
              <button
                className="ghost icon-button"
                aria-label={`Add to ${DAY_NAMES[day]}`}
                onClick={() => setForm({ mode: "add", day })}
              >
                <svg
                  viewBox="0 0 16 16"
                  width="14"
                  height="14"
                  aria-hidden="true"
                >
                  <path d="M8 3v10M3 8h10" />
                </svg>
              </button>
            </div>
            {dayEntries.length > 0 && (
              <ul>
                {dayEntries.map((entry) => (
                  <li key={entry.id}>
                    <button
                      className="week-entry"
                      onClick={() => setForm({ mode: "edit", entry })}
                    >
                      {entry.startTime && (
                        <span className="week-entry-time">
                          {formatTimes(entry)}
                        </span>
                      )}
                      <span>{entry.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <Modal open={form !== null} onClose={closeForm}>
        {form && (
          <WeekEntryForm
            initialEntry={form.mode === "edit" ? form.entry : undefined}
            initialDay={form.mode === "add" ? form.day : form.entry.day}
            onAdd={(entry) => send({ type: "addEntry", entry })}
            onSave={(entry) => send({ type: "updateEntry", entry })}
            onDelete={(id) => send({ type: "removeEntry", id })}
            onCancel={closeForm}
          />
        )}
      </Modal>
    </>
  )
}

export default WeekPage
