import { THEMES, type Theme } from "../storage/settingsStorage"

type ThemeControlProps = {
  theme: Theme
  onChange: (theme: Theme) => void
}

const LABELS: Record<Theme, string> = {
  system: "System",
  light: "Light",
  dark: "Dark",
}

function ThemeControl({ theme, onChange }: ThemeControlProps) {
  return (
    <div className="segmented" role="group" aria-label="Theme">
      {THEMES.map((option) => (
        <button
          key={option}
          aria-pressed={option === theme}
          onClick={() => onChange(option)}
        >
          {LABELS[option]}
        </button>
      ))}
    </div>
  )
}

export default ThemeControl
