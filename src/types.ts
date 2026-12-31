import type { ReactNode } from "react"

import type { LucideIcon, LucideProps } from "lucide-react"

export interface Page {
  name: string,
  route: string
}

export type Pages = Page[]

export type Theme = string
export type NavbarOrientation = "top" | "bottom"

export interface BaseComponentProps {
  className?: string,
  children: ReactNode
}
export interface BaseIconProps {
  Icon: LucideIcon,
  iconSize?: number,
  size?: number,
  color?: string,
  iconProps?: LucideProps
}