import { useState, type SubmitEvent } from "react"
import type { WeekEntry } from "../types"
import { DAY_NAMES, validateWeekEntry } from "../utils/week"

type WeekEntryFormProps = {
  initialEntry?: WeekEntry // when given, the form edits this entry
  initialDay: number // the day a new entry starts on
  onAdd: (entry: WeekEntry) => void
  onSave: (entry: WeekEntry) => void
  onDelete: (id: string) => void
  onCancel: () => void
}

function WeekEntryForm({
  initialEntry,
  initialDay,
  onAdd,
  onSave,
  onDelete,
  onCancel,
}: WeekEntryFormProps) {
  const [name, setName] = useState(initialEntry?.name ?? "")
  const [day, setDay] = useState(initialEntry?.day ?? initialDay)
  const [startTime, setStartTime] = useState(initialEntry?.startTime ?? "")
  const [endTime, setEndTime] = useState(initialEntry?.endTime ?? "")
  const [error, setError] = useState("")
  // "Copy" keeps the fields but saves them as a new entry, so you can pick
  // another day first
  const [copying, setCopying] = useState(false)
  const editing = copying ? undefined : initialEntry

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault()
    const entry: WeekEntry = {
      id: editing?.id ?? crypto.randomUUID(),
      name: name.trim(),
      day,
      // An empty time input means "no time"
      startTime: startTime || undefined,
      endTime: endTime || undefined,
    }
    const validationError = validateWeekEntry(entry)
    if (validationError) {
      setError(validationError)
      return
    }
    if (editing) onSave(entry)
    else onAdd(entry)
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <h3>{editing ? "Edit entry" : copying ? "Copy entry" : "Add entry"}</h3>
        <button
          type="button"
          className="ghost icon-button"
          aria-label="Close"
          onClick={onCancel}
        >
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      </div>
      <label className="span-2">
        Name
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label className="span-2">
        Day
        <select value={day} onChange={(e) => setDay(Number(e.target.value))}>
          {DAY_NAMES.map((dayName, i) => (
            <option key={dayName} value={i}>
              {dayName}
            </option>
          ))}
        </select>
      </label>
      <label>
        Start time (optional)
        <input
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
        />
      </label>
      <label>
        End time (optional)
        <input
          type="time"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
        />
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <div className="form-actions">
        {editing && (
          <div className="form-actions-start">
            <button
              type="button"
              className="ghost danger"
              onClick={() => onDelete(editing.id)}
            >
              Delete
            </button>
            <button
              type="button"
              className="ghost"
              onClick={() => {
                setCopying(true)
                setError("")
              }}
            >
              Copy
            </button>
          </div>
        )}
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit">
          {editing ? "Save" : copying ? "Add copy" : "Add entry"}
        </button>
      </div>
    </form>
  )
}

export default WeekEntryForm
