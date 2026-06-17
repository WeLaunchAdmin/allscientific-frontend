import { LayoutDashboard, ClipboardList, HardHat, Truck, Map, Sun, Moon } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { useTheme } from './ThemeProvider'

const NAV = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/workorders', label: 'Work Orders', icon: ClipboardList },
  { to: '/technicians', label: 'Technicians', icon: HardHat },
  { to: '/vehicles', label: 'Vehicles', icon: Truck },
  { to: '/map', label: 'Live Map', icon: Map },
]

export function Layout() {
  const { theme, toggle } = useTheme()
  return (
    <div className="flex h-full">
      <aside className="flex w-56 shrink-0 flex-col border-r border-border bg-sidebar">
        <div className="px-5 py-6">
          <p className="font-mono text-[0.65rem] tracking-[0.2em] text-primary">ALLSCIENTIFIC</p>
          <h1 className="mt-1 text-lg leading-tight font-semibold">Fleet Ops</h1>
        </div>
        <nav className="flex flex-col gap-1 px-2">
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-2.5 rounded border-l-2 border-transparent px-3 py-2 text-[0.85rem] text-muted transition-colors hover:bg-foreground/4 hover:text-foreground',
                  isActive && 'border-primary bg-primary/8 font-semibold text-foreground',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={16} className={cn(isActive ? 'text-primary' : 'text-muted')} />
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto px-2 pb-4">
          <button
            type="button"
            onClick={toggle}
            className="flex w-full items-center gap-2.5 rounded px-3 py-2 text-[0.85rem] text-muted transition-colors hover:bg-foreground/4 hover:text-foreground"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
      </aside>
      <main className="flex h-full grow flex-col overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}
