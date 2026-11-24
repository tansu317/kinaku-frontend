import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { Container } from '../components/ui/Container.tsx'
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
    profile ? `${profile.name} — Kinaku` : 'Puskesmas — Kinaku',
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
    <Container className="py-14">
      <Link className="text-sm font-semibold text-primary" to="/puskesmas">Semua puskesmas</Link>
      <p className="mt-4 text-sm font-semibold text-accent">{profile.code}{profile.district ? ` · Kecamatan ${profile.district}` : ''}</p>
      <h1 className="mt-2 font-display text-4xl font-bold">{profile.name}</h1>
      <p className="mt-4 max-w-3xl leading-7 text-muted">{profile.description}</p>
      <div className="mt-8 rounded-lg border border-line bg-surface-muted p-5">
        <p className="text-sm text-muted">Kinaku dalam angka</p>
        <p className="mt-2 font-display text-4xl font-bold">{profile.screening_count}</p>
        <p className="mt-2 text-sm text-muted">
          {Object.keys(profile.bands).length === 0
            ? 'Belum ada skrining yang tertaut ke puskesmas ini.'
            : Object.entries(profile.bands).map(([band, total]) => `${band}: ${total}`).join(' · ')}
        </p>
      </div>
      <h2 className="mt-10 font-display text-2xl font-bold">Rincian per pemeriksaan</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {detail.data?.instruments.map((instrument) => (
          <article key={instrument.slug} className="rounded-lg border border-line p-5">
            <h3 className="font-display text-xl font-bold">{instrument.title}</h3>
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
  )
}
