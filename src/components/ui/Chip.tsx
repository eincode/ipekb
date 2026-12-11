import type { ComponentProps } from 'react'
import { cx } from './cx'

export interface ChipProps extends ComponentProps<'button'> {
  selected?: boolean
  /** sm = CMS filter (px-3 py-1, borderless); md = Literatur filter (px-4 py-1.5, bordered). */
  size?: 'sm' | 'md'
}

/** Selectable filter pill. */
export function Chip({ selected = false, size = 'md', className, type = 'button', ...rest }: ChipProps) {
  const isMd = size === 'md'
  return (
    <button
      type={type}
      aria-pressed={selected}
      {...rest}
      className={cx(
        'rounded-full font-label text-label-md transition-colors duration-state-change',
        isMd ? 'px-4 py-1.5' : 'px-3 py-1',
        selected
          ? 'bg-light-primary-container text-light-on-primary-container'
          : cx(
              'bg-light-surface-container-low hover:bg-light-surface-container',
              isMd ? 'border border-light-outline-variant text-light-on-surface' : 'text-light-on-surface-variant',
            ),
        className,
      )}
    />
  )
}
