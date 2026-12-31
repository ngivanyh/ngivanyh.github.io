import { flexCenter } from "../styles"
import type { BaseComponentProps } from "../types"

type BaseContentProps = BaseComponentProps

export default function BaseContent({ className, children }: BaseContentProps) {
  return (
    <main className={`${flexCenter} bg-bg`}>
      <div className={`min-h-[calc(100dvh-3.125rem)] min-w-0 w-full lg:w-3/4 ${className}`}>{children}</div>
    </main>
  )
}