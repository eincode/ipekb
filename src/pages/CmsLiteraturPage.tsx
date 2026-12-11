import { useEffect, useRef, useState } from 'react'
import {
  Badge,
  Button,
  Card,
  FileUpload,
  Heading,
  IconButton,
  Input,
  Mono,
  Select,
  Text,
  Textarea,
  Title,
  Toast,
  cx,
} from '../components/ui'
import type { FileUploadValue } from '../components/ui'
import { literaturApi } from '../lib/cmsApi'
import { LITERATUR_CATEGORIES, LITERATUR_EXTENSIONS, LITERATUR_MAX_MB, fileExt, formatSize } from '../lib/literaturTypes'
import type { LiteraturCategory, LiteraturDoc } from '../lib/literaturTypes'

const PUBLISH_NOTE = 'Perubahan akan tampil di situs setelah proses build selesai (sekitar 1–2 menit).'

interface FormState {
  title: string
  category: LiteraturCategory
  year: string
  description: string
}

const emptyForm = (): FormState => ({
  title: '',
  category: LITERATUR_CATEGORIES[0],
  year: String(new Date().getFullYear()),
  description: '',
})

const toForm = (d: LiteraturDoc): FormState => ({
  title: d.title,
  category: d.category,
  year: d.year,
  description: d.description,
})

const byNewest = (a: LiteraturDoc, b: LiteraturDoc) => Number(b.year) - Number(a.year) || a.title.localeCompare(b.title)

export default function CmsLiteraturPage() {
  const [docs, setDocs] = useState<LiteraturDoc[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm())
  const [upload, setUpload] = useState<FileUploadValue | undefined>(undefined)
  const [toast, setToast] = useState<string | null>(null)
  const titleRef = useRef<HTMLInputElement>(null)

  const selected = docs.find((d) => d.slug === selectedSlug)
  const isNew = selectedSlug === null
  const busy = loading || saving

  function loadDoc(d: LiteraturDoc) {
    setSelectedSlug(d.slug)
    setForm(toForm(d))
    setUpload(undefined)
  }

  function startNew() {
    setSelectedSlug(null)
    setForm(emptyForm())
    setUpload(undefined)
    titleRef.current?.focus()
  }

  useEffect(() => {
    let cancelled = false
    literaturApi
      .list()
      .then((list) => {
        if (cancelled) return
        const sorted = list.sort(byNewest)
        setDocs(sorted)
        if (sorted.length) loadDoc(sorted[0])
      })
      .catch((e: Error) => !cancelled && setLoadError(e.message))
      .finally(() => !cancelled && setLoading(false))
    return () => {
      cancelled = true
    }
  }, [])

  async function save() {
    const title = form.title.trim()
    if (!title) return setToast('Judul dokumen tidak boleh kosong.')
    if (!/^\d{4}$/.test(form.year.trim())) return setToast('Tahun harus 4 digit, contoh 2026.')
    if (isNew && !upload) return setToast('Pilih file dokumen terlebih dahulu.')

    const payload = {
      ...form,
      title,
      year: form.year.trim(),
      file: upload?.dataUrl ?? '',
      fileName: upload?.name ?? selected?.fileName ?? '',
    }
    setSaving(true)
    try {
      const saved = selectedSlug === null ? await literaturApi.create(payload) : await literaturApi.update(selectedSlug, payload)
      setDocs((list) => [saved, ...list.filter((d) => d.slug !== saved.slug)].sort(byNewest))
      loadDoc(saved)
      setToast(`${isNew ? 'Dokumen berhasil ditambahkan.' : 'Dokumen berhasil diperbarui.'} ${PUBLISH_NOTE}`)
    } catch (e) {
      setToast(`Gagal menyimpan: ${(e as Error).message}`)
    } finally {
      setSaving(false)
    }
  }

  async function remove(slug: string) {
    const target = docs.find((d) => d.slug === slug)
    if (!window.confirm(`Hapus dokumen "${target?.title ?? ''}"? Tindakan ini tidak dapat dibatalkan dari CMS.`)) return
    setSaving(true)
    try {
      await literaturApi.remove(slug)
      const rest = docs.filter((d) => d.slug !== slug)
      setDocs(rest)
      setToast(`Dokumen telah dihapus. ${PUBLISH_NOTE}`)
      if (selectedSlug === slug) {
        if (rest.length > 0) loadDoc(rest[0])
        else startNew()
      }
    } catch (e) {
      setToast(`Gagal menghapus: ${(e as Error).message}`)
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <Heading as="h1">Kelola Literatur &amp; Pustaka</Heading>
          <Text>
            Unggah pedoman, modul, dan regulasi untuk diunduh anggota. Setiap perubahan disimpan ke repositori dan diterbitkan otomatis.
          </Text>
        </div>
        <Button icon="add" onClick={startNew} className="shrink-0">
          Tambah Dokumen
        </Button>
      </div>

      <Toast open={toast !== null} onClose={() => setToast(null)}>
        {toast}
      </Toast>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section
          aria-label="Daftar Dokumen"
          className="lg:col-span-5 bg-light-surface border border-light-outline-variant rounded-md flex flex-col overflow-hidden"
        >
          <div className="p-4 border-b border-light-outline-variant">
            <Title as="h2" className="text-brand-navy">
              Daftar Dokumen (<span className="tabular-nums">{docs.length}</span>)
            </Title>
          </div>
          <ul className="divide-y divide-light-outline-variant max-h-[620px] overflow-y-auto">
            {docs.length === 0 && (
              <li className="p-6 text-center text-body-md text-light-on-surface-variant">
                {loading ? 'Memuat dokumen...' : loadError ? `Gagal memuat dokumen: ${loadError}` : 'Belum ada dokumen.'}
              </li>
            )}
            {docs.map((d) => (
              <li
                key={d.slug}
                className={cx(
                  'flex items-start justify-between gap-3 p-4 transition-colors duration-state-change',
                  d.slug === selectedSlug ? 'bg-light-surface-container' : 'hover:bg-light-surface-container-low',
                )}
              >
                <button
                  type="button"
                  onClick={() => loadDoc(d)}
                  aria-current={d.slug === selectedSlug}
                  className="min-w-0 flex-1 flex flex-col gap-1.5 text-left cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Badge variant="tag">{d.category}</Badge>
                    <Mono className="text-light-on-surface-variant tabular-nums">
                      {fileExt(d.file).toUpperCase()} • {formatSize(d.size)} • {d.year}
                    </Mono>
                  </span>
                  <span className="font-headline text-title-md text-light-on-surface line-clamp-2">{d.title}</span>
                </button>
                <IconButton
                  variant="danger"
                  icon="delete"
                  label="Hapus dokumen"
                  disabled={busy}
                  onClick={() => remove(d.slug)}
                />
              </li>
            ))}
          </ul>
        </section>

        <Card as="section" variant="panel" aria-label="Editor Dokumen" className="lg:col-span-7 flex flex-col gap-5">
          <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
            <Title as="h2" size="lg" className="text-brand-navy">
              {isNew ? 'Tambah Dokumen Baru' : 'Sunting Dokumen'}
            </Title>
            {isNew && <Badge>Baru</Badge>}
          </div>

          <label className="w-full flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">Judul Dokumen</span>
            <Input
              ref={titleRef}
              type="text"
              placeholder="Masukkan judul dokumen..."
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Kategori</span>
              <Select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as LiteraturCategory })}
              >
                {LITERATUR_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Tahun</span>
              <Input
                type="text"
                mono
                inputMode="numeric"
                maxLength={4}
                placeholder="2026"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">Deskripsi Singkat</span>
            <Textarea
              placeholder="Ringkasan isi dokumen..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </label>

          <FileUpload
            value={upload}
            currentName={selected?.fileName}
            onChange={setUpload}
            extensions={LITERATUR_EXTENSIONS}
            maxSizeMB={LITERATUR_MAX_MB}
          />

          <div className="pt-3 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
            <Button
              variant="danger"
              icon="delete"
              disabled={isNew || busy}
              onClick={() => selectedSlug !== null && remove(selectedSlug)}
            >
              Hapus Dokumen
            </Button>
            <Button icon="save" onClick={save} disabled={busy}>
              {saving ? 'Menyimpan...' : isNew ? 'Simpan Dokumen' : 'Perbarui Dokumen'}
            </Button>
          </div>
        </Card>
      </div>
    </>
  )
}
