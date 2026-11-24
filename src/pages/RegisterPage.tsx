import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { Button } from '../components/ui/Button.tsx'
import { TextField } from '../components/ui/TextField.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { api } from '../services/api.ts'
import { registerPuskesmasAdmin } from '../services/authService.ts'
import { useAuthStore } from '../stores/authStore.ts'

const schema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter'),
  email: z.string().email('Email tidak valid'),
  password: z.string().min(8, 'Minimal 8 karakter'),
  password_confirmation: z.string().min(8, 'Ulangi kata sandi'),
  puskesmas_id: z.string().min(1, 'Pilih puskesmas'),
}).refine((values) => values.password === values.password_confirmation, {
  path: ['password_confirmation'],
  message: 'Kata sandi tidak sama',
})

type FormValues = z.infer<typeof schema>

export function RegisterPage() {
  usePageMeta('Daftar admin puskesmas — Kinaku', 'Buat akun admin untuk satu UPT Puskesmas.')
  const navigate = useNavigate()
  const setUser = useAuthStore((state) => state.setUser)
  const [facilities, setFacilities] = useState<Array<{ id: number; name: string }>>([])
  const [error, setError] = useState('')
  const { register, handleSubmit, formState } = useForm<FormValues>({ resolver: zodResolver(schema) })

  useEffect(() => {
    api.get<{ data: { items: Array<{ id: number; name: string }> } }>('/puskesmas')
      .then((response) => setFacilities(response.data.data.items))
      .catch(() => setFacilities([]))
  }, [])

  async function onSubmit(values: FormValues) {
    setError('')
    try {
      const user = await registerPuskesmasAdmin({
        name: values.name,
        email: values.email,
        password: values.password,
        password_confirmation: values.password_confirmation,
        puskesmas_id: Number(values.puskesmas_id),
      })
      setUser(user)
      navigate('/admin')
    } catch {
      setError('Pendaftaran gagal. Email mungkin sudah terpakai.')
    }
  }

  return (
    <form className="w-full max-w-md space-y-4 rounded-lg border border-line bg-white p-6" onSubmit={(event) => void handleSubmit(onSubmit)(event)} noValidate>
      <h1 className="font-display text-2xl font-bold">Daftar admin puskesmas</h1>
      <p className="text-sm text-muted">Setiap akun terikat pada satu UPT Puskesmas.</p>
      <TextField id="name" label="Nama petugas" {...register('name')} error={formState.errors.name?.message} />
      <TextField id="email" label="Email" type="email" autoComplete="username" {...register('email')} error={formState.errors.email?.message} />
      <label className="block space-y-1.5 text-sm" htmlFor="puskesmas_id">
        <span className="font-medium">Puskesmas</span>
        <select id="puskesmas_id" className="w-full rounded-md border border-line bg-white px-3 py-2.5" {...register('puskesmas_id')}>
          <option value="">Pilih puskesmas</option>
          {facilities.map((facility) => (
            <option key={facility.id} value={facility.id}>{facility.name}</option>
          ))}
        </select>
        {formState.errors.puskesmas_id ? <span className="text-sm text-danger">{formState.errors.puskesmas_id.message}</span> : null}
      </label>
      <TextField id="password" label="Kata sandi" type="password" autoComplete="new-password" {...register('password')} error={formState.errors.password?.message} />
      <TextField id="password_confirmation" label="Ulangi kata sandi" type="password" autoComplete="new-password" {...register('password_confirmation')} error={formState.errors.password_confirmation?.message} />
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      <Button type="submit" disabled={formState.isSubmitting}>Daftar</Button>
      <p className="text-sm text-muted">
        Sudah punya akun? <Link className="font-semibold text-primary" to="/masuk">Masuk</Link>
      </p>
    </form>
  )
}
