import { useState, createContext, type ReactNode, useEffect } from "react"
import type { Theme, NavbarOrientation } from "../types"

import { themeClasses } from "../styles"

export const AppContext = createContext(undefined)

function App({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
  const [navbarOrientation, setNavbarOrientation] = useState<NavbarOrientation>("top")

  const themes = ["dark", "light"] as const
  const cycleTheme = () => {
    setTheme(themes[(themes.indexOf(theme) + 1) % themes.length])
  }

  const orientations = ["top", "bottom"] as const
  const cycleOrientation = () => {
    setNavbarOrientation(orientations[(orientations.indexOf(navbarOrientation) + 1) % orientations.length])
  }

  useEffect(() => {
    const body = document.body;

    for (const bgClass of Object.values(themeClasses.bg)) {
      body.classList.remove(bgClass);
    }

    body.classList.add(themeClasses.bg[theme]);
  }, [theme]);

  return (
    <AppContext.Provider value={{
      theme: theme,
      setTheme: {
        cycle: cycleTheme,
        set: setTheme
      },
      navbarOrientation: navbarOrientation,
      setNavbarOrientation: {
        cycle: cycleOrientation,
        set: setNavbarOrientation
      }
    }}>
      {children}
    </AppContext.Provider>
  )
}

export default App