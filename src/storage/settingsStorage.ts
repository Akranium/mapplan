// App-wide settings, saved separately from the projects. Like project data,
// anything loaded is checked first: a missing or broken value falls back to
// the default.

export type Theme = "system" | "light" | "dark"

export const THEMES: Theme[] = ["system", "light", "dark"]

export type Settings = { theme: Theme }

export const DEFAULT_SETTINGS: Settings = { theme: "system" }

// index.html reads this key too, to apply the theme before the first paint
export const SETTINGS_KEY = "mapplan:settings"

export function parseSettings(value: unknown): Settings {
  if (typeof value !== "object" || value === null) return DEFAULT_SETTINGS
  const theme = (value as { theme?: unknown }).theme
  return THEMES.includes(theme as Theme)
    ? { theme: theme as Theme }
    : DEFAULT_SETTINGS
}

// The part of localStorage these functions use. Tests pass a fake.
type KeyValueStorage = Pick<Storage, "getItem" | "setItem">

export function loadSettings(
  storage: KeyValueStorage = localStorage,
): Settings {
  try {
    const raw = storage.getItem(SETTINGS_KEY)
    return raw === null ? DEFAULT_SETTINGS : parseSettings(JSON.parse(raw))
  } catch {
    // Broken JSON or storage blocked by the browser
    return DEFAULT_SETTINGS
  }
}

export function saveSettings(
  settings: Settings,
  storage: KeyValueStorage = localStorage,
): void {
  try {
    storage.setItem(SETTINGS_KEY, JSON.stringify(settings))
  } catch {
    // Storage full or blocked: the choice lasts until the page closes
  }
}
