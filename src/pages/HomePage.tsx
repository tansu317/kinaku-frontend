import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Footprints,
  HeartPulse,
  Headset,
  Leaf,
  Lightbulb,
  MessageSquareQuote,
  Quote,
  ShieldCheck,
  Stethoscope,
  Activity,
  type LucideIcon,
} from 'lucide-react'
import { goals, testimonials, articles, kinakuDescription, kinakuFullName } from '../constants/content.ts'
import { Container } from '../components/ui/Container.tsx'
import { Reveal } from '../components/ui/Reveal.tsx'
import { SectionHeading } from '../components/ui/SectionHeading.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'

type Feature = {
  to: string
  title: string
  body: string
  icon: LucideIcon
  tone: string
  iconTone: string
}

const features: Feature[] = [
  {
    to: '/edukasi/neuropati-perifer',
    title: 'Edukasi Kesehatan',
    body: 'Informasi lengkap tentang perawatan kaki diabetes',
    icon: BookOpen,
    tone: 'bg-sky-50 border-sky-100',
    iconTone: 'bg-sky-500',
  },
  {
    to: '/latihan-kaki',
    title: 'Latihan Kaki',
    body: 'Panduan latihan sederhana untuk menjaga sirkulasi dan kekuatan kaki',
    icon: Footprints,
    tone: 'bg-amber-50 border-amber-100',
    iconTone: 'bg-amber-500',
  },
  {
    to: '/monitoring',
    title: 'Monitoring',
    body: 'Catat dan pantau kondisi kaki Anda secara berkala',
    icon: ClipboardCheck,
    tone: 'bg-emerald-50 border-emerald-100',
    iconTone: 'bg-emerald-600',
  },
  {
    to: '/rekomendasi',
    title: 'Rekomendasi',
    body: 'Saran perawatan sesuai kondisi dan risiko Anda',
    icon: Lightbulb,
    tone: 'bg-violet-50 border-violet-100',
    iconTone: 'bg-violet-500',
  },
  {
    to: '/testimoni',
    title: 'Testimoni',
    body: 'Pengalaman pengguna dalam menggunakan KINAKU',
    icon: MessageSquareQuote,
    tone: 'bg-rose-50 border-rose-100',
    iconTone: 'bg-rose-500',
  },
  {
    to: '/kontak',
    title: 'Kontak',
    body: 'Konsultasi dan dukungan dengan perawat Puskesmas',
    icon: Headset,
    tone: 'bg-blue-50 border-blue-100',
    iconTone: 'bg-blue-600',
  },
]

const pillars = [
  { icon: BookOpen, title: 'Edukasi', body: 'Materi neuropati dan perawatan kaki yang mudah dipahami.' },
  { icon: Stethoscope, title: 'Pendampingan', body: 'Perawat Puskesmas membimbing perawatan diri pasien.' },
  { icon: Activity, title: 'Pemantauan', body: 'Skrining gejala, fungsi kaki, dan sirkulasi secara berkala.' },
]

const goalIcons = [Footprints, HeartPulse, ShieldCheck]

export function HomePage() {
  usePageMeta(
    `KINAKU — ${kinakuFullName}`,
    'Pendampingan digital oleh perawat Puskesmas untuk mencegah komplikasi kaki pada pasien Diabetes Melitus.',
  )

  return (
    <>
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-sky-50 via-white to-emerald-50">
        <div className="absolute inset-y-0 right-0 -z-10 w-full overflow-hidden lg:w-[62%]">
          <img
            src="/brand/home-hero.jpg"
            alt="Pasien diabetes berjalan pagi bersama untuk menjaga kesehatan kaki"
            className="hero-photo h-full w-full object-cover object-[60%_center]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#fff_0%,rgba(255,255,255,0.92)_22%,rgba(255,255,255,0.55)_42%,rgba(255,255,255,0)_65%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent" />
        </div>
        <span className="leaf-shape float-slow left-4 top-6 h-16 w-16 opacity-70" />
        <span className="leaf-shape float-slower bottom-40 left-[45%] hidden h-10 w-10 opacity-60 lg:block" />

        <Container className="relative pb-10 pt-14 sm:pt-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-sm font-semibold text-primary">
              <Leaf size={18} />
              Inovasi Keperawatan Digital Puskesmas
            </div>
            <h1 className="kinaku-gradient-text mt-3 font-display text-7xl font-black italic tracking-tight drop-shadow-sm sm:text-8xl lg:text-9xl">
              KINAKU
            </h1>
            <p className="mt-3 max-w-xl font-display text-2xl font-bold leading-snug text-[#0b3d7a] sm:text-3xl">
              {kinakuFullName}
            </p>
            <div className="mt-6 max-w-lg rounded-r-xl border-l-4 border-emerald-500 bg-white/80 px-5 py-4 shadow-sm backdrop-blur">
              <p className="font-medium italic leading-7 text-emerald-900">
                Pendampingan Digital oleh Perawat Puskesmas untuk Mencegah Komplikasi Kaki pada Pasien Diabetes Melitus.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/monitoring"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:bg-primary-dark"
              >
                Mulai Skrining <ArrowRight size={16} />
              </Link>
              <Link
                to="/latihan-kaki"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/30 bg-white/90 px-6 py-3 text-sm font-semibold text-primary transition hover:bg-white"
              >
                <Footprints size={16} /> Latihan Kaki
              </Link>
            </div>
          </div>

          <div className="float-slow absolute right-6 top-[19rem] hidden items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-xl lg:flex">
            <img src="/brand/kinaku-icon.png" alt="" className="h-14 w-auto" />
            <div>
              <p className="text-sm font-bold text-ink">Asuhan Kaki Diabetik</p>
              <p className="text-xs text-muted">Didampingi perawat Puskesmas</p>
            </div>
          </div>

          <ul className="relative mt-14 grid grid-cols-2 gap-3 rounded-3xl bg-white/80 p-3 shadow-xl ring-1 ring-black/5 backdrop-blur sm:grid-cols-3 lg:grid-cols-6">
            {features.map((feature) => (
              <li key={feature.title}>
                <Link
                  to={feature.to}
                  className={`card-lift flex h-full flex-col items-center rounded-2xl border p-4 text-center ${feature.tone}`}
                >
                  <span className={`grid h-12 w-12 place-items-center rounded-xl text-white shadow-md ${feature.iconTone}`}>
                    <feature.icon size={24} />
                  </span>
                  <span className="mt-3 font-display text-base font-bold leading-tight text-ink">{feature.title}</span>
                  <span className="mt-1.5 text-xs leading-5 text-muted">{feature.body}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-white py-20">
        <div className="pattern-dots absolute -right-10 top-10 h-64 w-64 rounded-full opacity-70" />
        <Reveal>
          <Container className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                kicker="Edukasi Neuropati"
                title="Solusi Digital Pencegahan dan Edukasi Neuropati Perifer"
                intro="Program ini dikembangkan sebagai platform berbasis website, sehingga dapat diakses secara luas, mudah, dan mandiri oleh penderita diabetes maupun masyarakat yang ingin mencegah risiko neuropati perifer."
              />
              <div className="mt-6 rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-sky-50 p-5">
                <p className="flex items-center gap-2 font-display text-lg font-bold text-primary-dark">
                  <img src="/brand/kinaku-icon.png" alt="" className="h-8 w-auto" />
                  Tentang KINAKU
                </p>
                <p className="mt-3 text-sm leading-7 text-ink/80">{kinakuDescription}</p>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {pillars.map((pillar) => (
                  <div key={pillar.title} className="rounded-xl border border-line bg-white p-4 shadow-sm">
                    <pillar.icon size={22} className="text-primary" />
                    <p className="mt-2 font-display font-bold">{pillar.title}</p>
                    <p className="mt-1 text-xs leading-5 text-muted">{pillar.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl bg-gradient-to-br from-emerald-200 to-sky-200" />
              <img
                src="/brand/portrait.jpg"
                alt="Pasangan lansia berlatih berjalan untuk kesehatan kaki"
                className="relative h-[28rem] w-full rounded-3xl object-cover shadow-xl"
              />
              <div className="float-slower absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-emerald-100 text-primary">
                  <HeartPulse size={22} />
                </span>
                <div>
                  <p className="text-sm font-bold">Nurse-led self-management</p>
                  <p className="text-xs text-muted">Perawatan diri dengan bimbingan perawat</p>
                </div>
              </div>
            </div>
          </Container>
        </Reveal>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-[#0f3d2a] to-[#14532d] py-20 text-white">
        <span className="leaf-shape float-slow right-10 top-10 h-24 w-24 opacity-40" />
        <Reveal>
          <Container>
            <p className="text-sm font-semibold text-emerald-300">Gerak Optimal</p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Tujuan utama kami</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {goals.map((goal, index) => {
                const Icon = goalIcons[index] ?? ShieldCheck
                return (
                  <article key={goal.title} className="card-lift rounded-2xl bg-white/10 p-6 ring-1 ring-white/15 backdrop-blur">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-400 text-[#0f3d2a]">
                      <Icon size={24} />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold">{goal.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/80">{goal.body}</p>
                  </article>
                )
              })}
            </div>
          </Container>
        </Reveal>
      </section>

      <section className="bg-gradient-to-b from-white to-emerald-50/60 py-20">
        <Reveal>
          <Container>
            <SectionHeading kicker="Cerita Sukses" title="Pengguna KINAKU" />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {testimonials.map((item) => (
                <blockquote key={item.name} className="card-lift relative rounded-2xl border border-line bg-white p-6 shadow-sm">
                  <Quote size={32} className="text-emerald-200" />
                  <p className="mt-2 text-sm leading-7 text-ink">{item.quote}</p>
                  <footer className="mt-5 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-emerald-500 to-sky-500 font-bold text-white">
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
        </Reveal>
      </section>

      <section className="bg-white py-20">
        <Reveal>
          <Container>
            <div className="flex items-end justify-between gap-4">
              <SectionHeading kicker="Artikel" title="Info terbaru" />
              <Link to="/artikel" className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Lihat semua <ArrowRight size={16} />
              </Link>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {articles.slice(0, 3).map((article) => (
                <Link
                  key={article.slug}
                  to={`/artikel/${article.slug}`}
                  className="card-lift group overflow-hidden rounded-2xl border border-line bg-white"
                >
                  {article.image ? (
                    <img src={article.image} alt="" className="h-44 w-full object-cover transition duration-500 group-hover:scale-105" />
                  ) : null}
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-accent">{article.category}</p>
                    <h3 className="mt-2 font-display text-lg font-bold">{article.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{article.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </Reveal>
      </section>
    </>
  )
}
