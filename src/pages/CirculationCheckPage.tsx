import { useEffect, useState } from 'react'
import { Button } from '../components/ui/Button.tsx'
import { Container } from '../components/ui/Container.tsx'
import { TextField } from '../components/ui/TextField.tsx'
import {
  circulationInstructions,
  circulationPurpose,
  circulationSteps,
  interpretCirculation,
  type CirculationResult,
} from '../constants/circulation.ts'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import {
  downloadCirculationPdf,
  downloadCirculationPng,
  renderCirculationSheet,
} from '../lib/circulationDocument.ts'

function todayValue() {
  const now = new Date()
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 10)
}

function formatDate(value: string) {
  const [year, month, day] = value.split('-')
  if (!year || !month || !day) return value
  return `${day}-${month}-${year}`
}

const tones = {
  baik: 'border-primary/30 bg-surface-muted',
  menurun: 'border-warning/40 bg-surface-muted',
  tinggi: 'border-danger/30 bg-surface-muted',
  belum: 'border-line bg-surface-muted',
}

export function CirculationCheckPage() {
  usePageMeta(
    'Cek Sirkulasi Mandiri — Kinaku',
    'Isi enam pemeriksaan sirkulasi kaki, lalu simpan hasil sebagai PDF atau PNG.',
  )
  const [name, setName] = useState('')
  const [date, setDate] = useState(todayValue)
  const [answers, setAnswers] = useState<Array<CirculationResult | null>>(Array(circulationSteps.length).fill(null))
  const [preview, setPreview] = useState('')
  const [sheet, setSheet] = useState<HTMLCanvasElement | null>(null)
  const [exportError, setExportError] = useState('')

  const completed = answers.every((answer) => answer !== null)
  const normalCount = answers.filter((answer) => answer === 'normal').length
  const reading = completed ? interpretCirculation(normalCount) : null
  const answerKey = answers.join(',')

  useEffect(() => {
    if (!completed) {
      setPreview('')
      setSheet(null)
      return
    }
    let cancelled = false
    renderCirculationSheet({
      name,
      dateLabel: formatDate(date),
      answers: answers as CirculationResult[],
      reading: interpretCirculation(normalCount),
    }).then((canvas) => {
      if (cancelled) return
      setSheet(canvas)
      setPreview(canvas.toDataURL('image/png'))
    }).catch(() => {
      if (!cancelled) setExportError('Dokumen hasil belum dapat disiapkan.')
    })
    return () => {
      cancelled = true
    }
  }, [answerKey, completed, date, name, normalCount])

  function choose(index: number, result: CirculationResult) {
    setAnswers((current) => current.map((answer, item) => (item === index ? result : answer)))
  }

  const filename = `cek-sirkulasi-mandiri-${date || 'kinaku'}`

  return (
    <Container className="py-14">
      <p className="text-sm font-semibold text-accent">Monitoring</p>
      <h1 className="mt-2 font-display text-4xl font-bold">Cek Sirkulasi Mandiri</h1>
      <p className="mt-4 max-w-3xl leading-7 text-muted">{circulationPurpose}</p>
      <ul className="mt-4 max-w-3xl list-disc space-y-1 pl-5 text-sm leading-6 text-muted">
        {circulationInstructions.map((item) => <li key={item}>{item}</li>)}
      </ul>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <TextField id="circulation-name" label="Nama" value={name} onChange={(event) => setName(event.target.value)} />
        <TextField id="circulation-date" label="Tanggal pemeriksaan" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
      </div>

      <ol className="mt-8 space-y-4">
        {circulationSteps.map((step, index) => (
          <li key={step.id} className="rounded-lg border border-line p-5">
            <p className="text-xs font-semibold text-accent">Langkah {index + 1} · {step.note}</p>
            <h2 className="mt-1 font-display text-2xl font-bold">{step.title}</h2>
            <p className="mt-2 text-sm leading-6">{step.instruction}</p>
            <p className="mt-3 text-sm text-muted">Normal: {step.normal}</p>
            <p className="text-sm text-muted">Tidak normal: {step.abnormal}</p>
            <fieldset className="mt-4">
              <legend className="text-sm font-medium">Hasil pemeriksaan</legend>
              <div className="mt-2 flex flex-wrap gap-3">
                {(['normal', 'abnormal'] as const).map((result) => (
                  <label
                    key={result}
                    className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary ${answers[index] === result ? 'border-primary bg-primary text-white' : 'border-line bg-white'}`}
                  >
                    <input
                      className="sr-only"
                      type="radio"
                      name={step.id}
                      value={result}
                      checked={answers[index] === result}
                      onChange={() => choose(index, result)}
                    />
                    {result === 'normal' ? 'Normal' : 'Tidak normal'}
                  </label>
                ))}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>

      <section className="mt-8 rounded-lg border border-line bg-surface-muted p-5">
        <h2 className="font-display text-2xl font-bold">Interpretasi pada formulir</h2>
        <ul className="mt-3 space-y-2 text-sm leading-6">
          <li>5–6 hasil normal: sirkulasi baik, pertahankan gaya hidup sehat dan latihan ringan.</li>
          <li>3–4 hasil tidak normal: sirkulasi kemungkinan menurun, konsultasikan ke fasilitas kesehatan.</li>
          <li>2 atau kurang hasil normal: risiko tinggi gangguan sirkulasi, segera konsultasi ke dokter.</li>
        </ul>
      </section>

      {reading ? (
        <section className={`mt-8 rounded-lg border p-5 ${tones[reading.tone]}`}>
          <p className="text-sm text-muted">{normalCount} normal · {circulationSteps.length - normalCount} tidak normal</p>
          <h2 className="mt-2 font-display text-3xl font-bold">{reading.headline}</h2>
          <p className="mt-3 max-w-3xl leading-7">{reading.detail}</p>
          <p className="mt-3 text-sm text-muted">Hasil ini bukan diagnosis medis.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button disabled={!sheet} onClick={() => sheet && downloadCirculationPdf(sheet, `${filename}.pdf`)}>Unduh PDF</Button>
            <Button variant="secondary" disabled={!sheet} onClick={() => sheet && downloadCirculationPng(sheet, `${filename}.png`)}>Unduh PNG</Button>
          </div>
          {exportError ? <p className="mt-3 text-sm text-danger">{exportError}</p> : null}
          {preview ? (
            <img src={preview} alt="Pratinjau dokumen hasil cek sirkulasi" className="mt-6 w-full max-w-xl rounded-md border border-line bg-white" />
          ) : null}
        </section>
      ) : (
        <p className="mt-8 text-sm text-muted">Isi hasil keenam pemeriksaan untuk melihat interpretasi dan menyimpan dokumen.</p>
      )}
    </Container>
  )
}
