import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { Container } from '../components/ui/Container.tsx'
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
  usePageMeta('Puskesmas — Kinaku dalam Angka', 'Agregasi pemantauan Kinaku pada 14 UPT Puskesmas.')
  const directory = useQuery({
    queryKey: ['puskesmas-directory'],
    queryFn: async () => (await api.get<{ data: Directory }>('/puskesmas')).data.data,
  })
  const summary = directory.data?.summary

  return (
    <Container className="py-14">
      <p className="text-sm font-semibold text-accent">Integrasi Kinaku dalam Angka</p>
      <h1 className="mt-2 font-display text-4xl font-bold">Puskesmas</h1>
      <p className="mt-4 max-w-3xl leading-7 text-muted">
        Ringkasan ini menggabungkan hasil skrining monitoring per UPT Puskesmas. Pilih satu puskesmas untuk melihat profil dan rincian angkanya. Nama pasien tidak ditampilkan di halaman umum.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <article className="rounded-lg border border-line bg-surface-muted p-5">
          <p className="text-sm text-muted">UPT Puskesmas</p>
          <p className="mt-2 font-display text-4xl font-bold">{summary?.puskesmas_count ?? '…'}</p>
        </article>
        <article className="rounded-lg border border-line bg-surface-muted p-5">
          <p className="text-sm text-muted">Total skrining</p>
          <p className="mt-2 font-display text-4xl font-bold">{summary?.screening_count ?? '…'}</p>
        </article>
        <article className="rounded-lg border border-line bg-surface-muted p-5">
          <p className="text-sm text-muted">Sebaran hasil</p>
          <p className="mt-2 text-sm leading-6">{summary ? bandText(summary.bands) : '…'}</p>
        </article>
      </div>
      {directory.isError ? <p className="mt-6 text-sm text-danger">Data puskesmas belum dapat dimuat.</p> : null}
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {directory.data?.items.map((facility) => (
          <li key={facility.id}>
            <Link to={`/puskesmas/${facility.slug}`} className="block rounded-lg border border-line p-5 hover:border-primary">
              <p className="text-xs font-semibold text-accent">{facility.code}{facility.district ? ` · ${facility.district}` : ''}</p>
              <h2 className="mt-2 font-display text-2xl font-bold">{facility.name}</h2>
              <p className="mt-3 text-sm text-muted">{facility.screening_count} skrining · {bandText(facility.bands)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  )
}
