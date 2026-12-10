import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { Activity, ArrowRight, Footprints, Lightbulb } from 'lucide-react'
import { Container } from '../components/ui/Container.tsx'
import { PageHero } from '../components/ui/PageHero.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { api } from '../services/api.ts'

type RuleSet = {
  slug: string
  title: string
  rules: Array<{ band: string; body: string }>
}

const good = { border: 'border-emerald-500', badge: 'bg-emerald-50 text-emerald-700' }
const middle = { border: 'border-amber-500', badge: 'bg-amber-50 text-amber-700' }
const bad = { border: 'border-rose-500', badge: 'bg-rose-50 text-rose-700' }

const bandTones: Record<string, typeof good> = {
  rendah: good,
  baik: good,
  sedang: middle,
  cukup: middle,
  tinggi: bad,
  buruk: bad,
}

function toneFor(band: string) {
  return bandTones[band.toLowerCase()] ?? { border: 'border-sky-500', badge: 'bg-sky-50 text-sky-700' }
}

export function RecommendationGuidePage() {
  usePageMeta('Rekomendasi — KINAKU', 'Rekomendasi mengikuti hasil skrining monitoring KINAKU.')
  const rules = useQuery({
    queryKey: ['recommendation-rules'],
    queryFn: async () => (await api.get<{ data: RuleSet[] }>('/recommendation-rules')).data.data,
  })

  return (
    <>
      <PageHero
        kicker="Hasil Monitoring"
        title="Rekomendasi"
        intro="Setiap skrining gejala neuropati dan fungsi kaki menghasilkan pita hasil. Rekomendasi di bawah ini mengikuti pita tersebut dan ditujukan untuk ditindaklanjuti bersama tenaga kesehatan."
        image="/brand/stretch.jpg"
        imagePosition="center 40%"
      >
        <Link
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-primary shadow-lg hover:bg-emerald-50"
          to="/monitoring"
        >
          Mulai skrining <ArrowRight size={16} />
        </Link>
      </PageHero>
      <Container className="py-14">
        {rules.isError ? <p className="text-sm text-danger">Panduan belum dapat dimuat.</p> : null}
        <div className="space-y-12">
          {rules.data?.map((instrument, index) => {
            const Icon = index % 2 === 0 ? Activity : Footprints
            return (
              <section key={instrument.slug}>
                <h2 className="flex items-center gap-3 font-display text-2xl font-bold">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-sky-500 text-white">
                    <Icon size={22} />
                  </span>
                  {instrument.title}
                </h2>
                <div className="mt-5 grid gap-4 md:grid-cols-3">
                  {instrument.rules.map((rule) => (
                    <article key={rule.band} className={`card-lift rounded-2xl border-t-4 bg-white p-6 shadow-sm ring-1 ring-black/5 ${toneFor(rule.band).border}`}>
                      <span className={`inline-flex rounded-full px-3 py-1 font-display text-sm font-bold ${toneFor(rule.band).badge}`}>
                        {rule.band}
                      </span>
                      <p className="mt-4 flex gap-2 text-sm leading-6">
                        <Lightbulb size={18} className="mt-0.5 shrink-0 text-amber-500" />
                        {rule.body}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      </Container>
    </>
  )
}
