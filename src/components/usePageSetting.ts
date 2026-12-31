import { useState, useEffect } from "react"

export default function usePageSetting(key: "theme" | "navbar") {
  const [value, setValue] = useState(() => document.documentElement.dataset[key])

  useEffect(() => {
    document.documentElement.dataset[key] = value
  }, [key, value])

  const choose = (newValue: string) => {
    sessionStorage.setItem(key, newValue)
    setValue(newValue)
  }

  return [value, choose] as const
}