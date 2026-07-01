import { NavLink } from 'react-router-dom'
import { LayoutDashboard, ShoppingCart, Users, BarChart3, X, Gauge } from 'lucide-react'

const NAV_ITEMS = [
  { to: '/', label: 'Обзор', icon: LayoutDashboard, end: true },
  { to: '/sales', label: 'Продажи', icon: ShoppingCart },
  { to: '/users', label: 'Пользователи', icon: Users },
  { to: '/analytics', label: 'Аналитика', icon: BarChart3 },
]

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed z-40 inset-y-0 left-0 w-64 shrink-0 transform border-r border-slate-200 bg-white
          transition-transform duration-200 ease-in-out dark:border-slate-800 dark:bg-slate-900
          lg:static lg:translate-x-0
          ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex h-16 items-center justify-between gap-2 px-5">
          <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
            <Gauge className="h-6 w-6 text-accent-600 dark:text-accent-400" />
            <span>Insight Demo</span>
          </div>
          <button
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
            onClick={onClose}
            aria-label="Закрыть меню"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex flex-col gap-1 px-3 py-2">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors
                ${isActive
                  ? 'bg-accent-50 text-accent-700 dark:bg-accent-500/15 dark:text-accent-400'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'}`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  )
}
