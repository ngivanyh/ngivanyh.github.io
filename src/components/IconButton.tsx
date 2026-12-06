import { useContext } from "react"

import themeClasses, { inlineFlexCenter } from "../styles"
import type { BaseComponentProps, BaseIconProps } from "../types"
import { AppContext } from "./AppContext"

interface IconButtonProps extends Omit<BaseComponentProps, "children">, BaseIconProps {
  size?: number,
  onClick: React.MouseEventHandler<HTMLButtonElement>,
  ariaLabel?: string
}

export default function IconButton({ Icon, color, size = 10, className, onClick, iconProps, ariaLabel }: IconButtonProps) {
  const sizeClass = `w-${size} h-${size}`

  if (!color) {
    const { theme } = useContext(AppContext)
    color = themeClasses.color[theme]
  }

  return (
    <button
      onClick={onClick}
      className={`${sizeClass} ${inlineFlexCenter} ${className}`}
      aria-label={ariaLabel}
    >
      <Icon color={color} {...iconProps} />
    </button>
  )
}