interface ThemesClass {
  dark: string,
  light: string,
}

export const themeClasses: Record<string, ThemesClass> = {
  bg: {
    dark: "bg-dark",
    light: "bg-white"
  },
  color: {
    dark: "white",
    light: "var(--color-dark)"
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
export default themeClasses

export const flexCenter = "flex items-center justify-center"
export const inlineFlexCenter = "inline-flex items-center justify-center"