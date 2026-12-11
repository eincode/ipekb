import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { LinkProps } from 'react-router-dom'
import { cx } from './cx'

export interface CardInteractive2Props extends Omit<ComponentProps<'article'>, 'title'> {
  /** Small navy category label above the title. */
  category?: ReactNode
  title: ReactNode
  excerpt?: ReactNode
  /** Footer left text, e.g. "Sri Wahyuni, S.Sos. • 18/10/2025" (use <ArticleMeta/>). */
  meta?: ReactNode
  /** Footer link target. */
  to: LinkProps['to']
  /** Footer link label (default "Baca"). */
  actionLabel?: string
}

/** Opini essay card: bordered article, hover tint, footer with meta + "Baca" link. */
export function CardInteractive2({
  category,
  title,
  excerpt,
  meta,
  to,
  actionLabel = 'Baca',
  className,
  ...rest
}: CardInteractive2Props) {
  return (
    <article
      data-component-id="card-interactive-2"
      {...rest}
      className={cx(
        'h-full bg-light-surface border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-4 hover:bg-light-surface-container-low transition-colors duration-state-change',
        className,
      )}
    >
      <div className="flex flex-col gap-2">
        {category && <span className="font-label text-label-md text-brand-navy">{category}</span>}
        <h3 className="font-headline text-title-lg text-light-on-surface text-balance">{title}</h3>
        {excerpt && <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{excerpt}</p>}
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
        {meta}
        <Link to={to} className="font-headline text-label-lg text-brand-navy hover:underline">
          {actionLabel}
        </Link>
      </div>
    </article>
  )
}
