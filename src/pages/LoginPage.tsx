import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { Button } from '../components/ui/Button.tsx'
import { TextField } from '../components/ui/TextField.tsx'
import { usePageMeta } from '../hooks/usePageMeta.ts'
import { login } from '../services/authService.ts'
import { useAuthStore } from '../stores/authStore.ts'

const schema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(8, 'Minimal 8 karakter'),
})

type FormValues = z.infer<typeof schema>

export function LoginPage() {
  usePageMeta('Masuk — Kinaku', 'Masuk untuk akun puskesmas dan admin Kinaku.')
  const navigate = useNavigate()
  const setUser = useAuthStore((state) => state.setUser)
  const [error, setError] = useState('')
  const { register, handleSubmit, formState } = useForm<FormValues>({ resolver: zodResolver(schema) })

  async function onSubmit(values: FormValues) {
    setError('')
    try {
      const user = await login(values.email, values.password)
      setUser(user)
      navigate('/admin')
    } catch {
      setError('Email atau kata sandi tidak sesuai.')
    }
  }

  return (
    <form className="w-full max-w-md space-y-4 rounded-lg border border-line bg-white p-6" onSubmit={(event) => void handleSubmit(onSubmit)(event)} noValidate>
      <h1 className="font-display text-2xl font-bold">Masuk admin</h1>
      <p className="text-sm text-muted">Setiap puskesmas memakai akunnya sendiri.</p>
      <TextField id="email" label="Email" type="email" autoComplete="username" {...register('email')} error={formState.errors.email?.message} />
      <TextField id="password" label="Kata sandi" type="password" autoComplete="current-password" {...register('password')} error={formState.errors.password?.message} />
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      <Button type="submit" disabled={formState.isSubmitting}>Masuk</Button>
      <p className="text-sm text-muted">
        Belum punya akun puskesmas? <Link className="font-semibold text-primary" to="/daftar">Daftar admin</Link>
      </p>
    </form>
  )
}
