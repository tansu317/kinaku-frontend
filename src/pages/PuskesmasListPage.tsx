import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { ArrowRight, ChartColumn, ClipboardCheck, Hospital, MapPin } from 'lucide-react'
import { Container } from '../components/ui/Container.tsx'
import { PageHero } from '../components/ui/PageHero.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { api } from '../services/api.ts'

type Facility = {
  id: number
  name: string
  slug: string
  code: string
  district: string | null
  description: string | null
  screening_count: number
  bands: Record<string, number>
}

type Directory = {
  summary: { puskesmas_count: number; screening_count: number; bands: Record<string, number> }
  items: Facility[]
}

function bandText(bands: Record<string, number>) {
  const entries = Object.entries(bands)
  if (entries.length === 0) {
    return 'Belum ada skrining'
  }
  return entries.map(([band, total]) => `${band} ${total}`).join(' · ')
}

export function PuskesmasListPage() {
  usePageMeta('Puskesmas — KINAKU dalam Angka', 'Agregasi pemantauan KINAKU pada 14 UPT Puskesmas.')
  const directory = useQuery({
    queryKey: ['puskesmas-directory'],
    queryFn: async () => (await api.get<{ data: Directory }>('/puskesmas')).data.data,
  })
  const summary = directory.data?.summary

  const stats = [
    { label: 'UPT Puskesmas', value: summary?.puskesmas_count ?? '…', icon: Hospital, tone: 'from-emerald-500 to-green-700' },
    { label: 'Total skrining', value: summary?.screening_count ?? '…', icon: ClipboardCheck, tone: 'from-sky-500 to-blue-600' },
  ]

  return (
    <>
      <PageHero
        kicker="Integrasi KINAKU dalam Angka"
        title="Puskesmas"
        intro="Ringkasan ini menggabungkan hasil skrining monitoring per UPT Puskesmas. Pilih satu puskesmas untuk melihat profil dan rincian angkanya. Nama pasien tidak ditampilkan di halaman umum."
        image="/brand/walk-field.jpg"
      />
      <Container className="py-14">
        <div className="-mt-24 grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <article key={stat.label} className="relative overflow-hidden rounded-2xl bg-white p-5 shadow-xl ring-1 ring-black/5">
              <span className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br text-white ${stat.tone}`}>
                <stat.icon size={22} />
              </span>
              <p className="mt-3 text-sm text-muted">{stat.label}</p>
              <p className="mt-1 font-display text-4xl font-bold">{stat.value}</p>
            </article>
          ))}
          <article className="relative overflow-hidden rounded-2xl bg-white p-5 shadow-xl ring-1 ring-black/5">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white">
              <ChartColumn size={22} />
            </span>
            <p className="mt-3 text-sm text-muted">Sebaran hasil</p>
            <p className="mt-2 text-sm font-medium leading-6">{summary ? bandText(summary.bands) : '…'}</p>
          </article>
        </div>
        {directory.isError ? <p className="mt-6 text-sm text-danger">Data puskesmas belum dapat dimuat.</p> : null}
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {directory.data?.items.map((facility) => (
            <li key={facility.id}>
              <Link
                to={`/puskesmas/${facility.slug}`}
                className="card-lift group flex items-center gap-4 rounded-2xl border border-line bg-white p-5 hover:border-primary/40"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-emerald-50 to-sky-50 text-primary ring-1 ring-emerald-100">
                  <Hospital size={26} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1 text-xs font-semibold text-accent">
                    {facility.code}
                    {facility.district ? (
                      <>
                        <MapPin size={12} className="ml-1" /> {facility.district}
                      </>
                    ) : null}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold">{facility.name}</h2>
                  <p className="mt-1 text-sm text-muted">{facility.screening_count} skrining · {bandText(facility.bands)}</p>
                </div>
                <ArrowRight size={18} className="shrink-0 text-primary transition group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </>
  )
}
