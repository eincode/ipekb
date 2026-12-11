import type { ReactNode } from 'react'
import { cx } from './cx'
import { Icon } from './Icon'

export interface InfoItemProps {
  icon: string
  label: ReactNode
  children: ReactNode
  /** tabular-nums for phone numbers. */
  tabular?: boolean
  className?: string
}

/** Contact detail row: navy icon + label + value. */
export function InfoItem({ icon, label, children, tabular, className }: InfoItemProps) {
  return (
    <div className={cx('flex items-start gap-3', className)}>
      <Icon name={icon} size="lg" className="text-brand-navy shrink-0" />
      <div className="flex flex-col">
        <span className="font-label text-label-md text-light-on-surface">{label}</span>
        <span className={cx('font-body text-body-md text-light-on-surface-variant', tabular && 'tabular-nums')}>
          {children}
        </span>
      </div>
    </div>
  )
}
