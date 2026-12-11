import type { ComponentProps } from 'react'
import { cx } from './cx'
import { fieldBase } from './fieldStyles'
import { Icon } from './Icon'

export interface IconInputProps extends ComponentProps<'input'> {
  /** Material Symbols name shown at the left. */
  icon: string
  /** Class for the wrapper (relative flex container). */
  wrapperClassName?: string
}

/** Input with a leading icon (reference: input-field-icon, e.g. email). */
export function IconInput({ icon, wrapperClassName, className, ...rest }: IconInputProps) {
  return (
    <div className={cx('relative flex items-center', wrapperClassName)}>
      <Icon name={icon} className="absolute left-3 text-light-on-surface-variant" />
      <input {...rest} className={cx(fieldBase, 'pl-10 pr-3.5 py-2.5', className)} />
    </div>
  )
}
