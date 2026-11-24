import { Link, Outlet } from 'react-router-dom'

export function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-muted">
      <div className="px-4 pt-8">
        <Link to="/" className="font-display text-lg font-bold text-primary">
          Kinaku
        </Link>
      </div>
      <div className="flex flex-1 items-center justify-center px-4 py-10">
        <Outlet />
      </div>
    </div>
  )
}
