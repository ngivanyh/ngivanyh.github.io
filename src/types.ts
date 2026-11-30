import type { ReactNode } from "react"

export interface Page {
  name: string,
  route: string,
  component: ReactNode
}

export type Pages = Page[]