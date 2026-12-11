import { Outlet } from 'react-router-dom'
import { CmsHeader } from './CmsHeader'

/** CMS layout route element: CmsHeader + padded max-w-7xl <main> with <Outlet/>. No footer (as in reference). */
export function CmsLayout() {
  return (
    <>
      <CmsHeader />
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 lg:px-8 py-8 flex flex-col gap-6">
        <Outlet />
      </main>
    </>
  )
}
