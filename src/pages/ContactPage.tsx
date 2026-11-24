import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '../components/ui/Button.tsx'
import { Container } from '../components/ui/Container.tsx'
import { TextField } from '../components/ui/TextField.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { api } from '../services/api.ts'

const schema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  email: z.string().email('Email tidak valid'),
  message: z.string().min(10, 'Pesan minimal 10 karakter'),
})

type FormValues = z.infer<typeof schema>

export function ContactPage() {
  usePageMeta('Kontak — Kinaku', 'Hubungi Kinaku di Sidrap.')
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
    <Container className="grid gap-10 py-14 lg:grid-cols-2">
      <div>
        <h1 className="font-display text-4xl font-bold">Hubungi kami</h1>
        <dl className="mt-6 space-y-3 text-sm leading-6 text-muted">
          <div><dt className="font-semibold text-ink">Alamat</dt><dd>Jl. Poros Soppeng, Kel. Bilokka, Kec. Panca Lautang, Kab. Sidrap</dd></div>
          <div><dt className="font-semibold text-ink">Telepon</dt><dd>+62 811 422 108</dd></div>
          <div><dt className="font-semibold text-ink">Email</dt><dd>idkinaku@mail.com</dd></div>
          <div><dt className="font-semibold text-ink">Jadwal</dt><dd>Senin–Jumat, 09.00–16.00</dd></div>
        </dl>
      </div>
      <form className="space-y-4" onSubmit={(event) => void handleSubmit(onSubmit)(event)} noValidate>
        <TextField id="name" label="Nama" {...register('name')} error={formState.errors.name?.message} />
        <TextField id="email" label="Email" type="email" {...register('email')} error={formState.errors.email?.message} />
        <TextField id="message" label="Pesan" multiline {...register('message')} error={formState.errors.message?.message} />
        <Button type="submit" disabled={formState.isSubmitting}>Kirim</Button>
        {status === 'success' ? <p className="text-sm text-success">Pesan terkirim. Terima kasih.</p> : null}
        {status === 'error' ? <p className="text-sm text-danger">Pesan belum terkirim. Periksa koneksi ke API.</p> : null}
      </form>
    </Container>
  )
}
