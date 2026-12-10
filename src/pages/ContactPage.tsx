import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Button } from '../components/ui/Button.tsx'
import { Container } from '../components/ui/Container.tsx'
import { PageHero } from '../components/ui/PageHero.tsx'
import { TextField } from '../components/ui/TextField.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { api } from '../services/api.ts'

const schema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  email: z.string().email('Email tidak valid'),
  message: z.string().min(10, 'Pesan minimal 10 karakter'),
})

type FormValues = z.infer<typeof schema>

const contactItems = [
  { label: 'Alamat', value: 'Jl. Poros Soppeng, Kel. Bilokka, Kec. Panca Lautang, Kab. Sidrap', icon: MapPin },
  { label: 'Telepon', value: '+62 811 422 108', icon: Phone },
  { label: 'Email', value: 'idkinaku@mail.com', icon: Mail },
  { label: 'Jadwal', value: 'Senin–Jumat, 09.00–16.00', icon: Clock },
]

export function ContactPage() {
  usePageMeta('Kontak — KINAKU', 'Hubungi KINAKU di Sidrap.')
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const { register, handleSubmit, formState, reset } = useForm<FormValues>({ resolver: zodResolver(schema) })

  async function onSubmit(values: FormValues) {
    setStatus('idle')
    try {
      await api.post('/contact', values)
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <PageHero
        kicker="Kontak"
        title="Hubungi kami"
        intro="Konsultasi dan dukungan dengan perawat Puskesmas seputar perawatan kaki diabetes."
        image="/brand/video-poster.jpg"
        imagePosition="center 30%"
      />
      <Container className="grid gap-10 py-14 lg:grid-cols-2">
        <dl className="grid gap-4 sm:grid-cols-2">
          {contactItems.map((item) => (
            <div key={item.label} className="card-lift rounded-2xl border border-line bg-white p-5 shadow-sm">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-sky-500 text-white">
                <item.icon size={20} />
              </span>
              <dt className="mt-3 font-semibold text-ink">{item.label}</dt>
              <dd className="mt-1 text-sm leading-6 text-muted">{item.value}</dd>
            </div>
          ))}
        </dl>
        <form
          className="space-y-4 rounded-2xl border border-line bg-gradient-to-br from-white to-emerald-50/50 p-6 shadow-sm"
          onSubmit={(event) => void handleSubmit(onSubmit)(event)}
          noValidate
        >
          <p className="font-display text-xl font-bold">Kirim pesan</p>
          <TextField id="name" label="Nama" {...register('name')} error={formState.errors.name?.message} />
          <TextField id="email" label="Email" type="email" {...register('email')} error={formState.errors.email?.message} />
          <TextField id="message" label="Pesan" multiline {...register('message')} error={formState.errors.message?.message} />
          <Button type="submit" disabled={formState.isSubmitting}>Kirim</Button>
          {status === 'success' ? <p className="text-sm text-success">Pesan terkirim. Terima kasih.</p> : null}
          {status === 'error' ? <p className="text-sm text-danger">Pesan belum terkirim. Periksa koneksi ke API.</p> : null}
        </form>
      </Container>
    </>
  )
}
