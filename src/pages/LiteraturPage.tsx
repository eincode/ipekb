import { useState } from 'react'
import { Button, Card, Chip, Container, Heading, Icon, Mono, PageTitle, Text, Title } from '../components/ui'
import { LITERATUR_CATEGORIES, fileExt, formatSize } from '../lib/literaturTypes'
import type { LiteraturCategory, LiteraturDoc } from '../lib/literaturTypes'

type Category = 'Semua' | LiteraturCategory
const CATEGORIES: Category[] = ['Semua', ...LITERATUR_CATEGORIES]

const DOCUMENTS: LiteraturDoc[] = Object.values(
  import.meta.glob<LiteraturDoc>('../content/literatur/*.json', { eager: true, import: 'default' }),
).sort((a, b) => Number(b.year) - Number(a.year) || a.title.localeCompare(b.title))

export default function LiteraturPage() {
  const [active, setActive] = useState<Category>('Semua')
  const visible = active === 'Semua' ? DOCUMENTS : DOCUMENTS.filter((d) => d.category === active)

  return (
    <Container className="py-10 flex flex-col gap-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <PageTitle>LITERATUR &amp; PUSTAKA</PageTitle>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter kategori">
          {CATEGORIES.map((c) => (
            <Chip key={c} selected={active === c} onClick={() => setActive(c)}>
              {c}
            </Chip>
          ))}
        </div>
      </div>

      {visible.length === 0 && (
        <Card variant="muted" className="flex flex-col items-center text-center gap-4 py-16 px-6">
          <span className="w-16 h-16 rounded-full bg-light-surface-container-high text-brand-navy flex items-center justify-center">
            <Icon name="folder_open" size="xl" aria-hidden />
          </span>
          <Heading as="h2" className="text-balance">
            {DOCUMENTS.length === 0 ? 'Belum Ada Dokumen' : 'Tidak Ada Dokumen di Kategori Ini'}
          </Heading>
          <Text className="max-w-md text-balance">
            {DOCUMENTS.length === 0
              ? 'Pedoman, modul, dan regulasi untuk anggota akan tersedia di sini. Silakan kembali lagi nanti.'
              : 'Belum ada dokumen pada kategori yang dipilih. Coba pilih kategori lain.'}
          </Text>
          {DOCUMENTS.length > 0 && (
            <Button variant="outline" onClick={() => setActive('Semua')}>
              Tampilkan Semua
            </Button>
          )}
        </Card>
      )}

      {visible.length > 0 && (
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {visible.map((d) => (
          <Card key={d.slug} variant="action" as="article">
            <header className="flex flex-col gap-2">
              <Mono>{`${fileExt(d.file).toUpperCase()} • ${formatSize(d.size)} • ${d.year}`}</Mono>
              <Title as="h2" size="lg" tone="default" className="text-balance">
                {d.title}
              </Title>
            </header>
            <Text size="md">{d.description}</Text>
            <footer className="pt-2">
              <Button to={d.file} download={d.fileName} reloadDocument icon="download" size="sm">
                Unduh Dokumen
              </Button>
            </footer>
          </Card>
        ))}
      </section>
      )}
    </Container>
  )
}
