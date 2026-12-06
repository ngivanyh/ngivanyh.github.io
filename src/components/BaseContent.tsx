import { useContext} from "react"

import themeClasses, { flexCenter } from "../styles"
import { AppContext } from "./AppContext"
import type { BaseComponentProps } from "../types"

type BaseContentProps = BaseComponentProps

export default function BaseContent({ className, children } : BaseContentProps) {
  const { theme } = useContext(AppContext)

  return (
    <main className={`${flexCenter} ${themeClasses.bg[theme]}`}>
      <div className={`h-[calc(100dvh-3.125rem)] w-full lg:w-3/4 ${className}`}>{children}</div>
    </main>
  )
}