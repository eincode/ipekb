export interface NavItem {
  to: string
  label: string
  /** Material Symbols name; when set, an icon-only link is rendered (Beranda). */
  icon?: string
  /** Match the path exactly (use for "/"). */
  end?: boolean
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Beranda', icon: 'home', end: true },
  { to: '/pawarta', label: 'Pawarta' },
  { to: '/opini', label: 'Opini' },
  { to: '/profil', label: 'Profil' },
  { to: '/literatur', label: 'Literatur' },
  { to: '/kontak', label: 'Kontak' },
]
