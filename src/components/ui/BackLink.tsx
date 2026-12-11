import { Link } from 'react-router-dom'
import type { LinkProps } from 'react-router-dom'
import { cx } from './cx'
import { Icon } from './Icon'

/** "← Kembali ke Pawarta" style link. */
export function BackLink({ className, children, ...rest }: Omit<LinkProps, 'children'> & { children: React.ReactNode }) {
  return (
    <Link
      {...rest}
      className={cx(
        'inline-flex items-center gap-2 font-headline text-label-lg text-brand-navy hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary',
        className,
      )}
    >
      <Icon name="arrow_back" />
      <span>{children}</span>
    </Link>
  )
}
