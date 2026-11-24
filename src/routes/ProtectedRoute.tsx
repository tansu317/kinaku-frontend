import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore.ts'

export function ProtectedRoute() {
  const user = useAuthStore((state) => state.user)
  const ready = useAuthStore((state) => state.ready)

  if (!ready) {
    return null
  }

  if (!user) {
    return <Navigate to="/masuk" replace />
  }

  return <Outlet />
}
