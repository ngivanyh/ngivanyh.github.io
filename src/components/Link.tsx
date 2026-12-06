import { useContext } from "react"
import { SquareArrowUpRightExit as OutgoingLink } from "lucide-react"
import type { BaseComponentProps, BaseIconProps } from "../types"

import { AppContext } from "./AppContext"
import themeClasses from "../styles"

interface BaseLinkProps extends BaseComponentProps {}

interface LinkProps extends BaseLinkProps, Omit<BaseIconProps, "Icon"> {
  showOutgoing: boolean,
}

type IconLinkProps = Omit<BaseLinkProps, "children"> & BaseIconProps

export default function Link({ className, children, showOutgoing = false, iconProps } : LinkProps) {
  return <a className={className}>{children} {showOutgoing ? <OutgoingLink {...iconProps} /> : null}</a>
}

export function IconLink({ className, color, Icon, iconProps }: IconLinkProps) {
  if (!color) {
    const { theme } = useContext(AppContext)
    color = themeClasses.color[theme]
  }

  return (
    <a className={className}>
      <Icon color={color} {...iconProps} />
    </a>
  )
}