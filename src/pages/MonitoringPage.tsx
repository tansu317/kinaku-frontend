import { Link } from 'react-router-dom'
import { Container } from '../components/ui/Container.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'

const checks = [
  {
    to: '/monitoring/gejala-neuropati',
    title: 'Cek Gejala Neuropati',
    body: 'Kuesioner 10 pertanyaan untuk memperkirakan tingkat risiko gejala neuropati.',
  },
  {
    to: '/monitoring/fungsi-kaki',
    title: 'Cek Fungsi Kaki',
    body: 'Penilaian mandiri kemampuan berdiri, berjalan, dan keseimbangan.',
  },
  {
    to: '/monitoring/sirkulasi',
    title: 'Cek Sirkulasi Mandiri',
    body: 'Enam pemeriksaan kaki yang diisi langsung. Hasilnya dapat diunduh sebagai PDF atau PNG.',
  },
]

export function MonitoringPage() {
  usePageMeta('Monitoring — Kinaku', 'Pemeriksaan gejala neuropati, fungsi kaki, dan sirkulasi secara mandiri.')

  return (
    <Container className="py-14">
      <h1 className="font-display text-4xl font-bold">Tes & Monitoring</h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted">
        Pemeriksaan ini membantu mengenali gejala lebih awal. Hasilnya bukan diagnosis medis.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {checks.map((check) => (
          <Link key={check.to} to={check.to} className="rounded-lg border border-line p-5 hover:border-primary">
            <h2 className="font-display text-xl font-bold">{check.title}</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{check.body}</p>
          </Link>
        ))}
      </div>
    </Container>
  )
}
