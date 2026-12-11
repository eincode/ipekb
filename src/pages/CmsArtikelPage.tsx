import { useEffect, useRef, useState } from 'react'
import {
  Badge,
  Button,
  Chip,
  Heading,
  IconButton,
  SearchInput,
  Select,
  Text,
  Title,
  Toast,
  ImageUpload,
  RichTextEditor,
  Input,
  Card,
  Mono,
  cx,
} from '../components/ui'
import type { Article, Category, Status } from '../lib/articleTypes'
import { cmsApi } from '../lib/cmsApi'

type Filter = 'Semua' | Category

interface FormState {
  title: string
  category: Category
  date: string
  status: Status
  location: string
  author: string
  caption: string
}

const FILTERS: Filter[] = ['Semua', 'Pawarta', 'Opini']
const PUBLISH_NOTE = 'Perubahan akan tampil di situs setelah proses build selesai (sekitar 1–2 menit).'

function today(): string {
  const d = new Date()
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`
}

function dateValue(d: string): number {
  const [dd, mm, yyyy] = d.split('/').map(Number)
  return new Date(yyyy, (mm || 1) - 1, dd || 1).getTime() || 0
}

const byNewest = (a: Article, b: Article) => dateValue(b.date) - dateValue(a.date)

function toForm(a: Article): FormState {
  return {
    title: a.title,
    category: a.category,
    date: a.date,
    status: a.status,
    location: a.location,
    author: a.author,
    caption: a.caption,
  }
}

const emptyForm = (): FormState => ({
  title: '',
  category: 'Pawarta',
  date: today(),
  status: 'Terbit',
  location: '',
  author: '',
  caption: '',
})

export default function CmsArtikelPage() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null)
  const [filter, setFilter] = useState<Filter>('Semua')
  const [query, setQuery] = useState('')
  const [form, setForm] = useState<FormState>(emptyForm())
  const [toast, setToast] = useState<string | null>(null)
  const [content, setContent] = useState('')
  const [image, setImage] = useState<string | undefined>(undefined)
  const titleRef = useRef<HTMLInputElement>(null)

  function loadArticle(a: Article) {
    setSelectedSlug(a.slug)
    setForm(toForm(a))
    setContent(a.content)
    setImage(a.image || undefined)
  }

  function startNew() {
    setSelectedSlug(null)
    setForm(emptyForm())
    setContent('')
    setImage(undefined)
    titleRef.current?.focus()
  }

  useEffect(() => {
    let cancelled = false
    cmsApi
      .list()
      .then((list) => {
        if (cancelled) return
        const sorted = list.sort(byNewest)
        setArticles(sorted)
        if (sorted.length) loadArticle(sorted[0])
      })
      .catch((e: Error) => !cancelled && setLoadError(e.message))
      .finally(() => !cancelled && setLoading(false))
    return () => {
      cancelled = true
    }
  }, [])

  const q = query.trim().toLowerCase()
  const filtered = articles.filter(
    (a) => (filter === 'Semua' || a.category === filter) && (!q || a.title.toLowerCase().includes(q)),
  )

  const isNew = selectedSlug === null
  const busy = loading || saving

  async function save() {
    const title = form.title.trim()
    if (!title) {
      setToast('Judul artikel tidak boleh kosong.')
      return
    }
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(form.date.trim())) {
      setToast('Tanggal harus berformat DD/MM/YYYY.')
      return
    }
    const payload = { ...form, title, date: form.date.trim(), content, image: image ?? '', imageAlt: '' }
    setSaving(true)
    try {
      const saved = selectedSlug === null ? await cmsApi.create(payload) : await cmsApi.update(selectedSlug, payload)
      setArticles((list) => [saved, ...list.filter((a) => a.slug !== saved.slug)].sort(byNewest))
      loadArticle(saved)
      setToast(`${selectedSlug === null ? 'Artikel baru berhasil ditambahkan.' : 'Artikel berhasil diperbarui.'} ${PUBLISH_NOTE}`)
    } catch (e) {
      setToast(`Gagal menyimpan: ${(e as Error).message}`)
    } finally {
      setSaving(false)
    }
  }

  async function remove(slug: string) {
    const target = articles.find((a) => a.slug === slug)
    if (!window.confirm(`Hapus artikel "${target?.title ?? ''}"? Tindakan ini tidak dapat dibatalkan dari CMS.`)) return
    setSaving(true)
    try {
      await cmsApi.remove(slug)
      const rest = articles.filter((a) => a.slug !== slug)
      setArticles(rest)
      setToast(`Artikel telah dihapus. ${PUBLISH_NOTE}`)
      if (selectedSlug === slug) {
        if (rest.length > 0) loadArticle(rest[0])
        else startNew()
      }
    } catch (e) {
      setToast(`Gagal menghapus: ${(e as Error).message}`)
    } finally {
      setSaving(false)
    }
  }

  const badgeLabel = isNew ? 'Baru' : form.status

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <Heading as="h1">Kelola Artikel Pawarta &amp; Opini</Heading>
          <Text>
            Tambah artikel baru, sunting naskah dengan editor teks kaya, atau hapus artikel yang tidak diperlukan. Setiap perubahan disimpan ke repositori dan diterbitkan otomatis.
          </Text>
        </div>
        <Button icon="add" onClick={startNew} className="shrink-0">
          Tambah Artikel
        </Button>
      </div>

      <Toast open={toast !== null} onClose={() => setToast(null)}>
        {toast}
      </Toast>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section
          aria-label="Daftar Artikel"
          className="lg:col-span-5 bg-light-surface border border-light-outline-variant rounded-md flex flex-col overflow-hidden"
        >
          <div className="p-4 border-b border-light-outline-variant flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <Title as="h2" className="text-brand-navy">
                Daftar Artikel (<span className="tabular-nums">{filtered.length}</span>)
              </Title>
              <div className="flex items-center gap-1.5">
                {FILTERS.map((f) => (
                  <Chip key={f} size="sm" selected={filter === f} onClick={() => setFilter(f)}>
                    {f}
                  </Chip>
                ))}
              </div>
            </div>
            <SearchInput
              placeholder="Cari judul artikel..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <ul className="divide-y divide-light-outline-variant max-h-[620px] overflow-y-auto">
            {filtered.length === 0 && (
              <li className="p-6 text-center text-body-md text-light-on-surface-variant">
                {loading ? 'Memuat artikel...' : loadError ? `Gagal memuat artikel: ${loadError}` : 'Belum ada artikel yang sesuai filter.'}
              </li>
            )}
            {filtered.map((a) => (
              <li
                key={a.slug}
                className={cx(
                  'flex items-start justify-between gap-3 p-4 transition-colors duration-state-change',
                  a.slug === selectedSlug
                    ? 'bg-light-surface-container'
                    : 'hover:bg-light-surface-container-low',
                )}
              >
                <button
                  type="button"
                  onClick={() => loadArticle(a)}
                  aria-current={a.slug === selectedSlug}
                  className="min-w-0 flex-1 flex flex-col gap-1.5 text-left cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Badge variant="tag">{a.category}</Badge>
                    <Mono className="text-light-on-surface-variant tabular-nums">{a.date}</Mono>
                    <span className="font-label text-label-md text-light-on-surface-variant">• {a.status}</span>
                  </span>
                  <span className="font-headline text-title-md text-light-on-surface line-clamp-2">
                    {a.title}
                  </span>
                </button>
                <IconButton
                  variant="danger"
                  icon="delete"
                  label="Hapus artikel"
                  disabled={busy}
                  onClick={() => remove(a.slug)}
                />
              </li>
            ))}
          </ul>
        </section>

        <Card
          as="section"
          variant="panel"
          aria-label="Editor Artikel"
          className="lg:col-span-7 flex flex-col gap-5"
        >
          <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
            <Title as="h2" size="lg" className="text-brand-navy">
              {isNew ? 'Tambah Artikel Baru' : 'Sunting Artikel'}
            </Title>
            <Badge>{badgeLabel}</Badge>
          </div>

          <label className="w-full flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">Judul Artikel</span>
            <Input
              ref={titleRef}
              type="text"
              placeholder="Masukkan judul artikel..."
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Kategori</span>
              <Select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as Category })}
              >
                <option value="Pawarta">Pawarta</option>
                <option value="Opini">Opini</option>
              </Select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Tanggal (DD/MM/YYYY)</span>
              <Input
                type="text"
                mono
                placeholder="DD/MM/YYYY"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Status</span>
              <Select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as Status })}
              >
                <option value="Terbit">Terbit</option>
                <option value="Draf">Draf</option>
              </Select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Penulis</span>
              <Input
                type="text"
                placeholder="Nama penulis atau bidang"
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Lokasi</span>
              <Input
                type="text"
                placeholder="Contoh: Semarang, Jawa Tengah"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
            </label>
          </div>

          <ImageUpload value={image} onChange={setImage} />

          {image && (
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Keterangan Gambar</span>
              <Input
                type="text"
                placeholder="Keterangan singkat di bawah gambar"
                value={form.caption}
                onChange={(e) => setForm({ ...form, caption: e.target.value })}
              />
            </label>
          )}

          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">Isi Artikel</span>
            <RichTextEditor value={content} onChange={setContent} />
          </div>

          <div className="pt-3 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
            <Button
              variant="danger"
              icon="delete"
              disabled={isNew || busy}
              onClick={() => selectedSlug !== null && remove(selectedSlug)}
            >
              Hapus Artikel
            </Button>
            <div className="flex items-center gap-3">
              <Button icon="save" onClick={save} disabled={busy}>
                {saving ? 'Menyimpan...' : isNew ? 'Simpan Artikel' : 'Perbarui Artikel'}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </>
  )
}
