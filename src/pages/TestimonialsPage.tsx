import { testimonials } from '../constants/content.ts'
import { Container } from '../components/ui/Container.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'

export function TestimonialsPage() {
  usePageMeta('Testimoni — Kinaku', 'Pengalaman pengguna program latihan Kinaku.')

  return (
    <Container className="py-14">
      <h1 className="font-display text-4xl font-bold">Testimoni</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {testimonials.map((item) => (
          <blockquote key={item.name} className="rounded-lg border border-line p-5">
            <p className="leading-7">“{item.quote}”</p>
            <footer className="mt-4 text-sm font-semibold">{item.name} · {item.role}</footer>
          </blockquote>
        ))}
      </div>
    </Container>
  )
}
