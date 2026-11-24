import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { adminNav } from '../constants/navigation.ts'
import { logout } from '../services/authService.ts'
import { useAuthStore } from '../stores/authStore.ts'
import { Button } from '../components/ui/Button.tsx'

export function AdminLayout() {
  const user = useAuthStore((state) => state.user)
  const setUser = useAuthStore((state) => state.setUser)
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    setUser(null)
    navigate('/masuk')
  }

  return (
    <div className="min-h-screen bg-surface-muted lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="border-b border-line bg-white lg:border-b-0 lg:border-r">
        <div className="px-5 py-5">
          <p className="font-display text-lg font-bold text-primary">Kinaku Admin</p>
          <p className="mt-1 text-sm text-muted">{user?.name}</p>
        </div>
        <nav className="flex gap-2 overflow-x-auto px-3 pb-4 lg:block lg:space-y-1 lg:px-3">
          {adminNav
            .filter((item) => !('superOnly' in item) || user?.role === 'super_admin')
            .map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/admin'}
                className={({ isActive }) =>
                  `block whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium ${isActive ? 'bg-primary text-white' : 'text-ink hover:bg-surface-muted'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
        </nav>
        <div className="hidden px-3 pb-6 lg:block">
          <Button variant="ghost" onClick={() => void handleLogout()}>
            Keluar
          </Button>
        </div>
      </aside>
      <div>
        <div className="flex items-center justify-end border-b border-line bg-white px-4 py-3 lg:hidden">
          <Button variant="ghost" onClick={() => void handleLogout()}>
            Keluar
          </Button>
        </div>
        <div className="px-4 py-6 sm:px-8">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
