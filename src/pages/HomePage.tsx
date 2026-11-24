import { Link } from 'react-router-dom'
import { goals, testimonials, articles } from '../constants/content.ts'
import { Container } from '../components/ui/Container.tsx'
import { Reveal } from '../components/ui/Reveal.tsx'
import { SectionHeading } from '../components/ui/SectionHeading.tsx'
import { Button } from '../components/ui/Button.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'

export function HomePage() {
  usePageMeta(
    'Kinaku — Otot Kuat, Kaki Sehat',
    'Membantu penderita diabetes menjaga kesehatan kaki, mencegah luka, dan meningkatkan kualitas hidup melalui edukasi dan latihan fungsional.',
  )

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <img
          src="/brand/hero.jpg"
          alt=""
          className="hero-photo absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <Container className="relative py-24 text-center sm:py-32">
          <p className="text-sm font-semibold tracking-wide text-white/90">Latihan Otot dan Pergelangan Kaki</p>
          <h1 className="mx-auto mt-4 max-w-4xl font-display text-4xl font-bold leading-tight sm:text-6xl">
            Gerakan Kaki Sehat, Sirkulasi Lancar
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90">
            Program Latihan Online untuk Atasi Gejala Diabetes Neuropati
          </p>
          <Link to="/monitoring" className="mt-8 inline-block">
            <Button>Cek sekarang</Button>
          </Link>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Reveal>
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              kicker="Edukasi Neuropati"
              title="Solusi Digital Pencegahan dan Edukasi Neuropati Perifer"
              intro="Program ini dikembangkan sebagai platform berbasis website, sehingga dapat diakses secara luas, mudah, dan mandiri oleh penderita diabetes maupun masyarakat yang ingin mencegah risiko neuropati perifer."
            />
            <img src="/brand/signature.png" alt="Sri Sakinah" className="mt-6 h-16 w-auto" />
          </div>
          <img
            src="/brand/portrait.jpg"
            alt="Pengguna membuka Kinaku di ponsel"
            className="h-80 w-full rounded-lg object-cover shadow-sm"
          />
        </Container>
        </Reveal>
      </section>

      <section className="bg-surface-muted py-16">
        <Reveal>
        <Container>
          <SectionHeading kicker="Gerak Optimal" title="Tujuan utama kami" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {goals.map((goal) => (
              <article key={goal.title} className="rounded-lg border border-line bg-white p-5">
                <h3 className="font-display text-xl font-bold">{goal.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{goal.body}</p>
              </article>
            ))}
          </div>
        </Container>
        </Reveal>
      </section>

      <section className="py-16">
        <Reveal>
        <Container>
          <SectionHeading kicker="Cerita Sukses" title="Pengguna Kinaku" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {testimonials.map((item) => (
              <blockquote key={item.name} className="rounded-lg border border-line p-5">
                <p className="text-sm leading-6 text-ink">“{item.quote}”</p>
                <footer className="mt-4 text-sm font-semibold">
                  {item.name} <span className="font-normal text-muted">· {item.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </Container>
        </Reveal>
      </section>

      <section className="bg-surface-muted py-16">
        <Reveal>
        <Container>
          <div className="flex items-end justify-between gap-4">
            <SectionHeading title="Info terbaru" />
            <Link to="/artikel" className="text-sm font-semibold text-primary">
              Lihat semua
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {articles.slice(0, 3).map((article) => (
              <Link key={article.slug} to={`/artikel/${article.slug}`} className="rounded-lg border border-line bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-accent">{article.category}</p>
                <h3 className="mt-2 font-display text-lg font-bold">{article.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{article.excerpt}</p>
              </Link>
            ))}
          </div>
        </Container>
        </Reveal>
      </section>
    </>
  )
}
