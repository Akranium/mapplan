import type { WeekEntry } from "../types"

export type WeekAction =
  | { type: "addEntry"; entry: WeekEntry }
  | { type: "updateEntry"; entry: WeekEntry }
  | { type: "removeEntry"; id: string }

// The entries of the weekly program. Their order doesn't matter: the page
// sorts each day by time.
function weekReducer(state: WeekEntry[], action: WeekAction): WeekEntry[] {
  switch (action.type) {
    case "addEntry":
      return [...state, action.entry]
    case "updateEntry":
      return state.map((e) => (e.id === action.entry.id ? action.entry : e))
    case "removeEntry":
      return state.filter((e) => e.id !== action.id)
  }
}

export default weekReducer
