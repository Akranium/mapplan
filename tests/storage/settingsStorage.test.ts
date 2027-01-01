import { describe, expect, it } from "vitest"
import {
  DEFAULT_SETTINGS,
  SETTINGS_KEY,
  loadSettings,
  parseSettings,
  saveSettings,
} from "../../src/storage/settingsStorage"

function fakeStorage(initial: Record<string, string> = {}) {
  const data = { ...initial }
  return {
    data,
    getItem: (key: string) => data[key] ?? null,
    setItem: (key: string, value: string) => {
      data[key] = value
    },
  }
}

describe("parseSettings", () => {
  it("keeps a known theme", () => {
    expect(parseSettings({ theme: "dark" })).toEqual({ theme: "dark" })
    expect(parseSettings({ theme: "light" })).toEqual({ theme: "light" })
  })

  it("falls back to the default for anything else", () => {
    expect(parseSettings(null)).toEqual(DEFAULT_SETTINGS)
    expect(parseSettings("dark")).toEqual(DEFAULT_SETTINGS)
    expect(parseSettings({ theme: "purple" })).toEqual(DEFAULT_SETTINGS)
    expect(parseSettings({})).toEqual(DEFAULT_SETTINGS)
  })
})

describe("loadSettings and saveSettings", () => {
  it("uses the default when nothing is saved", () => {
    expect(loadSettings(fakeStorage())).toEqual(DEFAULT_SETTINGS)
  })

  it("round-trips a saved choice", () => {
    const storage = fakeStorage()
    saveSettings({ theme: "light" }, storage)
    expect(loadSettings(storage)).toEqual({ theme: "light" })
  })

  it("survives broken JSON", () => {
    const storage = fakeStorage({ [SETTINGS_KEY]: "{" })
    expect(loadSettings(storage)).toEqual(DEFAULT_SETTINGS)
  })

  it("survives storage that throws", () => {
    const broken = {
      getItem: () => {
        throw new Error("blocked")
      },
      setItem: () => {
        throw new Error("blocked")
      },
    }
    expect(loadSettings(broken)).toEqual(DEFAULT_SETTINGS)
    expect(() => saveSettings({ theme: "dark" }, broken)).not.toThrow()
  })
})
