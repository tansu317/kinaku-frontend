import { Link, useParams } from 'react-router-dom'
import { articles } from '../constants/content.ts'
import { Container } from '../components/ui/Container.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'

export function ArticleListPage() {
  usePageMeta('Artikel — Kinaku', 'Edukasi latihan kaki, gaya hidup, dan pencegahan neuropati perifer.')

  return (
    <Container className="py-14">
      <h1 className="font-display text-4xl font-bold">Artikel</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {articles.map((article) => (
          <Link key={article.slug} to={`/artikel/${article.slug}`} className="rounded-lg border border-line p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">{article.category}</p>
            <h2 className="mt-2 font-display text-2xl font-bold">{article.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{article.excerpt}</p>
          </Link>
        ))}
      </div>
    </Container>
  )
}

export function ArticlePage() {
  const { slug = '' } = useParams()
  const article = articles.find((item) => item.slug === slug)

  usePageMeta(
    article ? `${article.title} — Kinaku` : 'Artikel tidak ditemukan — Kinaku',
    article?.excerpt ?? 'Artikel Kinaku.',
  )

  if (!article) {
    return (
      <Container className="py-14">
        <h1 className="font-display text-3xl font-bold">Artikel tidak ditemukan</h1>
      </Container>
    )
  }

  return (
    <Container className="py-14">
      <p className="text-sm font-semibold text-accent">{article.category}</p>
      <h1 className="mt-2 max-w-3xl font-display text-4xl font-bold">{article.title}</h1>
      <p className="mt-6 max-w-3xl text-base leading-8 text-muted">{article.body}</p>
      <p className="mt-8 text-sm text-muted">
        Skrining mandiri tersedia di <Link className="text-primary" to="/monitoring">Monitoring</Link>.
      </p>
    </Container>
  )
}
