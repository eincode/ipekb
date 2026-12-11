import type { ComponentProps } from 'react'
import { cx } from './cx'
import { fieldBase } from './fieldStyles'
import { Icon } from './Icon'

/** Native <select> with custom chevron, same height/padding as Input; pass <option> children. */
export function Select({ className, ...rest }: ComponentProps<'select'>) {
  return (
    <div className="relative w-full">
      <select
        {...rest}
        className={cx(fieldBase, 'h-[42px] appearance-none pl-3.5 pr-9', className)}
      />
      <Icon
        name="expand_more"
        aria-hidden
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant"
      />
    </div>
  )
}
