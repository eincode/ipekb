import { Link, NavLink, useLocation } from 'react-router-dom'
import { cx } from './cx'
import { Icon } from './Icon'
import { IconButton } from './IconButton'
import { Logo } from './Logo'
import { NAV_ITEMS } from './nav'
import { SocialLinks } from './SocialLinks'

export interface SiteHeaderProps {
  /** Called when the search icon is pressed. */
  onSearchClick?: () => void
  className?: string
}

/**
 * Public site header: brand lockup, primary nav (NavLink with navy top-bar on the active item),
 * search icon button, social icons. Interior pages (any path except "/") get the hairline divider.
 */
export function SiteHeader({ onSearchClick, className }: SiteHeaderProps) {
  const { pathname } = useLocation()
  return (
    <header className={cx('w-full bg-light-surface', className)}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between gap-6">
        <Link
          to="/"
          className="flex items-center gap-3 py-3 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
        >
          <Logo />
        </Link>
        <nav aria-label="Navigasi Utama" className="flex items-center gap-7 lg:gap-9">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              aria-label={item.icon ? item.label : undefined}
              className={({ isActive }) =>
                cx(
                  'relative pt-6 pb-5 text-brand-navy transition-opacity duration-state-change',
                  item.icon ? 'px-2 flex items-center justify-center' : 'px-1 font-headline text-title-md',
                  !isActive && 'hover:opacity-80',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span
                      className={cx(
                        'absolute top-0 left-1/2 -translate-x-1/2 h-2 bg-brand-navy',
                        item.icon ? 'w-12' : 'w-14',
                      )}
                    />
                  )}
                  {item.icon ? <Icon name={item.icon} size="xl" filled /> : item.label}
                </>
              )}
            </NavLink>
          ))}
          <IconButton variant="nav" icon="search" label="Cari artikel" onClick={onSearchClick} />
        </nav>
        <SocialLinks className="hidden md:flex shrink-0 self-start pt-3" />
      </div>
      {pathname !== '/' && (
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="border-b border-light-outline-variant" />
        </div>
      )}
    </header>
  )
}
