import type { ComponentProps } from 'react'
import { cx } from './cx'
import { Icon } from './Icon'

/** Rich text editor toolbar strip (role="toolbar"). Children: ToolbarButton / ToolbarDivider. */
export function Toolbar({ className, ...rest }: ComponentProps<'div'>) {
  return (
    <div
      role="toolbar"
      aria-label="Toolbar pemformatan teks"
      {...rest}
      className={cx(
        'bg-light-surface-container-low border-b border-light-outline-variant px-2 py-1.5 flex flex-wrap items-center gap-1',
        className,
      )}
    />
  )
}

export interface ToolbarButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
  icon: string
  /** Required accessible label (e.g. "Tebal"). */
  label: string
  /** Format is currently applied at the cursor (aria-pressed + highlighted). */
  active?: boolean
}

export function ToolbarButton({ icon, label, active, className, type = 'button', ...rest }: ToolbarButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      aria-pressed={active}
      {...rest}
      className={cx(
        'p-1.5 rounded-sm text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change disabled:opacity-40 disabled:pointer-events-none',
        active && 'bg-light-surface-container-high text-brand-navy',
        className,
      )}
    >
      <Icon name={icon} />
    </button>
  )
}

export function ToolbarDivider() {
  return <span className="w-px h-5 bg-light-outline-variant mx-1" aria-hidden="true" />
}
