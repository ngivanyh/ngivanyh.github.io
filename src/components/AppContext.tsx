import { StrictMode, createContext } from "react"
import type { Theme, NavbarOrientation, Pages } from "../types"

import { themeNames } from "../styles"
import usePageSetting from "./usePageSetting"
import Navbar from "./Navbar"

interface AppContextValue {
  theme: Theme,
  setTheme: { cycle: () => void, set: (theme: Theme) => void },
  navbarOrientation: NavbarOrientation,
  setNavbarOrientation: { cycle: () => void, set: (orientation: NavbarOrientation) => void }
}

export const AppContext = createContext<AppContextValue>(undefined!)

const orientations = ["top", "bottom"] as const

const next = <T,>(list: readonly T[], current: T) => list[(list.indexOf(current) + 1) % list.length]

interface AppProps {
  pages: Pages,
  currentPath: string
}

export default function App({ pages, currentPath }: AppProps) {
  const [themeValue, setTheme] = usePageSetting("theme")
  const [navBarOrientation, setNavbarOrientation] = usePageSetting("navbar")
  const theme = themeValue as Theme

  return (
    <StrictMode>
      <AppContext.Provider value={{
        theme: theme,
        setTheme: {
          cycle: () => setTheme(next(themeNames, theme)),
          set: setTheme
        },
        navbarOrientation: navBarOrientation as NavbarOrientation,
        setNavbarOrientation: {
          cycle: () => setNavbarOrientation(next(orientations, navBarOrientation as NavbarOrientation)),
          set: setNavbarOrientation
        }
      }}>
        <Navbar pages={pages} currentPath={currentPath} />
      </AppContext.Provider>
    </StrictMode>
  )
}
