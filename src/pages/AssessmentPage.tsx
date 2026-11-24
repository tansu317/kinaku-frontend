import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { footQuestions, neuropathyQuestions } from '../constants/content.ts'
import { Button } from '../components/ui/Button.tsx'
import { Container } from '../components/ui/Container.tsx'
import { TextField } from '../components/ui/TextField.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { api } from '../services/api.ts'
import { useAuthStore } from '../stores/authStore.ts'

type LocalResult = {
  yesCount: number
  band: string
  explanation: string
}

const instruments = {
  'gejala-neuropati': {
    title: 'Penilaian Risiko Neuropati',
    description: 'Jawab ya atau tidak sesuai kondisi kaki Anda saat ini.',
    questions: neuropathyQuestions,
  },
  'fungsi-kaki': {
    title: 'Penilaian Fungsi Kaki',
    description: 'Jawab ya atau tidak sesuai kemampuan gerak Anda saat ini.',
    questions: footQuestions,
  },
}

function score(slug: string, yesCount: number): LocalResult {
  if (slug === 'gejala-neuropati') {
    if (yesCount <= 2) {
      return { yesCount, band: 'Rendah', explanation: 'Tetap pertahankan gaya hidup sehat dan ulangi pemeriksaan sesuai anjuran tenaga kesehatan.' }
    }
    if (yesCount <= 5) {
      return { yesCount, band: 'Sedang', explanation: 'Disarankan berkonsultasi dengan dokter untuk evaluasi lebih lanjut.' }
    }
    return { yesCount, band: 'Tinggi', explanation: 'Sangat disarankan segera berkonsultasi dengan dokter untuk diagnosis dan penanganan.' }
  }

  if (yesCount <= 2) {
    return { yesCount, band: 'Buruk', explanation: 'Konsultasikan ke tenaga kesehatan dan ikuti latihan rehabilitatif seperti program Kinaku.' }
  }
  if (yesCount >= 5 && yesCount <= 7) {
    return { yesCount, band: 'Cukup', explanation: 'Butuh peningkatan latihan dan pemantauan gejala.' }
  }
  return { yesCount, band: 'Baik', explanation: 'Pertahankan gaya hidup aktif dan lanjutkan latihan. Skor 3–4 saat ini mengikuti alat lama dan masuk kelompok ini sampai skala dikonfirmasi.' }
}

export function AssessmentPage() {
  const { slug = '' } = useParams()
  const instrument = instruments[slug as keyof typeof instruments]

  usePageMeta(
    instrument ? `${instrument.title} — Kinaku` : 'Sirkulasi — Kinaku',
    instrument?.description ?? 'Formulir cek sirkulasi mandiri.',
  )

  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [patientCode, setPatientCode] = useState('')
  const [started, setStarted] = useState(false)
  const [answers, setAnswers] = useState<Array<'yes' | 'no' | null>>([])
  const [result, setResult] = useState<LocalResult | null>(null)
  const [recommendation, setRecommendation] = useState('')
  const [saved, setSaved] = useState<boolean | null>(null)
  const [error, setError] = useState('')
  const [facilities, setFacilities] = useState<Array<{ id: number; name: string }>>([])
  const [puskesmasId, setPuskesmasId] = useState('')
  const user = useAuthStore((state) => state.user)

  useEffect(() => {
    api.get<{ data: { items: Array<{ id: number; name: string }> } }>('/puskesmas')
      .then((response) => setFacilities(response.data.data.items))
      .catch(() => setFacilities([]))
  }, [])

  useEffect(() => {
    if (user?.role === 'puskesmas_admin' && user.puskesmas_id) {
      setPuskesmasId(String(user.puskesmas_id))
    }
  }, [user])

  if (!instrument) {
    return (
      <Container className="py-14">
        <h1 className="font-display text-3xl font-bold">Pemeriksaan tidak ditemukan</h1>
        <Link to="/monitoring" className="mt-4 inline-block text-primary">Kembali</Link>
      </Container>
    )
  }

  async function finish(nextAnswers: Array<'yes' | 'no'>) {
    const yesCount = nextAnswers.filter((answer) => answer === 'yes').length
    const local = score(slug, yesCount)
    setResult(local)
    setSaved(null)
    try {
      const response = await api.post<{ data: { recommendation: string | null } }>('/assessments', {
        instrument: slug,
        patient_name: name || null,
        patient_code: patientCode || null,
        puskesmas_id: Number(puskesmasId),
        answers: nextAnswers,
      })
      setRecommendation(response.data.data.recommendation ?? '')
      setSaved(true)
    } catch {
      setSaved(false)
      setError('Hasil ditampilkan di perangkat ini. Penyimpanan ke server belum berhasil.')
    }
  }

  if (!started) {
    return (
      <Container className="max-w-xl py-14">
        <h1 className="font-display text-4xl font-bold">{instrument.title}</h1>
        <p className="mt-4 leading-7 text-muted">{instrument.description}</p>
        <div className="mt-6 space-y-4">
          <TextField id="patient-name" label="Nama lengkap" value={name} onChange={(event) => setName(event.target.value)} />
          <TextField id="patient-code" label="ID pasien (opsional)" value={patientCode} onChange={(event) => setPatientCode(event.target.value)} />
          <label className="block space-y-1.5 text-sm" htmlFor="puskesmas">
            <span className="font-medium">Puskesmas</span>
            <select
              id="puskesmas"
              className="w-full rounded-md border border-line bg-white px-3 py-2.5"
              value={puskesmasId}
              disabled={user?.role === 'puskesmas_admin'}
              onChange={(event) => setPuskesmasId(event.target.value)}
            >
              <option value="">Pilih puskesmas</option>
              {facilities.map((facility) => (
                <option key={facility.id} value={facility.id}>{facility.name}</option>
              ))}
            </select>
          </label>
          <Button
            disabled={!puskesmasId}
            onClick={() => { setAnswers(Array(instrument.questions.length).fill(null)); setStarted(true) }}
          >
            Mulai penilaian
          </Button>
        </div>
      </Container>
    )
  }

  if (result) {
    return (
      <Container className="max-w-xl py-14">
        <h1 className="font-display text-4xl font-bold">Hasil penilaian</h1>
        <p className="mt-4 text-sm text-muted">{name || 'Nama tidak diisi'} · {patientCode || 'ID tidak diisi'}</p>
        <p className="mt-6 font-display text-3xl font-bold text-primary">{result.band}</p>
        <p className="mt-2 text-sm text-muted">{result.yesCount} jawaban ya dari {instrument.questions.length}</p>
        <p className="mt-4 leading-7">{result.explanation}</p>
        <section className="mt-6 rounded-lg border border-primary/20 bg-surface-muted p-5">
          <h2 className="font-display text-2xl font-bold">Rekomendasi</h2>
          <p className="mt-3 leading-7">{saved === null ? '\u00A0' : (recommendation || 'Rekomendasi mengikuti pita hasil skrining ini.')}</p>
          <Link className="mt-4 inline-block text-sm font-semibold text-primary" to="/rekomendasi">Lihat panduan rekomendasi</Link>
        </section>
        {saved === false ? <p className="mt-4 text-sm text-warning">{error}</p> : null}
        {saved === true ? <p className="mt-4 text-sm text-success">Hasil dan rekomendasi tersimpan untuk puskesmas yang dipilih.</p> : null}
        <Button className="mt-6" onClick={() => window.print()}>Unduh / cetak</Button>
      </Container>
    )
  }

  const answer = answers[step]

  return (
    <Container className="max-w-xl py-14">
      <p className="text-sm text-muted">Pertanyaan {step + 1} dari {instrument.questions.length}</p>
      <h1 className="mt-3 font-display text-2xl font-bold">{instrument.questions[step]}</h1>
      <div className="mt-6 flex gap-3">
        {(['yes', 'no'] as const).map((value) => (
          <Button
            key={value}
            variant={answer === value ? 'primary' : 'secondary'}
            onClick={() => setAnswers((current) => current.map((item, index) => (index === step ? value : item)))}
          >
            {value === 'yes' ? 'Ya' : 'Tidak'}
          </Button>
        ))}
      </div>
      <div className="mt-8 flex gap-3">
        <Button variant="ghost" disabled={step === 0} onClick={() => setStep((current) => current - 1)}>
          Sebelumnya
        </Button>
        <Button
          disabled={!answer}
          onClick={() => {
            if (step === instrument.questions.length - 1) {
              void finish(answers as Array<'yes' | 'no'>)
              return
            }
            setStep((current) => current + 1)
          }}
        >
          {step === instrument.questions.length - 1 ? 'Selesai' : 'Selanjutnya'}
        </Button>
      </div>
    </Container>
  )
}
