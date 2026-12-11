import type { ComponentProps } from 'react'
import { cx } from './cx'
import { fieldBase } from './fieldStyles'
import { Icon } from './Icon'

export interface SearchInputProps extends Omit<ComponentProps<'input'>, 'type'> {
  wrapperClassName?: string
}

/** Compact search field with leading search icon (CMS article list). */
export function SearchInput({ wrapperClassName, className, ...rest }: SearchInputProps) {
  return (
    <label className={cx('relative flex items-center', wrapperClassName)}>
      <Icon name="search" className="absolute left-3 text-light-on-surface-variant" />
      <input type="search" {...rest} className={cx(fieldBase, 'pl-9 pr-3 py-2', className)} />
    </label>
  )
}
