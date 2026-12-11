import type { ReactNode } from 'react'
import { cx } from './cx'

export type SocialNetwork = 'instagram' | 'x' | 'tiktok' | 'youtube' | 'facebook'

/** Official IPeKB Jawa Tengah accounts. */
const SOCIAL_URLS: Record<SocialNetwork, string> = {
  instagram: 'https://www.instagram.com/ipekbjawatengah',
  x: 'https://x.com/ipekbjawatengah',
  tiktok: 'https://www.tiktok.com/@ipekbjawatengah',
  youtube: 'https://youtube.com/@ipekbjawatengah7767',
  facebook: 'https://www.facebook.com/share/1N8yhZhwvY/',
}

const networks: Array<{ id: SocialNetwork; label: string; icon: ReactNode }> = [
  {
    id: 'instagram',
    label: 'Instagram IPeKB Jawa Tengah',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'x',
    label: 'X IPeKB Jawa Tengah',
    icon: (
      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    id: 'tiktok',
    label: 'TikTok IPeKB Jawa Tengah',
    icon: (
      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
      </svg>
    ),
  },
  {
    id: 'youtube',
    label: 'YouTube IPeKB Jawa Tengah',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.47a2.75 2.75 0 0 0-1.94 1.94A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.47 7.64.47 7.64.47s5.93 0 7.64-.47a2.75 2.75 0 0 0 1.94-1.94A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
      </svg>
    ),
  },
  {
    id: 'facebook',
    label: 'Facebook IPeKB Jawa Tengah',
    icon: (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    ),
  },
]

export interface SocialLinksProps {
  /** Override hrefs per network (default: SOCIAL_URLS). */
  hrefs?: Partial<Record<SocialNetwork, string>>
  /** Subset/order of networks to render (default all five). */
  only?: SocialNetwork[]
  className?: string
}

/** Row of round navy social icons. */
export function SocialLinks({ hrefs, only, className }: SocialLinksProps) {
  const list = only ? only.flatMap((id) => networks.filter((n) => n.id === id)) : networks
  return (
    <div className={cx('flex items-center gap-2', className)}>
      {list.map((n) => (
        <a
          key={n.id}
          href={hrefs?.[n.id] ?? SOCIAL_URLS[n.id]}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={n.label}
          className="w-6 h-6 rounded-full bg-brand-navy text-light-on-primary flex items-center justify-center hover:opacity-85 transition-opacity duration-state-change"
        >
          {n.icon}
        </a>
      ))}
    </div>
  )
}
