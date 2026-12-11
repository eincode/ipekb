import type { ComponentProps } from 'react'
import { cx } from './cx'

/** Page h1: uppercase tracked navy title with hairline underline, e.g. "PAWARTA IPeKB JAWA TENGAH". */
export function PageTitle({ className, ...rest }: ComponentProps<'h1'>) {
  return (
    <h1
      {...rest}
      className={cx(
        'font-headline text-headline-md text-brand-navy tracking-wide uppercase pb-2 border-b border-light-outline-variant inline-block',
        className,
      )}
    />
  )
}
