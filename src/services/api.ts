import axios from 'axios'
import { useLoadingStore } from '../stores/loadingStore.ts'

const apiRoot = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api'

export const apiOrigin = apiRoot.replace(/\/api\/?$/, '')

export const api = axios.create({
  baseURL: `${apiRoot.replace(/\/$/, '')}/v1`,
  withCredentials: true,
  withXSRFToken: true,
  xsrfCookieName: 'XSRF-TOKEN',
  xsrfHeaderName: 'X-XSRF-TOKEN',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  useLoadingStore.getState().begin()
  return config
})

api.interceptors.response.use(
  (response) => {
    useLoadingStore.getState().end()
    return response
  },
  (error: unknown) => {
    useLoadingStore.getState().end()
    throw error
  },
)

export async function ensureCsrfCookie() {
  const loading = useLoadingStore.getState()
  loading.begin()
  try {
    await axios.get(`${apiOrigin}/sanctum/csrf-cookie`, { withCredentials: true })
  } finally {
    loading.end()
  }
}
