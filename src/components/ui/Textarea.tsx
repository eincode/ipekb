import type { ComponentProps } from 'react'
import { cx } from './cx'
import { fieldBase } from './fieldStyles'

export function Textarea({ className, rows = 4, ...rest }: ComponentProps<'textarea'>) {
  return <textarea rows={rows} {...rest} className={cx(fieldBase, 'px-3.5 py-2.5', className)} />
}
