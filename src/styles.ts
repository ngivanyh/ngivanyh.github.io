import { useContext } from "react"

import { AppContext } from "./components/AppContext"

interface ThemesClass {
  dark: string,
  light: string,
}

export const themeClasses: Record<string, ThemesClass> = {
  bg: {
    dark: "bg-neutral-900",
    light: "bg-white"
  },
  color: {
    dark: "white",
    light: "black"
  },
  text: {
    dark: "text-white",
    light: "text-black"
  },
  hover: {
    dark: "hover:bg-gray-700",
    light: "hover:bg-gray-200"
  }
}

export default function useThemeClasses() {
  const { theme } = useContext(AppContext)

  return {
    themeBgColor: themeClasses.bg[theme],
    themeColor: themeClasses.color[theme],
    themeTextColor: themeClasses.text[theme],
    themeHoverColor: themeClasses.hover[theme]
  }
}

export const flexCenter = "flex items-center justify-center"
export const inlineFlexCenter = "inline-flex items-center justify-center"

export const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
