import { Container } from '../components/ui/Container.tsx'
import { SectionHeading } from '../components/ui/SectionHeading.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'

export function AboutPage() {
  usePageMeta(
    'Tentang Program — Kinaku',
    'Latar belakang program Kinaku untuk latihan otot dan pergelangan kaki pada neuropati perifer diabetes.',
  )

  return (
    <Container className="py-14">
      <SectionHeading
        kicker="Tentang Program"
        title="Latihan kaki untuk neuropati perifer diabetes"
        intro="Diabetes melitus dapat menimbulkan neuropati perifer diabetik, yaitu kerusakan saraf tepi yang sering mengenai kaki dan pergelangan kaki. Gangguan ini menurunkan fungsi gerak, mengganggu sensorik, dan menaikkan risiko luka."
      />
      <div className="mt-8 max-w-3xl space-y-4 text-base leading-7 text-muted">
        <p>
          Salah satu intervensi non-farmakologis yang dipakai dalam program ini adalah latihan otot dan pergelangan kaki secara rutin. Latihannya bertujuan memperkuat otot, menjaga fleksibilitas sendi, dan memperlancar sirkulasi ke ekstremitas bawah.
        </p>
        <p>
          Akses ke program latihan yang terstruktur sering terhambat bila pasien tidak rutin kontrol. Kinaku menyediakan panduan yang dapat dibuka kapan saja melalui peramban, disertai pemeriksaan gejala dan fungsi kaki secara mandiri.
        </p>
      </div>
    </Container>
  )
}
