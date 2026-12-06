import type { ReactNode } from "react"

import type { LucideIcon, LucideProps } from "lucide-react"

export interface Page {
  name: string,
  route: string,
  component: ReactNode
}

export type Pages = Page[]

export type Theme = "dark" | "light"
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