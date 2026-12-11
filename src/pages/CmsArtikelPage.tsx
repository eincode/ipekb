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
  Toolbar,
  ToolbarButton,
  ToolbarDivider,
  Input,
  Card,
  Mono,
  cx,
} from '../components/ui'
import { PAWARTA_ARTICLES } from '../data/pawarta'

type Category = 'Pawarta' | 'Opini'
type Status = 'Terbit' | 'Draf'
type Filter = 'Semua' | Category

interface Article {
  id: number
  title: string
  category: Category
  date: string
  status: Status
  content: string
}

interface FormState {
  title: string
  category: Category
  date: string
  status: Status
}

const DEFAULT_DATE = '28/10/2025'
const FILTERS: Filter[] = ['Semua', 'Pawarta', 'Opini']

const SEED: Article[] = [
  ...PAWARTA_ARTICLES.map((a, i) => ({
    id: i + 1,
    title: a.title,
    category: 'Pawarta' as const,
    date: a.date,
    status: 'Terbit' as const,
    content: a.paragraphs.map((p) => `<p>${p}</p>`).join(''),
  })),
]

const NEW_CONTENT = '<p>Tuliskan isi artikel di sini...</p>'

const RTE_ACTIONS: { cmd: string; val?: string; icon: string; label: string }[] = [
  { cmd: 'bold', icon: 'format_bold', label: 'Tebal' },
  { cmd: 'italic', icon: 'format_italic', label: 'Miring' },
  { cmd: 'underline', icon: 'format_underlined', label: 'Garis bawah' },
  { cmd: 'formatBlock', val: 'H3', icon: 'title', label: 'Subjudul' },
  { cmd: 'insertUnorderedList', icon: 'format_list_bulleted', label: 'Daftar poin' },
  { cmd: 'insertOrderedList', icon: 'format_list_numbered', label: 'Daftar bernomor' },
  { cmd: 'formatBlock', val: 'BLOCKQUOTE', icon: 'format_quote', label: 'Kutipan' },
  { cmd: 'removeFormat', icon: 'format_clear', label: 'Hapus format' },
]

function toForm(a: Article): FormState {
  return { title: a.title, category: a.category, date: a.date, status: a.status }
}

export default function CmsArtikelPage() {
  const [articles, setArticles] = useState<Article[]>(SEED)
  const [selectedId, setSelectedId] = useState<number | null>(SEED[0].id)
  const [filter, setFilter] = useState<Filter>('Semua')
  const [query, setQuery] = useState('')
  const [form, setForm] = useState<FormState>(toForm(SEED[0]))
  const [toast, setToast] = useState<string | null>(null)
  const editorRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editorRef.current) editorRef.current.innerHTML = SEED[0].content
  }, [])

  const q = query.trim().toLowerCase()
  const filtered = articles.filter(
    (a) => (filter === 'Semua' || a.category === filter) && (!q || a.title.toLowerCase().includes(q)),
  )

  const isNew = selectedId === null

  function setEditorHtml(html: string) {
    if (editorRef.current) editorRef.current.innerHTML = html
  }

  function loadArticle(a: Article) {
    setSelectedId(a.id)
    setForm(toForm(a))
    setEditorHtml(a.content)
  }

  function startNew() {
    setSelectedId(null)
    setForm({ title: '', category: 'Pawarta', date: DEFAULT_DATE, status: 'Terbit' })
    setEditorHtml(NEW_CONTENT)
    titleRef.current?.focus()
  }

  function save(statusOverride?: Status) {
    const title = form.title.trim()
    if (!title) {
      setToast('Judul artikel tidak boleh kosong.')
      return
    }
    const payload = {
      title,
      category: form.category,
      date: form.date.trim() || DEFAULT_DATE,
      status: statusOverride ?? form.status,
      content: editorRef.current?.innerHTML ?? '',
    }
    if (selectedId === null) {
      const id = articles.length ? Math.max(...articles.map((a) => a.id)) + 1 : 1
      const created: Article = { id, ...payload }
      setArticles([created, ...articles])
      loadArticle(created)
      setToast('Artikel baru berhasil ditambahkan.')
    } else {
      const updated: Article = { id: selectedId, ...payload }
      setArticles(articles.map((a) => (a.id === selectedId ? updated : a)))
      loadArticle(updated)
      setToast('Artikel berhasil diperbarui.')
    }
  }

  function remove(id: number) {
    const rest = articles.filter((a) => a.id !== id)
    setArticles(rest)
    setToast('Artikel telah dihapus.')
    if (rest.length > 0) loadArticle(rest[0])
    else startNew()
  }

  function exec(cmd: string, val?: string) {
    editorRef.current?.focus()
    document.execCommand(cmd, false, val)
  }

  const badgeLabel = isNew ? 'Baru' : form.status

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <Heading as="h1">Kelola Artikel Pawarta &amp; Opini</Heading>
          <Text>
            Tambah artikel baru, sunting naskah dengan editor teks kaya, atau hapus artikel yang tidak diperlukan.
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
                Belum ada artikel yang sesuai filter.
              </li>
            )}
            {filtered.map((a) => (
              <li
                key={a.id}
                className={cx(
                  'flex items-start justify-between gap-3 p-4 transition-colors duration-state-change',
                  a.id === selectedId
                    ? 'bg-light-surface-container'
                    : 'hover:bg-light-surface-container-low',
                )}
              >
                <button
                  type="button"
                  onClick={() => loadArticle(a)}
                  aria-current={a.id === selectedId}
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
                  onClick={() => remove(a.id)}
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
                placeholder={DEFAULT_DATE}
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

          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">Isi Artikel (Rich Text Editor)</span>
            <div className="border border-light-outline-variant rounded-sm overflow-hidden flex flex-col">
              <Toolbar>
                {RTE_ACTIONS.map((act, i) => (
                  <span key={act.label} className="contents">
                    {(i === 3 || i === 7) && <ToolbarDivider />}
                    <ToolbarButton
                      icon={act.icon}
                      label={act.label}
                      onMouseDown={(e) => {
                        e.preventDefault()
                        exec(act.cmd, act.val)
                      }}
                    />
                  </span>
                ))}
              </Toolbar>
              <div
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                role="textbox"
                aria-multiline="true"
                aria-label="Konten artikel"
                className="min-h-[260px] p-4 bg-light-surface text-light-on-surface font-body text-body-md leading-relaxed focus:outline-none focus:ring-1 focus:ring-inset focus:ring-brand-navy"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
            <Button
              variant="danger"
              icon="delete"
              disabled={isNew}
              onClick={() => selectedId !== null && remove(selectedId)}
            >
              Hapus Artikel
            </Button>
            <div className="flex items-center gap-3">
              <Button variant="neutral" onClick={() => save('Draf')}>
                Simpan Draf
              </Button>
              <Button icon="save" onClick={() => save()}>
                {isNew ? 'Terbitkan Artikel' : 'Perbarui Artikel'}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </>
  )
}
