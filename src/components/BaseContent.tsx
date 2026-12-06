import useThemeClasses, { flexCenter } from "../styles"
import type { BaseComponentProps } from "../types"

type BaseContentProps = BaseComponentProps

export default function BaseContent({ className, children }: BaseContentProps) {
  const { themeBgColor } = useThemeClasses()

  return (
    <main className={`${flexCenter} ${themeBgColor}`}>
      <div className={`h-[calc(100dvh-3.125rem)] w-full lg:w-3/4 ${className}`}>{children}</div>
    </main>
  )
}