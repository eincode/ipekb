import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { LinkProps } from 'react-router-dom'
import { cx } from './cx'

export interface CardInteractiveProps extends Omit<LinkProps, 'title' | 'children'> {
  /** Thumbnail URL. */
  image: string
  imageAlt: string
  title: ReactNode
  /** Usually an <ArticleMeta/> or a date string. */
  meta?: ReactNode
}

/** Pawarta list card: thumbnail left (5/12), title + date right (7/12). Whole card is a link. */
export function CardInteractive({ image, imageAlt, title, meta, className, ...rest }: CardInteractiveProps) {
  return (
    <Link
      data-component-id="card-interactive"
      {...rest}
      className={cx(
        'group h-full grid grid-cols-12 gap-5 items-start rounded-md p-2 -m-2 transition-colors duration-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary',
        className,
      )}
    >
      <div className="col-span-5 aspect-[4/3] rounded-sm overflow-hidden bg-light-surface-container">
        <img src={image} alt={imageAlt} className="w-full h-full object-cover" />
      </div>
      <div className="col-span-7 min-w-0 flex flex-col gap-2">
        <h2 className="font-headline text-title-lg text-light-on-surface group-hover:text-brand-navy transition-colors duration-state-change text-balance">
          {title}
        </h2>
        {typeof meta === 'string' ? (
          <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">{meta}</p>
        ) : (
          meta
        )}
      </div>
    </Link>
  )
}
