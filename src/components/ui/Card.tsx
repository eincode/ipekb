import type { ComponentProps, ElementType } from 'react'
import { cx } from './cx'

export type CardVariant = 'elevated' | 'action' | 'outlined' | 'muted' | 'panel'

const variants: Record<CardVariant, string> = {
  // Tinted card (Visi/Misi): bg-low, border, p-6, stacked gap-3
  elevated:
    'h-full bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 flex flex-col gap-3',
  // Document card (Literatur): white, p-6, content spread vertically
  action:
    'h-full bg-light-surface border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-4',
  // Compact bordered tile (Struktur pengurus): p-5
  outlined:
    'h-full p-5 rounded-md border border-light-outline-variant bg-light-surface flex flex-col gap-1',
  // Tinted surface container with no inner layout (featured opinion, contact info, sidebar)
  muted: 'bg-light-surface-container-low border border-light-outline-variant rounded-md p-6',
  // White surface container with no inner layout (forms, CMS panes)
  panel: 'bg-light-surface border border-light-outline-variant rounded-md p-6',
}

export interface CardProps extends ComponentProps<'div'> {
  variant?: CardVariant
  /** Rendered element (default div). */
  as?: ElementType
}

export function Card({ variant = 'elevated', as: Tag = 'div', className, ...rest }: CardProps) {
  return <Tag {...rest} className={cx(variants[variant], className)} />
}
