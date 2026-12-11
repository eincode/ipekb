import type { ComponentProps } from 'react'
import { cx } from './cx'
import logoImage from '../../assets/logo.png'

/** The IPeKB Indonesia emblem. Size via className (default w-12 h-12). */
export function LogoMark({ className, ...rest }: Omit<ComponentProps<'img'>, 'src' | 'alt'>) {
  return (
    <img
      src={logoImage}
      alt=""
      aria-hidden="true"
      {...rest}
      className={cx('w-12 h-12 shrink-0 object-contain', className)}
    />
  )
}

export interface LogoProps {
  /** portal = 3-line lockup (public site); cms = compact lockup with "Panel Redaksi" subtitle. */
  variant?: 'portal' | 'cms'
  className?: string
}

/** Brand lockup: emblem + organization name. Not a link; wrap it in <Link> (SiteHeader does). */
export function Logo({ variant = 'portal', className }: LogoProps) {
  if (variant === 'cms') {
    return (
      <span className={cx('flex items-center gap-3 shrink-0', className)}>
        <LogoMark className="w-10 h-10" />
        <span className="flex flex-col leading-tight">
          <span className="font-headline text-label-md text-brand-navy tracking-wide">DPD IPeKB JAWA TENGAH</span>
          <span className="font-body text-label-sm text-light-on-surface-variant">Panel Redaksi &amp; Manajemen Artikel</span>
        </span>
      </span>
    )
  }
  return (
    <span className={cx('flex items-center gap-3 shrink-0', className)}>
      <LogoMark />
      <span className="flex flex-col leading-tight">
        <span className="font-headline text-label-md text-brand-navy tracking-wide">DPD IPeKB INDONESIA</span>
        <span className="font-headline text-label-md text-brand-navy tracking-wide">PROVINSI JAWA TENGAH</span>
        <span className="font-body text-label-sm italic text-light-on-surface-variant">Inspirasi Lintas Generasi</span>
      </span>
    </span>
  )
}
