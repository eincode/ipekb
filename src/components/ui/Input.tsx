import type { ComponentProps } from 'react'
import { cx } from './cx'
import { fieldBase } from './fieldStyles'

export interface InputProps extends ComponentProps<'input'> {
  /** Spline Sans Mono + tabular-nums (dates, codes). */
  mono?: boolean
}

export function Input({ mono, className, ...rest }: InputProps) {
  return (
    <input
      {...rest}
      className={cx(
        fieldBase,
        'h-[42px] px-3.5',
        mono && 'font-mono text-mono-md tabular-nums',
        className,
      )}
    />
  )
}
