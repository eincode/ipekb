import { useParams } from 'react-router-dom'
import { ArticleMeta, BackLink, Badge, Button, Card, Container, Heading, RelatedLink, Text } from '../components/ui'
import { PAWARTA_ARTICLES } from '../data/pawarta'

export default function ArtikelDetailPage() {
  const { slug } = useParams()
  const article = PAWARTA_ARTICLES.find((a) => a.slug === slug)

  const related = PAWARTA_ARTICLES.filter((a) => a.slug !== slug)

  if (!article) {
    return (
      <Container className="py-10 flex flex-col gap-6">
        <div>
          <BackLink to="/pawarta">Kembali ke Pawarta</BackLink>
        </div>
        <Heading level="md" tone="navy">Artikel tidak ditemukan</Heading>
        <Text>Artikel yang Anda cari tidak tersedia atau telah dihapus.</Text>
      </Container>
    )
  }

  return (
    <Container className="py-10 flex flex-col gap-8">
      <div>
        <BackLink to="/pawarta">Kembali ke Pawarta</BackLink>
      </div>

      <div className={related.length > 0 ? 'grid grid-cols-1 lg:grid-cols-12 gap-10 items-start' : ''}>
      <article className={related.length > 0 ? 'lg:col-span-8 flex flex-col gap-6' : 'max-w-3xl flex flex-col gap-6'}>
        <header className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="category">Pawarta</Badge>
            <ArticleMeta inline date={article.date} location={article.location} />
          </div>

          <Heading level="lg" tone="navy">
            {article.title}
          </Heading>

          <div className="flex items-center justify-between pt-2 pb-4 border-b border-light-outline-variant">
            <span className="font-body text-body-md text-light-on-surface-variant">
              Oleh <strong className="text-light-on-surface">{article.author}</strong>
            </span>
            <Button variant="outline" size="xs" icon="share">
              Bagikan
            </Button>
          </div>
        </header>

        <figure className="flex flex-col gap-2">
          <div className="aspect-[16/10] rounded-md overflow-hidden bg-light-surface-container border border-light-outline-variant">
            <img src={article.image} alt={article.imageAlt} className="w-full h-full object-cover" />
          </div>
          <figcaption className="font-body text-body-md text-light-on-surface-variant">{article.caption}</figcaption>
        </figure>

        <div className="flex flex-col gap-5 max-w-prose">
          {article.paragraphs.map((p) => (
            <Text key={p} size="lg" tone="default">
              {p}
            </Text>
          ))}
        </div>
      </article>

      {related.length > 0 && (
        <Card variant="muted" as="aside" className="lg:col-span-4 flex flex-col gap-5">
          <Heading level="sm" tone="navy" className="pb-2 border-b border-light-outline-variant">
            Pawarta Terkait
          </Heading>
          <div className="flex flex-col gap-5">
            {related.map((a, i) => (
              <RelatedLink
                key={a.slug}
                to={`/pawarta/${a.slug}`}
                title={a.title}
                meta={a.date}
                image={a.image}
                imageAlt={a.imageAlt}
                divider={i < related.length - 1}
              />
            ))}
          </div>
        </Card>
      )}
      </div>
    </Container>
  )
}
