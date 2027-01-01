import type { ReactNode } from "react"
import type { Theme } from "../storage/settingsStorage"
import { HOME_HASH } from "../utils/route"
import ThemeControl from "./ThemeControl"

type AppHeaderProps = {
  theme: Theme
  onThemeChange: (theme: Theme) => void
  children?: ReactNode // the page's own toolbar buttons
}

// The header every page shares: the title, the page's buttons, and the
// theme switch
function AppHeader({ theme, onThemeChange, children }: AppHeaderProps) {
  return (
    <header className="app-header">
      <h1 className="brand">
        <a href={HOME_HASH}>Mapplan</a>
      </h1>
      <div className="toolbar">
        {children}
        <ThemeControl theme={theme} onChange={onThemeChange} />
      </div>
    </header>
  )
}

export default AppHeader
