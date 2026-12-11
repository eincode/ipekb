import type { ComponentProps, ReactNode } from 'react'
import { cx } from './cx'
import { IconButton } from './IconButton'

export interface ToastProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** When false nothing is rendered (default true). */
  open?: boolean
  children: ReactNode
  /** Shows a close button when provided. */
  onClose?: () => void
}

/** Navy status banner (role="status") with optional close button. */
export function Toast({ open = true, children, onClose, className, ...rest }: ToastProps) {
  if (!open) return null
  return (
    <div
      role="status"
      {...rest}
      className={cx(
        'px-4 py-3 rounded-sm bg-light-primary-container text-light-on-primary-container font-body text-body-md flex items-center justify-between gap-4',
        className,
      )}
    >
      <span>{children}</span>
      {onClose && <IconButton variant="inverse" icon="close" label="Tutup notifikasi" onClick={onClose} />}
    </div>
  )
}
