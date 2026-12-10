import { Quote } from 'lucide-react'
import { testimonials } from '../constants/content.ts'
import { Container } from '../components/ui/Container.tsx'
import { PageHero } from '../components/ui/PageHero.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'

export function TestimonialsPage() {
  usePageMeta('Testimoni — KINAKU', 'Pengalaman pengguna program latihan KINAKU.')

  return (
    <>
      <PageHero
        kicker="Cerita Sukses"
        title="Testimoni"
        intro="Pengalaman pengguna dalam menggunakan KINAKU untuk menjaga kesehatan kaki."
        image="/brand/portrait.jpg"
      />
      <Container className="py-14">
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="card-lift rounded-2xl border border-line bg-white p-6 shadow-sm">
              <Quote size={36} className="text-emerald-200" />
              <p className="mt-2 leading-7">{item.quote}</p>
              <footer className="mt-5 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-emerald-500 to-sky-500 font-bold text-white">
                  {item.name.charAt(0)}
                </span>
                <span className="text-sm font-semibold">
                  {item.name}
                  <span className="block font-normal text-muted">{item.role}</span>
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </Container>
    </>
  )
}
