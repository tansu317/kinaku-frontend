import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { Container } from '../components/ui/Container.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { api } from '../services/api.ts'

type RuleSet = {
  slug: string
  title: string
  rules: Array<{ band: string; body: string }>
}

export function RecommendationGuidePage() {
  usePageMeta('Rekomendasi — Kinaku', 'Rekomendasi mengikuti hasil skrining monitoring Kinaku.')
  const rules = useQuery({
    queryKey: ['recommendation-rules'],
    queryFn: async () => (await api.get<{ data: RuleSet[] }>('/recommendation-rules')).data.data,
  })

  return (
    <Container className="py-14">
      <p className="text-sm font-semibold text-accent">Hasil monitoring</p>
      <h1 className="mt-2 font-display text-4xl font-bold">Rekomendasi</h1>
      <p className="mt-4 max-w-3xl leading-7 text-muted">
        Setiap skrining gejala neuropati dan fungsi kaki menghasilkan pita hasil. Rekomendasi di bawah ini mengikuti pita tersebut dan ditujukan untuk ditindaklanjuti bersama tenaga kesehatan.
      </p>
      <Link className="mt-4 inline-block text-sm font-semibold text-primary" to="/monitoring">Mulai skrining</Link>
      {rules.isError ? <p className="mt-6 text-sm text-danger">Panduan belum dapat dimuat.</p> : null}
      <div className="mt-8 space-y-8">
        {rules.data?.map((instrument) => (
          <section key={instrument.slug}>
            <h2 className="font-display text-2xl font-bold">{instrument.title}</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {instrument.rules.map((rule) => (
                <article key={rule.band} className="rounded-lg border border-line p-5">
                  <h3 className="font-display text-xl font-bold text-primary">{rule.band}</h3>
                  <p className="mt-3 text-sm leading-6">{rule.body}</p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Container>
  )
}
