import { useParams } from 'react-router-dom'
import { ArticleMeta, BackLink, Badge, Button, Card, Container, Heading, RelatedLink, Text } from '../components/ui'
import type { Category } from '../lib/articleTypes'
import { getArticle, getArticles, sanitize } from '../lib/articles'

export default function ArtikelDetailPage({ category = 'Pawarta' }: { category?: Category }) {
  const { slug } = useParams()
  const article = getArticle(category, slug)
  const base = category === 'Pawarta' ? '/pawarta' : '/opini'

  const related = getArticles(category).filter((a) => a.slug !== slug).slice(0, 5)

  if (!article) {
    return (
      <Container className="py-10 flex flex-col gap-6">
        <div>
          <BackLink to={base}>Kembali ke {category}</BackLink>
        </div>
        <Heading level="md" tone="navy">Artikel tidak ditemukan</Heading>
        <Text>Artikel yang Anda cari tidak tersedia atau telah dihapus.</Text>
      </Container>
    )
  }

  return (
    <Container className="py-10 flex flex-col gap-8">
      <div>
        <BackLink to={base}>Kembali ke {category}</BackLink>
      </div>

      <div className={related.length > 0 ? 'grid grid-cols-1 lg:grid-cols-12 gap-10 items-start' : ''}>
      <article className={related.length > 0 ? 'lg:col-span-8 flex flex-col gap-6' : 'max-w-3xl flex flex-col gap-6'}>
        <header className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="category">{category}</Badge>
            <ArticleMeta inline date={article.date} location={article.location || undefined} />
          </div>

          <Heading level="lg" tone="navy">
            {article.title}
          </Heading>

          <div className="flex items-center justify-between pt-2 pb-4 border-b border-light-outline-variant">
            <span className="font-body text-body-md text-light-on-surface-variant">
              {article.author && (
                <>
                  Oleh <strong className="text-light-on-surface">{article.author}</strong>
                </>
              )}
            </span>
            <Button variant="outline" size="xs" icon="share">
              Bagikan
            </Button>
          </div>
        </header>

        {article.image && (
          <figure className="flex flex-col gap-2">
            <div className="aspect-[16/10] rounded-md overflow-hidden bg-light-surface-container border border-light-outline-variant">
              <img src={article.image} alt={article.imageAlt || article.title} className="w-full h-full object-cover" />
            </div>
            {article.caption && (
              <figcaption className="font-body text-body-md text-light-on-surface-variant">{article.caption}</figcaption>
            )}
          </figure>
        )}

        <div
          className="rte-content font-body text-body-lg text-light-on-surface max-w-prose"
          dangerouslySetInnerHTML={{ __html: sanitize(article.content) }}
        />
      </article>

      {related.length > 0 && (
        <Card variant="muted" as="aside" className="lg:col-span-4 flex flex-col gap-5">
          <Heading level="sm" tone="navy" className="pb-2 border-b border-light-outline-variant">
            {category} Terkait
          </Heading>
          <div className="flex flex-col gap-5">
            {related.map((a, i) => (
              <RelatedLink
                key={a.slug}
                to={`${base}/${a.slug}`}
                title={a.title}
                meta={a.date}
                image={a.image}
                imageAlt={a.imageAlt || a.title}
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
