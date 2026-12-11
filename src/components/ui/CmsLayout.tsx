import { NavLink, Outlet } from 'react-router-dom'
import { cx } from './cx'
import { CmsHeader } from './CmsHeader'

const TABS = [
  { to: '/cms/artikel', label: 'Artikel' },
  { to: '/cms/literatur', label: 'Literatur' },
]

/** CMS layout route element: CmsHeader + padded max-w-7xl <main> with <Outlet/>. No footer (as in reference). */
export function CmsLayout() {
  return (
    <>
      <CmsHeader />
      <nav aria-label="Bagian CMS" className="w-full bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex gap-6">
          {TABS.map((t) => (
            <NavLink
              key={t.to}
              to={t.to}
              className={({ isActive }) =>
                cx(
                  'py-3 -mb-px border-b-2 font-headline text-label-lg transition-colors duration-state-change',
                  isActive
                    ? 'border-brand-navy text-brand-navy'
                    : 'border-transparent text-light-on-surface-variant hover:text-brand-navy',
                )
              }
            >
              {t.label}
            </NavLink>
          ))}
        </div>
      </nav>
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 lg:px-8 py-8 flex flex-col gap-6">
        <Outlet />
      </main>
    </>
  )
}
