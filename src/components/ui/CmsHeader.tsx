import { Link } from 'react-router-dom'
import { Badge } from './Badge'
import { Button } from './Button'
import { Logo } from './Logo'

/** CMS top bar: compact brand lockup, "CMS Artikel" badge, "Lihat Portal" button (-> /pawarta). */
export function CmsHeader() {
  return (
    <header className="w-full bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-3 flex items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <Logo variant="cms" />
          </Link>
          <Badge variant="status" className="hidden sm:inline-flex">
            CMS Artikel
          </Badge>
        </div>
        <div className="flex items-center gap-4">
          <Button to="/pawarta" variant="outline" size="sm" icon="open_in_new" className="gap-1.5">
            Lihat Portal
          </Button>
        </div>
      </div>
    </header>
  )
}
