import {
  ArticleMeta,
  Button,
  Card,
  CardInteractive2,
  Container,
  Heading,
  Icon,
  Label,
  PageTitle,
  Text,
} from '../components/ui'
import { excerpt, getArticles } from '../lib/articles'

export default function OpiniPage() {
  const [featured, ...essays] = getArticles('Opini')

  return (
    <Container className="py-10 flex flex-col gap-10">
      <div>
        <PageTitle>OPINI &amp; GAGASAN IPeKB JAWA TENGAH</PageTitle>
      </div>

      {!featured && (
        <Card
          variant="muted"
          className="flex flex-col items-center text-center gap-4 py-16 px-6"
        >
          <span className="w-16 h-16 rounded-full bg-light-surface-container-high text-brand-navy flex items-center justify-center">
            <Icon name="edit_note" size="xl" aria-hidden />
          </span>
          <Heading as="h2" className="text-balance">
            Belum Ada Opini
          </Heading>
          <Text className="max-w-md text-balance">
            Opini dan gagasan dari para Penyuluh KB Jawa Tengah akan tampil di sini. Silakan kembali lagi nanti, atau baca kabar terbaru dari Pawarta.
          </Text>
          <Button to="/pawarta" trailingIcon="arrow_forward">
            Lihat Pawarta
          </Button>
        </Card>
      )}

      {featured && (
        <Card
          variant="muted"
          as="article"
          className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
        >
          <div className="md:col-span-6 aspect-[16/10] rounded-sm overflow-hidden bg-light-surface-container">
            {featured.image && (
              <img src={featured.image} alt={featured.imageAlt || featured.title} className="w-full h-full object-cover" />
            )}
          </div>
          <div className="md:col-span-6 flex flex-col gap-3">
            <Label upper tone="navy">
              Opini Utama
            </Label>
            <Heading as="h2" className="text-balance">
              {featured.title}
            </Heading>
            <Text>{excerpt(featured.content)}</Text>
            <div className="flex items-center justify-between pt-2">
              <ArticleMeta author={featured.author} date={featured.date} />
              <Button to={`/opini/${featured.slug}`}>Baca Artikel</Button>
            </div>
          </div>
        </Card>
      )}

      {essays.length > 0 && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {essays.map((e) => (
            <CardInteractive2
              key={e.slug}
              category={e.category}
              title={e.title}
              excerpt={excerpt(e.content)}
              meta={<ArticleMeta author={e.author} date={e.date} />}
              to={`/opini/${e.slug}`}
            />
          ))}
        </section>
      )}
    </Container>
  )
}
