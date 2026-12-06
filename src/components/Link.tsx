import { SquareArrowUpRightExit as OutgoingLink } from "lucide-react"
import type { BaseComponentProps, BaseIconProps } from "../types"

import useThemeClasses, { rem } from "../styles"
import { NavLink } from "react-router"

type BaseLinkProps = BaseComponentProps

interface LinkProps extends BaseLinkProps, Omit<Omit<BaseIconProps, "Icon">, "size"> {
  to: string
  showOutgoing?: boolean,
}

interface IconLinkProps extends Omit<BaseLinkProps, "children">, Omit<BaseIconProps, "size"> {
  to?: string
  isOutgoing?: boolean
}

export default function Link({
  className,
  children,
  to,
  showOutgoing = false,
  iconSize = 0.45,
  color = "blue-600",
  iconProps
}: LinkProps) {
  const iconSizeCSS = `calc(${iconSize} * var(--spacing) * ${rem})`
  return (
    <a href={to} className={className}>
      {children}
      {showOutgoing ? <OutgoingLink size={iconSizeCSS} color={color} {...iconProps} /> : null}
    </a>
  )
}

export function IconLink({
  className,
  color,
  to,
  isOutgoing = true,
  Icon,
  iconSize = 0.45,
  iconProps
}: IconLinkProps) {
  const { themeColor } = useThemeClasses()
  color = !color ? themeColor : color
  const iconSizeCSS = `calc(${iconSize} * var(--spacing) * ${rem})`

  return (
    isOutgoing ? (
      <a href={to} className={className}>
        <Icon size={iconSizeCSS} color={color} {...iconProps} />
      </a>
    ) : (
      <NavLink to={to}>
        <Icon size={iconSizeCSS} color={color} {...iconProps} />
      </NavLink>
    )
  )
}