import { cx } from './cx'

const CURRENT_YEAR = new Date().getFullYear()

export function SiteFooter({ className }: { className?: string }) {
  return (
    <footer
      className={cx(
        'w-full bg-light-surface-container-low border-t border-light-outline-variant py-8 mt-auto',
        className,
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-headline text-label-lg text-brand-navy">DPD IPeKB Indonesia Provinsi Jawa Tengah</span>
          <span className="font-body text-body-md text-light-on-surface-variant">
            Inspirasi Lintas Generasi • Sekretariat Semarang, Jawa Tengah
          </span>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant">
          © {CURRENT_YEAR} DPD IPeKB Jawa Tengah. Seluruh hak cipta dilindungi.
        </p>
      </div>
    </footer>
  )
}
