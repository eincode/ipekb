import type { ComponentProps } from 'react'
import { cx } from './cx'

export interface ArticleMetaProps extends Omit<ComponentProps<'p'>, 'children'> {
  /** DD/MM/YYYY string. */
  date: string
  author?: string
  location?: string
  /** Render a <span> instead of <p>. */
  inline?: boolean
}

/** "Author • 28/10/2025 • Location" in body-md muted with tabular-nums. Parts are joined with " • ". */
export function ArticleMeta({ date, author, location, inline, className, ...rest }: ArticleMetaProps) {
  const text = [author, date, location].filter(Boolean).join(' • ')
  const cls = cx('font-body text-body-md text-light-on-surface-variant tabular-nums', className)
  return inline ? (
    <span className={cls}>{text}</span>
  ) : (
    <p {...rest} className={cls}>
      {text}
    </p>
  )
}
