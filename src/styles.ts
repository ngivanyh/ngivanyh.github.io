import { Moon, Sun, type LucideIcon } from "lucide-react"

interface ThemeOption {
  name: string,
  icon: LucideIcon,
  label: string
}

export const themes: ThemeOption[] = [
  { name: "light", icon: Sun, label: "Toggle light mode" },
  { name: "dark", icon: Moon, label: "Toggle dark mode" }
]
export const themeNames = themes.map(theme => theme.name)

export const flexCenter = "flex items-center justify-center"
export const inlineFlexCenter = "inline-flex items-center justify-center"

// Document may not exist while at build time
export const rem = typeof document === "undefined" ? 16 : parseFloat(getComputedStyle(document.documentElement).fontSize)
