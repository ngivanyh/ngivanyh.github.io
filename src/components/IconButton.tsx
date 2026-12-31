import { inlineFlexCenter, rem } from "../styles"
import type { BaseComponentProps, BaseIconProps } from "../types"

interface IconButtonProps extends Omit<BaseComponentProps, "children">, BaseIconProps {
  onClick?: React.MouseEventHandler<HTMLButtonElement>,
  ariaLabel?: string
}

export default function IconButton({
  Icon,
  color = "currentColor",
  iconSize = 0.45,
  size = 10,
  className,
  onClick,
  iconProps,
  ariaLabel
}: IconButtonProps) {
  const sizeCSS = `calc(${size} * var(--spacing))`;
  const iconSizeCSS = `calc(${iconSize} * var(--spacing) * ${rem})`

  return (
    <button
      onClick={onClick}
      style={{ width: sizeCSS, height: sizeCSS }}
      className={`${inlineFlexCenter} ${className}`}
      aria-label={ariaLabel}
    >
      <Icon size={iconSizeCSS} color={color} {...iconProps} />
    </button>
  )
}