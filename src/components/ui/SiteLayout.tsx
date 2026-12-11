import { Outlet } from 'react-router-dom'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

/**
 * Public layout route element: SiteHeader + <main> (<Outlet/>) + SiteFooter.
 * <main> is `flex-1 flex flex-col` and has NO width constraint, so pages wrap content
 * in <Container> (or full-bleed sections for Home).
 */
export function SiteLayout() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
      <SiteFooter />
    </>
  )
}
