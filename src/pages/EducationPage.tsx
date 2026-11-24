import { Link, useParams } from 'react-router-dom'
import { educationPages } from '../constants/content.ts'
import { Container } from '../components/ui/Container.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'

export function EducationPage() {
  const { slug = '' } = useParams()
  const page = educationPages.find((item) => item.slug === slug)

  usePageMeta(
    page ? `${page.title} — Kinaku` : 'Halaman tidak ditemukan — Kinaku',
    page?.summary ?? 'Halaman edukasi Kinaku.',
  )

  if (!page) {
    return (
      <Container className="py-14">
        <h1 className="font-display text-3xl font-bold">Halaman tidak ditemukan</h1>
        <Link to="/artikel" className="mt-4 inline-block text-primary">
          Kembali ke artikel
        </Link>
      </Container>
    )
  }

  return (
    <Container className="py-14">
      <p className="text-sm font-semibold text-accent">{page.kicker}</p>
      <h1 className="mt-2 max-w-3xl font-display text-4xl font-bold">{page.title}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">{page.summary}</p>
      <div className="mt-10 max-w-3xl space-y-8">
        {page.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-2xl font-bold">{section.heading}</h2>
            <p className="mt-3 leading-7 text-muted">{section.body}</p>
          </section>
        ))}
      </div>
    </Container>
  )
}
