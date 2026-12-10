import { Link } from 'react-router-dom'
import { ArrowRight, CirclePlay, Info } from 'lucide-react'
import { articles, exerciseSteps, exerciseVideoUrl, goals } from '../constants/content.ts'
import { Container } from '../components/ui/Container.tsx'
import { Reveal } from '../components/ui/Reveal.tsx'
import { SectionHeading } from '../components/ui/SectionHeading.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'

const exerciseArticle = articles.find((item) => item.slug === 'latihan-otot-dan-pergelangan-kaki')

function youtubeEmbed(url: string) {
  const match = url.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/)
  return match ? `https://www.youtube-nocookie.com/embed/${match[1]}?rel=0` : null
}

function ExerciseVideo() {
  const embed = exerciseVideoUrl ? youtubeEmbed(exerciseVideoUrl) : null

  if (embed) {
    return (
      <iframe
        src={embed}
        title="Video latihan otot dan pergelangan kaki"
        className="aspect-video w-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    )
  }

  if (exerciseVideoUrl) {
    return (
      <video controls preload="metadata" poster="/brand/video-poster.jpg" className="aspect-video w-full bg-black">
        <source src={exerciseVideoUrl} />
      </video>
    )
  }

  return (
    <div className="relative aspect-video w-full">
      <img src="/brand/video-poster.jpg" alt="Perawat KINAKU memandu latihan kaki" className="h-full w-full object-cover" />
      <div className="absolute inset-0 grid place-items-center bg-black/35 text-center text-white">
        <div>
          <CirclePlay size={72} className="mx-auto opacity-90" />
          <p className="mt-3 font-semibold">Video latihan sedang disiapkan</p>
        </div>
      </div>
    </div>
  )
}

export function LatihanKakiPage() {
  usePageMeta(
    'Latihan Kaki — KINAKU',
    'Program latihan online otot dan pergelangan kaki untuk membantu mengatasi gejala neuropati diabetes.',
  )

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <img src="/brand/hero.jpg" alt="" className="hero-photo absolute inset-0 h-full w-full object-cover opacity-55" />
        <Container className="relative py-24 text-center sm:py-32">
          <p className="text-sm font-semibold tracking-wide text-white/90">Latihan Otot dan Pergelangan Kaki</p>
          <h1 className="mx-auto mt-4 max-w-4xl font-display text-4xl font-bold leading-tight sm:text-6xl">
            Gerakan Kaki Sehat, Sirkulasi Lancar
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90">
            Program Latihan Online untuk Atasi Gejala Diabetes Neuropati
          </p>
          <a
            href="#video-latihan"
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            <CirclePlay size={18} /> Coba sekarang
          </a>
        </Container>
      </section>

      <section id="video-latihan" className="scroll-mt-20 bg-gradient-to-b from-emerald-50 to-white py-16">
        <Container>
          <div className="text-center">
            <p className="text-sm font-semibold text-accent">Video Edukasi</p>
            <h2 className="mx-auto mt-2 max-w-3xl font-display text-3xl font-bold sm:text-4xl">
              {exerciseArticle?.title ?? 'Latihan Otot & Pergelangan Kaki'}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-muted">{exerciseArticle?.excerpt}</p>
          </div>
          <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-3xl shadow-2xl ring-8 ring-white">
            <ExerciseVideo />
          </div>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Reveal>
          <Container className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div className="relative">
              <div className="absolute -right-4 -top-4 h-full w-full rounded-3xl bg-gradient-to-br from-amber-100 to-emerald-100" />
              <img
                src="/brand/foot-exercise.jpg"
                alt="Pasien melakukan latihan pergelangan kaki di rumah"
                className="relative aspect-square w-full rounded-3xl object-cover shadow-xl"
              />
            </div>
            <div>
              <SectionHeading kicker="Panduan Gerakan" title="Latihan sederhana di rumah" intro={exerciseArticle?.body} />
              <ol className="mt-8 space-y-4">
                {exerciseSteps.map((step, index) => (
                  <li key={step.title} className="card-lift flex gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-emerald-500 to-sky-500 font-display font-bold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold">{step.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-muted">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-6 flex gap-3 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                <Info size={20} className="mt-0.5 shrink-0" />
                Lakukan sesuai kemampuan. Hentikan latihan bila muncul nyeri yang tidak biasa, pusing, atau luka di kaki, lalu konsultasikan dengan perawat Puskesmas.
              </p>
            </div>
          </Container>
        </Reveal>
      </section>

      <section className="bg-surface-muted py-16">
        <Reveal>
          <Container>
            <SectionHeading kicker="Manfaat" title="Mengapa latihan kaki penting" />
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {goals.map((goal) => (
                <article key={goal.title} className="card-lift rounded-2xl border-t-4 border-primary bg-white p-6 shadow-sm">
                  <h3 className="font-display text-xl font-bold">{goal.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{goal.body}</p>
                </article>
              ))}
            </div>
            <Link
              to="/monitoring"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 hover:bg-primary-dark"
            >
              Pantau kondisi kaki Anda <ArrowRight size={16} />
            </Link>
          </Container>
        </Reveal>
      </section>
    </>
  )
}
