import { useContext } from "react"

import {
  ArrowUpToLine as Top,
  ArrowDownToLine as Bottom,
  type LucideIcon,
} from "lucide-react"

import IconButton from "./IconButton"
import { AppContext } from "./AppContext"
import Avatar from "./Avatar"
import avatar from "../assets/ngivanyh.png"
import { themes, inlineFlexCenter, flexCenter } from "../styles"
import type { Pages, NavbarOrientation } from "../types"

const orientations: Record<NavbarOrientation, { icon: LucideIcon, label: string }> = {
  top: {
    icon: Bottom,
    label: "Place navbar on the top"
  },
  bottom: {
    icon: Top,
    label: "Place navbar on the bottom"
  }
}

interface NavbarProps {
  pages: Pages,
  currentPath: string
}

export default function Navbar({ pages, currentPath }: NavbarProps) {
  const { theme, setTheme, navbarOrientation, setNavbarOrientation } = useContext(AppContext)

  const currentTheme = themes.find(t => t.name === theme) ?? themes[0]

  return (
    <div className={`sticky z-50 top-0 in-data-[navbar=bottom]:order-last in-data-[navbar=bottom]:top-auto in-data-[navbar=bottom]:bottom-0 ${flexCenter} bg-bg`}>
      <div className="h-12.5 p-4 w-screen lg:w-3/4 flex items-center justify-between">
        <nav className="flex items-center gap-2">
          {pages.map(page => (
            <a key={page.route} href={page.route} aria-current={page.route === currentPath ? "page" : undefined}>
              {page.route === "/" ? (
                <Avatar imagePath={avatar.src} />
              ) : (
                <button className={`h-10 px-2 rounded-sm text-fg ${inlineFlexCenter} hover:bg-hover`}>
                  {page.name}
                </button>
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <IconButton
            Icon={currentTheme.icon}
            onClick={setTheme.cycle}
            ariaLabel={currentTheme.label}
            className="rounded-sm hover:bg-hover"
          />
          <IconButton
            Icon={orientations[navbarOrientation].icon}
            onClick={setNavbarOrientation.cycle}
            ariaLabel={orientations[navbarOrientation].label}
            className="rounded-sm hover:bg-hover"
          />
        </div>
      </div>
    </div>
  )
}
