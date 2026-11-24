import { useQuery } from '@tanstack/react-query'
import { api } from '../../services/api.ts'
import type { AssessmentResult, Puskesmas } from '../../types/models.ts'
import { useAuthStore } from '../../stores/authStore.ts'
import { usePageMeta } from '../../hooks/usePageMeta.ts'

export function DashboardPage() {
  usePageMeta('Dasbor — Kinaku', 'Dasbor admin Kinaku.')
  const user = useAuthStore((state) => state.user)
  const submissions = useQuery({
    queryKey: ['admin-submissions'],
    queryFn: async () => (await api.get<{ data: AssessmentResult[] }>('/admin/submissions')).data.data,
  })

  return (
    <section>
      <h1 className="font-display text-3xl font-bold">Dasbor</h1>
      <p className="mt-2 text-sm text-muted">
        {user?.role === 'super_admin' ? 'Super admin' : user?.puskesmas_name ?? 'Puskesmas'}
      </p>
      <div className="mt-6 rounded-lg border border-line bg-white p-5">
        <p className="text-sm text-muted">Skrining tersimpan</p>
        <p className="mt-2 font-display text-4xl font-bold">
          {submissions.isLoading ? '' : submissions.data?.length ?? 0}
        </p>
        {submissions.isError ? <p className="mt-2 text-sm text-danger">Data skrining belum dapat dimuat.</p> : null}
      </div>
    </section>
  )
}

export function ScreeningPage() {
  usePageMeta('Skrining — Kinaku', 'Hasil monitoring Kinaku.')
  const submissions = useQuery({
    queryKey: ['admin-submissions'],
    queryFn: async () => (await api.get<{ data: AssessmentResult[] }>('/admin/submissions')).data.data,
  })

  return (
    <section>
      <h1 className="font-display text-3xl font-bold">Skrining</h1>
      {submissions.isError ? <p className="mt-4 text-sm text-danger">Gagal memuat skrining.</p> : null}
      {submissions.data && submissions.data.length === 0 ? <p className="mt-4 text-sm text-muted">Belum ada hasil.</p> : null}
      {submissions.data && submissions.data.length > 0 ? (
        <div className="mt-4 overflow-x-auto rounded-lg border border-line bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-line text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Waktu</th>
                <th className="px-4 py-3 font-medium">Pemeriksaan</th>
                <th className="px-4 py-3 font-medium">Nama</th>
                <th className="px-4 py-3 font-medium">Hasil</th>
                <th className="px-4 py-3 font-medium">Rekomendasi</th>
              </tr>
            </thead>
            <tbody>
              {submissions.data.map((item) => (
                <tr key={item.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3">{item.created_at}</td>
                  <td className="px-4 py-3">{item.instrument}</td>
                  <td className="px-4 py-3">{item.patient_name ?? '—'}</td>
                  <td className="px-4 py-3">{item.band}</td>
                  <td className="px-4 py-3">{item.recommendation ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  )
}

export function RecommendationsPage() {
  usePageMeta('Rekomendasi — Kinaku', 'Rekomendasi berdasarkan hasil monitoring.')
  const submissions = useQuery({
    queryKey: ['admin-submissions'],
    queryFn: async () => (await api.get<{ data: AssessmentResult[] }>('/admin/submissions')).data.data,
  })
  const rows = (submissions.data ?? []).filter((item) => item.recommendation)

  return (
    <section>
      <h1 className="font-display text-3xl font-bold">Rekomendasi</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
        Rekomendasi dibuat dari hasil skrining monitoring. Aturan akhir masih menunggu konfirmasi klinis.
      </p>
      {!submissions.isLoading && rows.length === 0 ? <p className="mt-4 text-sm text-muted">Belum ada rekomendasi.</p> : null}
      <ul className="mt-4 space-y-3">
        {rows.map((item) => (
          <li key={item.id} className="rounded-lg border border-line bg-white p-4">
            <p className="text-sm font-semibold">{item.patient_name ?? 'Tanpa nama'} · {item.band}</p>
            <p className="mt-2 text-sm leading-6">{item.recommendation}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function PuskesmasPage() {
  usePageMeta('Puskesmas — Kinaku', 'Akun puskesmas Kinaku.')
  const user = useAuthStore((state) => state.user)
  const puskesmas = useQuery({
    queryKey: ['puskesmas'],
    queryFn: async () => (await api.get<{ data: Puskesmas[] }>('/admin/puskesmas')).data.data,
    enabled: user?.role === 'super_admin',
  })

  if (user?.role !== 'super_admin') {
    return <p className="text-sm text-muted">Halaman ini untuk super admin.</p>
  }

  return (
    <section>
      <h1 className="font-display text-3xl font-bold">Puskesmas</h1>
      <p className="mt-2 text-sm text-muted">14 UPT Puskesmas di Kabupaten Sidenreng Rappang.</p>
      {puskesmas.isError ? <p className="mt-4 text-sm text-danger">Gagal memuat puskesmas.</p> : null}
      <ul className="mt-4 divide-y divide-line rounded-lg border border-line bg-white">
        {puskesmas.data?.map((item) => (
          <li key={item.id} className="flex items-center justify-between px-4 py-3 text-sm">
            <span>{item.name}</span>
            <span className="text-muted">{item.code}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
