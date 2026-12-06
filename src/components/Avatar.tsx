import type { BaseComponentProps } from "../types"

interface AvatarProps extends Omit<BaseComponentProps, "children"> {
  size?: number,
  imagePath: string,
  alt?: string
}

export default function Avatar({ className, size = 10, imagePath, alt = "avatar" }: AvatarProps) {
  const sizeCSS = `calc(${size} * var(--spacing))`;

  return (
    <img
      alt={alt}
      src={imagePath}
      style={{ width: sizeCSS, height: sizeCSS }}
      className={`rounded-full! object-cover object-center ${className}`}
    />
  )
}