import { Container, PageTitle, CardInteractive } from '../components/ui'
import { getArticles } from '../lib/articles'

const ARTICLES = getArticles('Pawarta')

export default function PawartaPage() {
  return (
    <Container className="py-10 flex flex-col gap-10">
      <div>
        <PageTitle>PAWARTA IPeKB JAWA TENGAH</PageTitle>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-9 items-stretch">
        {ARTICLES.map((a) => (
          <CardInteractive
            key={a.slug}
            to={`/pawarta/${a.slug}`}
            image={a.image}
            imageAlt={a.imageAlt}
            title={a.title}
            meta={a.date}
          />
        ))}
      </div>
    </Container>
  )
}
