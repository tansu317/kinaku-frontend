import { Link } from 'react-router-dom'
import { Container } from '../components/ui/Container.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'

export function NotFoundPage() {
  usePageMeta('Halaman tidak ditemukan — Kinaku', 'Halaman Kinaku tidak ditemukan.')

  return (
    <Container className="py-20">
      <h1 className="font-display text-4xl font-bold">Halaman tidak ditemukan</h1>
      <Link to="/" className="mt-4 inline-block text-primary">Kembali ke beranda</Link>
    </Container>
  )
}
