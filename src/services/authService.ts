import type { AuthUser } from '../types/models.ts'
import { api, ensureCsrfCookie } from './api.ts'

export async function registerPuskesmasAdmin(payload: {
  name: string
  email: string
  password: string
  password_confirmation: string
  puskesmas_id: number
}) {
  await ensureCsrfCookie()
  const response = await api.post<{ data: AuthUser }>('/auth/register', payload)
  return response.data.data
}

export async function login(email: string, password: string) {
  await ensureCsrfCookie()
  const response = await api.post<{ data: AuthUser }>('/auth/login', { email, password })
  return response.data.data
}

export async function logout() {
  await api.post('/auth/logout')
}

export async function fetchMe() {
  const response = await api.get<{ data: AuthUser }>('/auth/me')
  return response.data.data
}
