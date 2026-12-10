import { Link } from 'react-router-dom'
import { Activity, ArrowRight, Footprints, HeartPulse, Info, type LucideIcon } from 'lucide-react'
import { Container } from '../components/ui/Container.tsx'
import { PageHero } from '../components/ui/PageHero.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'

type Check = {
  to: string
  title: string
  body: string
  icon: LucideIcon
  image: string
  tone: string
}

const checks: Check[] = [
  {
    to: '/monitoring/gejala-neuropati',
    title: 'Cek Gejala Neuropati',
    body: 'Kuesioner 10 pertanyaan untuk memperkirakan tingkat risiko gejala neuropati.',
    icon: Activity,
    image: '/brand/stretch.jpg',
    tone: 'from-sky-500 to-blue-600',
  },
  {
    to: '/monitoring/fungsi-kaki',
    title: 'Cek Fungsi Kaki',
    body: 'Penilaian mandiri kemampuan berdiri, berjalan, dan keseimbangan.',
    icon: Footprints,
    image: '/brand/foot-exercise.jpg',
    tone: 'from-emerald-500 to-green-700',
  },
  {
    to: '/monitoring/sirkulasi',
    title: 'Cek Sirkulasi Mandiri',
    body: 'Enam pemeriksaan kaki yang diisi langsung. Hasilnya dapat diunduh sebagai PDF atau PNG.',
    icon: HeartPulse,
    image: '/brand/feet-walk.jpg',
    tone: 'from-rose-500 to-orange-500',
  },
]

export function MonitoringPage() {
  usePageMeta('Monitoring — KINAKU', 'Pemeriksaan gejala neuropati, fungsi kaki, dan sirkulasi secara mandiri.')

  return (
    <>
      <PageHero
        kicker="Pantau Kesehatan Kaki"
        title="Tes & Monitoring"
        intro="Pemeriksaan ini membantu mengenali gejala lebih awal. Hasilnya bukan diagnosis medis."
        image="/brand/feet-walk.jpg"
        imagePosition="center 70%"
      />
      <Container className="relative py-14">
        <div className="grid gap-6 md:grid-cols-3">
          {checks.map((check) => (
            <Link
              key={check.to}
              to={check.to}
              className="card-lift group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm"
            >
              <div className="relative h-40 overflow-hidden">
                <img src={check.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className={`absolute inset-0 bg-gradient-to-t ${check.tone} opacity-60`} />
                <span className="absolute bottom-3 left-4 grid h-12 w-12 place-items-center rounded-xl bg-white text-primary shadow-md">
                  <check.icon size={24} />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-display text-xl font-bold">{check.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted">{check.body}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Mulai pemeriksaan <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-10 flex gap-3 rounded-2xl border border-sky-100 bg-sky-50 p-5 text-sm leading-6 text-sky-900">
          <Info size={20} className="mt-0.5 shrink-0" />
          Lakukan pemeriksaan secara berkala dan bawa hasilnya saat kontrol ke Puskesmas. Perawat akan membantu menindaklanjuti sesuai rekomendasi.
        </p>
      </Container>
    </>
  )
}
