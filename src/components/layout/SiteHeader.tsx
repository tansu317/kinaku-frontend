import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { mainNav } from '../../constants/navigation.ts'
import { Container } from '../ui/Container.tsx'

function itemClass(active: boolean) {
  return `rounded-md px-3 py-2 text-sm font-medium ${active ? 'text-primary' : 'text-ink hover:text-primary'}`
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-white/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src="/brand/logo.png" alt="Kinaku" className="h-10 w-auto" />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Utama">
          {mainNav.map((item) =>
            'to' in item ? (
              <NavLink key={item.label} to={item.to} className={({ isActive }) => itemClass(isActive)}>
                {item.label}
              </NavLink>
            ) : (
              <details key={item.label} className="relative">
                <summary className="cursor-pointer list-none rounded-md px-3 py-2 text-sm font-medium text-ink hover:text-primary">
                  {item.label}
                </summary>
                <div className="absolute left-0 mt-1 min-w-64 rounded-md border border-line bg-white p-2 shadow-sm">
                  {item.children.map((child) => (
                    <NavLink
                      key={child.to}
                      to={child.to}
                      className="block rounded-md px-3 py-2 text-sm text-ink hover:bg-surface-muted"
                    >
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              </details>
            ),
          )}
        </nav>
        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line lg:hidden"
          aria-expanded={open}
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </Container>
      {open ? (
        <nav className="border-t border-line bg-white lg:hidden" aria-label="Menu seluler">
          <Container className="space-y-1 py-3">
            {mainNav.map((item) =>
              'to' in item ? (
                <NavLink
                  key={item.label}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium"
                >
                  {item.label}
                </NavLink>
              ) : (
                <div key={item.label} className="px-3 py-2">
                  <p className="text-sm font-semibold">{item.label}</p>
                  <div className="mt-1 space-y-1">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.to}
                        to={child.to}
                        onClick={() => setOpen(false)}
                        className="block rounded-md px-2 py-2 text-sm text-muted"
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              ),
            )}
          </Container>
        </nav>
      ) : null}
    </header>
  )
}
