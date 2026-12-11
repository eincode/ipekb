import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { LinkProps } from 'react-router-dom'
import { cx } from './cx'
import { Icon } from './Icon'

export interface HighlightCardProps extends Omit<LinkProps, 'title' | 'children'> {
  /** Uppercase tracked eyebrow, e.g. "Pawarta Terkini". */
  eyebrow: ReactNode
  title: ReactNode
  description: ReactNode
  /** CTA text with trailing arrow, e.g. "Lihat Pawarta". */
  actionLabel: ReactNode
}

/** Home "quick highlights" tile: whole tile is a link. */
export function HighlightCard({ eyebrow, title, description, actionLabel, className, ...rest }: HighlightCardProps) {
  return (
    <Link
      {...rest}
      className={cx(
        'h-full p-6 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-3 hover:bg-light-surface-container transition-colors duration-state-change',
        className,
      )}
    >
      <div className="flex flex-col gap-2">
        <span className="font-label text-label-md text-brand-navy uppercase tracking-wider">{eyebrow}</span>
        <h2 className="font-headline text-title-lg text-light-on-surface">{title}</h2>
        <p className="font-body text-body-md text-light-on-surface-variant">{description}</p>
      </div>
      <span className="font-headline text-label-lg text-brand-navy inline-flex items-center gap-1">
        {actionLabel} <Icon name="arrow_forward" size="md" />
      </span>
    </Link>
  )
}
