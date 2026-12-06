import { NavLink } from "react-router"
import { useContext } from "react"

import {
  Moon as DarkMode,
  Sun as LightMode,
  ArrowUpToLine as Top,
  ArrowDownToLine as Bottom,
} from "lucide-react"

import type { Pages } from "../types"
import IconButton from "./IconButton"
import { AppContext } from "./AppContext"
import useThemeClasses, { inlineFlexCenter, flexCenter } from "../styles"
import type { LucideIcon } from "lucide-react"
import Avatar from "./Avatar"

interface UISetting {
  icon: LucideIcon,
  label?: string
}

type UISettings = Record<string, UISetting>

const themes: UISettings = {
  dark: {
    icon: DarkMode,
    label: "Toggle dark mode"
  },
  light: {
    icon: LightMode,
    label: "Toggle light mode"
  }
}

const orientations: UISettings = {
  top: {
    icon: Top,
    label: "Place navbar on the top"
  },
  bottom: {
    icon: Bottom,
    label: "Place navbar on the bottom"
  }
}

export default function Navbar({ pages }: { pages: Pages }) {
  const { themeBgColor, themeHoverColor, themeTextColor } = useThemeClasses()
  const { theme, setTheme, navbarOrientation, setNavbarOrientation } = useContext(AppContext)

  return (
    <div className={`sticky z-50 top-0 ${flexCenter} ${themeBgColor}`}>
      <div className="h-12.5 p-4 w-screen lg:w-3/4 flex items-center justify-between">
        <nav className="flex items-center gap-2">
          {pages.map(page => (
            <NavLink key={page.route} to={page.route}>
              {page.route === "/" ? (
                <Avatar imagePath="/src/assets/ngivanyh.png" />
              ) : (
                <button className={
                  `h-10 px-2 rounded-sm ${themeTextColor} ${inlineFlexCenter} ${themeHoverColor}`
                }>
                  {page.name}
                </button>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <IconButton
            Icon={themes[theme].icon}
            onClick={setTheme.cycle}
            ariaLabel={themes[theme].label}
            className={`rounded-sm ${themeHoverColor}`}
          />
          <IconButton
            Icon={orientations[navbarOrientation].icon}
            onClick={setNavbarOrientation.cycle}
            ariaLabel={orientations[navbarOrientation].label}
            className={`rounded-sm ${themeHoverColor}`}
          />
        </div>
      </div>
    </div>
  )
}