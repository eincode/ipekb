import type { ComponentProps } from 'react'
import { cx } from './cx'
import { Icon } from './Icon'
import type { IconSize } from './Icon'

export type IconButtonVariant = 'nav' | 'ghost' | 'danger' | 'inverse'

const variants: Record<IconButtonVariant, string> = {
  // Header search button (aligned with nav links)
  nav: 'pt-6 pb-5 px-1 text-brand-navy hover:opacity-80 transition-opacity duration-state-change flex items-center',
  // Neutral list action
  ghost:
    'p-1.5 rounded-sm text-light-on-surface-variant hover:bg-light-surface-container transition-colors duration-state-change',
  // Delete action in lists
  danger:
    'p-1.5 rounded-sm text-light-on-surface-variant hover:text-light-error hover:bg-light-error-container transition-colors duration-state-change',
  // On dark navy surfaces (toast close)
  inverse: 'text-light-on-primary-container hover:opacity-80',
}

export interface IconButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** Material Symbols name. */
  icon: string
  /** Required accessible label. */
  label: string
  variant?: IconButtonVariant
  iconSize?: IconSize
  filled?: boolean
}

export function IconButton({
  icon,
  label,
  variant = 'ghost',
  iconSize = variant === 'nav' ? 'xl' : 'md',
  filled,
  className,
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <button type={type} aria-label={label} {...rest} className={cx(variants[variant], className)}>
      <Icon name={icon} size={iconSize} filled={filled} />
    </button>
  )
}
