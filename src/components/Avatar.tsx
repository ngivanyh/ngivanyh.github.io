import type { BaseComponentProps } from "../types"

interface AvatarProps extends Omit<BaseComponentProps, "children">{
  size?: number,
  imagePath: string,
  alt?: string
}

export default function Avatar({ className, size = 10, imagePath, alt = "avatar" } : AvatarProps) {
  const sizeClass = `w-${size} h-${size}`

  return (
    <img
      alt={alt}
      src={imagePath}
      className={`${sizeClass} rounded-full! object-cover object-center ${className}`}
    />
  )
}