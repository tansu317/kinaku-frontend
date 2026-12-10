import { BookOpen, Footprints, Stethoscope } from 'lucide-react'
import { kinakuDescription } from '../constants/content.ts'
import { Container } from '../components/ui/Container.tsx'
import { PageHero } from '../components/ui/PageHero.tsx'
import { SectionHeading } from '../components/ui/SectionHeading.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'

const highlights = [
  { icon: BookOpen, title: 'Edukasi', body: 'Materi neuropati perifer dan perawatan kaki yang dapat dibuka kapan saja.' },
  { icon: Footprints, title: 'Latihan', body: 'Latihan otot dan pergelangan kaki untuk sirkulasi dan kekuatan.' },
  { icon: Stethoscope, title: 'Pendampingan', body: 'Perawat Puskesmas memantau hasil skrining dan memberi arahan.' },
]

export function AboutPage() {
  usePageMeta(
    'Tentang Program — KINAKU',
    'Latar belakang program KINAKU untuk latihan otot dan pergelangan kaki pada neuropati perifer diabetes.',
  )

  return (
    <>
      <PageHero
        kicker="Tentang Program"
        title="Latar belakang Diabetes Perifer Neuropati"
        intro="Diabetes melitus dapat menimbulkan neuropati perifer diabetik, yaitu kerusakan saraf tepi yang sering mengenai kaki dan pergelangan kaki."
        image="/brand/feet-walk.jpg"
        imagePosition="center 70%"
      />
      <Container className="grid gap-12 py-14 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <SectionHeading
            kicker="KINAKU"
            title="Latihan kaki untuk neuropati perifer diabetes"
            intro="Gangguan saraf tepi menurunkan fungsi gerak, mengganggu sensorik, dan menaikkan risiko luka pada kaki."
          />
          <div className="mt-6 space-y-4 text-base leading-7 text-muted">
            <p>{kinakuDescription}</p>
            <p>
              Salah satu intervensi non-farmakologis yang dipakai dalam program ini adalah latihan otot dan pergelangan kaki secara rutin. Latihannya bertujuan memperkuat otot, menjaga fleksibilitas sendi, dan memperlancar sirkulasi ke ekstremitas bawah.
            </p>
            <p>
              Akses ke program latihan yang terstruktur sering terhambat bila pasien tidak rutin kontrol. KINAKU menyediakan panduan yang dapat dibuka kapan saja melalui peramban, disertai pemeriksaan gejala dan fungsi kaki secara mandiri.
            </p>
          </div>
        </div>
        <div className="space-y-4">
          <img src="/brand/stretch.jpg" alt="Pasien melakukan peregangan kaki" className="h-64 w-full rounded-3xl object-cover shadow-xl" />
          {highlights.map((item) => (
            <div key={item.title} className="card-lift flex gap-4 rounded-2xl border border-line bg-white p-4 shadow-sm">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-sky-500 text-white">
                <item.icon size={20} />
              </span>
              <div>
                <p className="font-display font-bold">{item.title}</p>
                <p className="text-sm leading-6 text-muted">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </>
  )
}
