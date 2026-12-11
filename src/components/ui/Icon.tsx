import type { ComponentProps } from 'react'
import { cx } from './cx'

export type IconSize = 'md' | 'lg' | 'xl' | 'none'

const sizes: Record<IconSize, string> = {
  md: 'text-title-md',
  lg: 'text-title-lg',
  xl: 'text-headline-md',
  none: '',
}

export interface IconProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** Material Symbols Outlined ligature name, e.g. "search". */
  name: string
  /** Use the filled glyph (FILL 1). */
  filled?: boolean
  /** md = text-title-md (16px, default), lg = text-title-lg, xl = text-headline-md, none = size via className. */
  size?: IconSize
}

export function Icon({ name, filled, size = 'md', className, style, ...rest }: IconProps) {
  return (
    <span
      aria-hidden="true"
      {...rest}
      className={cx('material-symbols-outlined', sizes[size], className)}
      style={filled ? { fontVariationSettings: "'FILL' 1", ...style } : style}
    >
      {name}
    </span>
  )
}
