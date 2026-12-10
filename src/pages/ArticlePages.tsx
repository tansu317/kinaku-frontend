import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CalendarDays, CirclePlay } from 'lucide-react'
import { articles } from '../constants/content.ts'
import { Container } from '../components/ui/Container.tsx'
import { PageHero } from '../components/ui/PageHero.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'

const exerciseSlug = 'latihan-otot-dan-pergelangan-kaki'

function formatDate(value: string | null) {
  if (!value) return null
  return new Date(value).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function ArticleListPage() {
  usePageMeta('Artikel — KINAKU', 'Edukasi latihan kaki, gaya hidup, dan pencegahan neuropati perifer.')

  return (
    <>
      <PageHero
        kicker="Edukasi"
        title="Artikel"
        intro="Bacaan singkat seputar latihan kaki, gaya hidup sehat, dan pencegahan neuropati perifer pada diabetes."
        image="/brand/walk-field.jpg"
      />
      <Container className="py-14">
        <div className="grid gap-6 md:grid-cols-2">
          {articles.map((article) => (
            <Link
              key={article.slug}
              to={article.slug === exerciseSlug ? '/latihan-kaki' : `/artikel/${article.slug}`}
              className="card-lift group overflow-hidden rounded-2xl border border-line bg-white shadow-sm"
            >
              {article.image ? (
                <div className="relative h-52 overflow-hidden">
                  <img src={article.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent shadow">
                    {article.category}
                  </span>
                  {article.slug === exerciseSlug ? (
                    <CirclePlay size={56} className="absolute inset-0 m-auto text-white drop-shadow-lg" />
                  ) : null}
                </div>
              ) : null}
              <div className="p-6">
                {formatDate(article.published_at) ? (
                  <p className="flex items-center gap-1.5 text-xs text-muted">
                    <CalendarDays size={14} /> {formatDate(article.published_at)}
                  </p>
                ) : null}
                <h2 className="mt-2 font-display text-2xl font-bold group-hover:text-primary">{article.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{article.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Baca selengkapnya <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </>
  )
}

export function ArticlePage() {
  const { slug = '' } = useParams()
  const article = articles.find((item) => item.slug === slug)

  usePageMeta(
    article ? `${article.title} — KINAKU` : 'Artikel tidak ditemukan — KINAKU',
    article?.excerpt ?? 'Artikel KINAKU.',
  )

  if (!article) {
    return (
      <Container className="py-14">
        <h1 className="font-display text-3xl font-bold">Artikel tidak ditemukan</h1>
      </Container>
    )
  }

  return (
    <>
      <PageHero kicker={article.category} title={article.title} intro={article.excerpt} image={article.image} />
      <Container className="py-14">
        <div className="mx-auto max-w-3xl">
          <Link to="/artikel" className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
            <ArrowLeft size={16} /> Semua artikel
          </Link>
          <p className="mt-6 text-base leading-8 text-ink/80 first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:text-primary">
            {article.body}
          </p>
          {article.slug === exerciseSlug ? (
            <Link
              to="/latihan-kaki"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark"
            >
              <CirclePlay size={18} /> Tonton video latihan
            </Link>
          ) : null}
          <div className="mt-10 rounded-2xl bg-gradient-to-r from-emerald-50 to-sky-50 p-6">
            <p className="font-display text-lg font-bold">Ingin mengetahui kondisi kaki Anda?</p>
            <p className="mt-1 text-sm text-muted">Skrining mandiri tersedia di menu Monitoring.</p>
            <Link className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary" to="/monitoring">
              Buka Monitoring <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </Container>
    </>
  )
}
