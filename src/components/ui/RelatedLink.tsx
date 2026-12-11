import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { LinkProps } from 'react-router-dom'
import { cx } from './cx'

export interface RelatedLinkProps extends Omit<LinkProps, 'title' | 'children'> {
  title: ReactNode
  /** Optional thumbnail (16/10). */
  image?: string
  imageAlt?: string
  /** Date string or <ArticleMeta/>. */
  meta?: ReactNode
  /** Draw the bottom divider (all but the last item in the reference). */
  divider?: boolean
}

/** Sidebar "Pawarta Terkait" item. */
export function RelatedLink({ title, image, imageAlt = '', meta, divider = true, className, ...rest }: RelatedLinkProps) {
  return (
    <Link
      {...rest}
      className={cx('group flex flex-col gap-2', divider && 'pb-4 border-b border-light-outline-variant', className)}
    >
      {image && (
        <div className="aspect-[16/10] rounded-sm overflow-hidden bg-light-surface-container">
          <img src={image} alt={imageAlt} className="w-full h-full object-cover" />
        </div>
      )}
      <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-brand-navy transition-colors duration-state-change text-balance">
        {title}
      </h3>
      {typeof meta === 'string' ? (
        <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">{meta}</span>
      ) : (
        meta
      )}
    </Link>
  )
}
