import { Link, useParams } from 'react-router-dom'
import { ArrowRight, BookOpen, CircleCheck } from 'lucide-react'
import { educationPages } from '../constants/content.ts'
import { Container } from '../components/ui/Container.tsx'
import { PageHero } from '../components/ui/PageHero.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'

const heroImages: Record<string, string> = {
  'neuropati-perifer': '/brand/feet-walk.jpg',
  'gejala-dan-tanda-awal': '/brand/stretch.jpg',
  'pencegahan-dan-manajemen': '/brand/walk-field.jpg',
}

export function EducationPage() {
  const { slug = '' } = useParams()
  const page = educationPages.find((item) => item.slug === slug)

  usePageMeta(
    page ? `${page.title} — KINAKU` : 'Halaman tidak ditemukan — KINAKU',
    page?.summary ?? 'Halaman edukasi KINAKU.',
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

  const others = educationPages.filter((item) => item.slug !== page.slug)

  return (
    <>
      <PageHero kicker={page.kicker} title={page.title} intro={page.summary} image={heroImages[page.slug]} imagePosition="center 65%" />
      <Container className="grid gap-10 py-14 lg:grid-cols-[1fr_18rem]">
        <div className="space-y-5">
          {page.sections.map((section) => (
            <section key={section.heading} className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-3 font-display text-2xl font-bold">
                <CircleCheck size={24} className="shrink-0 text-primary" />
                {section.heading}
              </h2>
              <p className="mt-3 leading-7 text-muted">{section.body}</p>
            </section>
          ))}
        </div>
        <aside className="space-y-4">
          <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-sky-50 p-5">
            <p className="flex items-center gap-2 font-display font-bold">
              <BookOpen size={18} className="text-primary" /> Edukasi lainnya
            </p>
            <ul className="mt-3 space-y-2">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link to={`/edukasi/${item.slug}`} className="text-sm font-medium text-primary hover:underline">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Link
            to="/latihan-kaki"
            className="card-lift block overflow-hidden rounded-2xl border border-line bg-white shadow-sm"
          >
            <img src="/brand/foot-exercise.jpg" alt="" className="h-36 w-full object-cover" />
            <span className="flex items-center justify-between p-4 text-sm font-semibold text-primary">
              Coba latihan kaki <ArrowRight size={16} />
            </span>
          </Link>
        </aside>
      </Container>
    </>
  )
}
