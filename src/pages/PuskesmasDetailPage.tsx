import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ClipboardCheck, Hospital } from 'lucide-react'
import { Container } from '../components/ui/Container.tsx'
import { PageHero } from '../components/ui/PageHero.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { api } from '../services/api.ts'

type Profile = {
  name: string
  slug: string
  code: string
  district: string | null
  address: string | null
  phone: string | null
  description: string | null
  screening_count: number
  bands: Record<string, number>
}

type InstrumentStat = {
  slug: string
  title: string
  screening_count: number
  bands: Record<string, number>
}

export function PuskesmasDetailPage() {
  const { slug = '' } = useParams()
  const detail = useQuery({
    queryKey: ['puskesmas', slug],
    queryFn: async () => (await api.get<{ data: { profile: Profile; instruments: InstrumentStat[] } }>(`/puskesmas/${slug}`)).data.data,
  })
  const profile = detail.data?.profile

  usePageMeta(
    profile ? `${profile.name} — KINAKU` : 'Puskesmas — KINAKU',
    profile?.description ?? 'Profil dan angka pemantauan puskesmas.',
  )

  if (detail.isLoading) {
    return null
  }

  if (!profile) {
    return (
      <Container className="py-14">
        <h1 className="font-display text-3xl font-bold">Puskesmas tidak ditemukan</h1>
        <Link className="mt-4 inline-block text-primary" to="/puskesmas">Kembali ke daftar</Link>
      </Container>
    )
  }

  return (
    <>
      <PageHero
        kicker={`${profile.code}${profile.district ? ` · Kecamatan ${profile.district}` : ''}`}
        title={profile.name}
        intro={profile.description}
        image="/brand/walk-field.jpg"
      />
      <Container className="py-14">
        <Link className="inline-flex items-center gap-1 text-sm font-semibold text-primary" to="/puskesmas">
          <ArrowLeft size={16} /> Semua puskesmas
        </Link>
        <div className="mt-6 flex items-center gap-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-sky-50 p-6 ring-1 ring-emerald-100">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white text-primary shadow">
            <Hospital size={28} />
          </span>
          <div>
            <p className="text-sm text-muted">KINAKU dalam angka</p>
            <p className="mt-1 font-display text-4xl font-bold">{profile.screening_count}</p>
            <p className="mt-1 text-sm text-muted">
              {Object.keys(profile.bands).length === 0
                ? 'Belum ada skrining yang tertaut ke puskesmas ini.'
                : Object.entries(profile.bands).map(([band, total]) => `${band}: ${total}`).join(' · ')}
            </p>
          </div>
        </div>
        <h2 className="mt-10 font-display text-2xl font-bold">Rincian per pemeriksaan</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {detail.data?.instruments.map((instrument) => (
            <article key={instrument.slug} className="card-lift rounded-2xl border border-line bg-white p-5 shadow-sm">
              <h3 className="flex items-center gap-2 font-display text-xl font-bold">
                <ClipboardCheck size={20} className="text-primary" /> {instrument.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{instrument.screening_count} skrining</p>
              <p className="mt-2 text-sm">
                {Object.keys(instrument.bands).length === 0
                  ? 'Belum ada data.'
                  : Object.entries(instrument.bands).map(([band, total]) => `${band} ${total}`).join(' · ')}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </>
  )
}
