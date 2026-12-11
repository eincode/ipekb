import type { ComponentProps } from 'react'
import { cx } from './cx'

export type BadgeVariant = 'category' | 'status' | 'tag'

const variants: Record<BadgeVariant, string> = {
  // Gold uppercase pill (article detail category)
  category:
    'px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md uppercase tracking-wider',
  // Soft navy pill (CMS "CMS Artikel", editor status)
  status: 'px-3 py-1 rounded-full bg-light-surface-container text-brand-navy font-label text-label-md',
  // Small rectangular tag (CMS list category)
  tag: 'px-2 py-0.5 rounded-sm bg-light-surface-container-high text-brand-navy font-label text-label-md',
}

export interface BadgeProps extends ComponentProps<'span'> {
  variant?: BadgeVariant
}

export function Badge({ variant = 'status', className, ...rest }: BadgeProps) {
  return <span {...rest} className={cx(variants[variant], className)} />
}
