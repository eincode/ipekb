# IPeKB UI Kit

Import everything from the barrel: `import { Button, Card, Container } from '../components/ui'`.
All components accept `className` (appended last) and forward native attributes. Colors/type use the Tailwind tokens from `src/index.css`.
Note: no `tailwind-merge`; a `className` that conflicts with a built-in utility (e.g. different `p-*`) is not guaranteed to win. Prefer adding layout classes, not overriding paddings.

Routes: `/` Beranda, `/pawarta`, `/opini`, `/profil`, `/literatur`, `/kontak`, article detail `/pawarta/:slug`, CMS `/cms/artikel`.

## Layout / routing

- **SiteLayout** — route element: `SiteHeader` + `<main className="flex-1 flex flex-col"><Outlet/></main>` + `SiteFooter`. Main has no width constraint; pages wrap content in `Container`.
  `<Route element={<SiteLayout/>}><Route index element={<Home/>}/>...</Route>`
- **CmsLayout** — route element: `CmsHeader` + `<main max-w-7xl px-6 lg:px-8 py-8 flex flex-col gap-6><Outlet/></main>` (no footer). `<Route path="/cms/artikel" element={<CmsLayout/>}><Route index element={<CmsArticles/>}/></Route>`
- **SiteHeader** — props `onSearchClick?`, `className?`. Logo link, `NAV_ITEMS` NavLinks (active = navy top bar; Beranda is an icon-only filled home, matched with `end`; `/pawarta/:slug` keeps Pawarta active), search IconButton, SocialLinks. Hairline divider (max-w-7xl, same as the header) shown on every path except `/`. Already inside SiteLayout.
- **CmsHeader** — no props. Compact logo, "CMS Artikel" badge, "Lihat Portal" outline button to `/pawarta`.
- **SiteFooter** — `className?`. Static org name + copyright.
- **Container** — `size?: 'xl' | '5xl'` (default `xl` = `max-w-7xl`; `5xl` = `max-w-5xl`), `as?`. Always `w-full mx-auto px-6 lg:px-8`. Page content uses the default `xl` (same width as header/footer) with `py-10 flex flex-col gap-10`: `<Container className="py-10 flex flex-col gap-10">`. Home sections use `xl`.
- **NAV_ITEMS** — `{to,label,icon?,end?}[]`.

## Typography (`Typography.tsx`)

Shared props: `as?: ElementType`, `tone?: 'default'|'muted'|'navy'|'gold'|'inherit'`.
- **Display** — hero h1, 30px→44px md, 800. Default tone `gold`. `<Display>Judul</Display>`
- **Heading** — `level?: 'lg'|'md'|'sm'` (default md; lg = 24→34px h1, md = 22px, sm = 18px), default tone `default`. `<Heading level="sm" tone="navy">Struktur</Heading>`
- **Title** — `size?: 'lg'|'md'` (18/16px, font-headline), default h3. `<Title size="lg">Judul kartu</Title>`
- **Text** — `size?: 'lg'|'md'`, `tabular?`, default `p`, tone `muted`, `text-pretty`. `<Text size="lg" tone="default">Paragraf</Text>`
- **Label** — `size?: 'lg'|'md'|'sm'`, `upper?` (uppercase tracking-wider), default span. `<Label upper tone="navy">Pawarta Terkini</Label>`
- **Mono** — Spline Sans Mono 13px, tone navy. `<Mono>PDF • 2.4 MB • 2025</Mono>`
- **PageTitle** — h1 uppercase tracked navy with underline. `<PageTitle>PAWARTA IPeKB JAWA TENGAH</PageTitle>`
- **ArticleMeta** — `date: string` (DD/MM/YYYY), `author?`, `location?`, `inline?` (span). Renders `author • date • location` with tabular-nums. `<ArticleMeta author="Sri Wahyuni, S.Sos." date="18/10/2025" />`

## Buttons

- **Button** — `variant?: 'primary'(gold, default)|'outline'(border, navy text)|'neutral'(border, dark text)|'danger'(red outline)|'link'(navy text, underline on hover)`, `size?: 'xs'|'sm'|'md'(default)|'lg'` (xs `px-3.5 py-1.5`, sm `px-4 py-2`, md `px-5 py-2.5`, lg `px-7 py-3`), `icon?` / `trailingIcon?` (Material Symbols names), `className`. With `to` renders react-router `Link`; otherwise `<button type="button">` (pass `type="submit"` for forms).
  `<Button to="/pawarta/slug" size="lg">Baca Artikel</Button>` · `<Button icon="download" size="sm">Unduh Dokumen</Button>` · `<Button variant="danger" icon="delete">Hapus Artikel</Button>` · `<Button variant="outline" size="xs" icon="share">Bagikan</Button>` · `<Button variant="neutral">Simpan Draf</Button>` · `<Button type="submit" size="lg">Kirim Pesan</Button>`
- **IconButton** — `icon`, `label` (aria-label, required), `variant?: 'ghost'(default)|'nav'|'danger'|'inverse'`, `iconSize?`, `filled?`. `<IconButton variant="danger" icon="delete" label="Hapus artikel" onClick={...} />`
- **BackLink** — Link props + children. `<BackLink to="/pawarta">Kembali ke Pawarta</BackLink>`
- **Icon** — `name`, `filled?`, `size?: 'md'(16px, default)|'lg'|'xl'|'none'`. `<Icon name="arrow_forward" />`

## Cards

- **Card** — `variant?: 'elevated'(default; bg-low, p-6, flex-col gap-3, h-full)|'action'(white, p-6, flex-col justify-between gap-4, h-full — document cards)|'outlined'(p-5 tile, flex-col gap-1, h-full — pengurus)|'muted'(bg-low border p-6, no layout)|'panel'(white border p-6, no layout — forms/CMS panes)`, `as?: ElementType` (default div; use `article`, `section`, `aside`, `form`). `<Card variant="action" as="article">…</Card>`
  - Featured opini = `<Card variant="muted" as="article" className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">`; contact info = `muted` + `flex flex-col gap-6`; contact form = `<Card as="form" variant="panel" className="md:col-span-7 flex flex-col gap-5">`; related sidebar = `muted` + `flex flex-col gap-5`.
- **CardInteractive** — Pawarta thumbnail card (link). Props: `to`, `image`, `imageAlt`, `title`, `meta?` (string => date paragraph, or ReactNode). `<CardInteractive to="/pawarta/slug" image={src} imageAlt="…" title="Judul" meta="28/10/2025" />`
- **CardInteractive2** — Opini essay card. Props: `category?`, `title`, `excerpt?`, `meta?` (use `<ArticleMeta/>`), `to`, `actionLabel?='Baca'`. `<CardInteractive2 category="Kelembagaan" title="…" excerpt="…" meta={<ArticleMeta author="X" date="10/10/2025"/>} to="/opini" />`
- **HighlightCard** — Home tile link: `to`, `eyebrow`, `title`, `description`, `actionLabel` (arrow icon appended). `<HighlightCard to="/pawarta" eyebrow="Pawarta Terkini" title="…" description="…" actionLabel="Lihat Pawarta" />`
- **RelatedLink** — article sidebar item: `to`, `title`, `image?`, `imageAlt?`, `meta?` (string => date), `divider?=true` (set false on the last). `<RelatedLink to="/pawarta/x" title="…" meta="27/10/2025" image={src} />`

## Forms

- **FormField** — `<label>` wrapper: `label`, children = control. `<FormField label="Nama Lengkap"><Input placeholder="…" /></FormField>`
- **Input** — native input props, `mono?` (date/code style). `<Input type="text" mono placeholder="28/10/2025" />`
- **Textarea** — native props, `rows` default 4. `<Textarea placeholder="…" />`
- **Select** — native select + `<option>` children. `<Select><option>Pawarta</option></Select>`
- **IconInput** — input with leading icon (`icon`, `wrapperClassName?`). `<FormField label="Alamat Email"><IconInput icon="mail" type="email" /></FormField>`
- **SearchInput** — compact search with search icon, wrapped in its own `<label>`. `<SearchInput placeholder="Cari judul artikel..." value={q} onChange={…} />`

## Small elements

- **Chip** — filter pill: `selected?`, `size?: 'sm'(CMS, borderless)|'md'(Literatur, bordered; default)`, button props. `<Chip selected onClick={…}>Semua</Chip>`
- **Badge** — `variant?: 'status'(soft pill, default)|'category'(gold uppercase pill)|'tag'(small rectangular)`. `<Badge variant="category">Pawarta</Badge>`
- **Toast** — navy banner `role="status"`: `open?=true`, `onClose?` (shows close button), children = message. `<Toast open={show} onClose={() => setShow(false)}>Artikel berhasil diperbarui.</Toast>`
- **CarouselIndicators** — `count`, `activeIndex`, `onSelect?(i)`; absolute bottom-center in a `relative` parent. `<CarouselIndicators count={4} activeIndex={i} onSelect={setI} />`
- **InfoItem** — contact row: `icon`, `label`, children (value), `tabular?`. `<InfoItem icon="mail" label="Email Resmi">sekretariat@…</InfoItem>`
- **Toolbar / ToolbarButton / ToolbarDivider** — rich text toolbar. `<Toolbar><ToolbarButton icon="format_bold" label="Tebal" onMouseDown={…} /><ToolbarDivider /></Toolbar>`. Wrap in `<div className="border border-light-outline-variant rounded-sm overflow-hidden flex flex-col">` with the editable `div` (`min-h-[260px] p-4 bg-light-surface text-light-on-surface font-body text-body-md leading-relaxed focus:outline-none focus:ring-1 focus:ring-inset focus:ring-brand-navy`).
- **Logo** (`variant?: 'portal'|'cms'`) and **LogoMark** (SVG emblem, size via className). **SocialLinks** — `hrefs?`, `only?: SocialNetwork[]`, `className?`.
- **cx(...parts)** — class-name joiner.

## Not built (absent from the reference)
Pagination and Breadcrumb do not appear in any of the 8 pages (article detail uses `BackLink`). Hero overlay/gradient markup, the CMS list row and the article-detail figure are page-specific and should be composed in pages from `Badge`, `ArticleMeta`, `IconButton`, `Typography`.
