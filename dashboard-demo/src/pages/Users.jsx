import { useMemo, useState } from 'react'
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, Legend,
} from 'recharts'
import { Search, ArrowUpDown } from 'lucide-react'
import Card from '../components/Card'
import StatusBadge from '../components/StatusBadge'
import { userGrowth, trafficSources, activityHeatmap, usersList, CHART_COLORS } from '../data/mockData'

const heatColor = (value) => {
  if (value < 25) return 'bg-accent-100 dark:bg-accent-500/10'
  if (value < 50) return 'bg-accent-300/70 dark:bg-accent-500/30'
  if (value < 75) return 'bg-accent-500/70 dark:bg-accent-500/60'
  return 'bg-accent-700 dark:bg-accent-400'
}

const SORT_FIELDS = { name: 'Имя', role: 'Роль', joined: 'Дата регистрации' }

export default function Users() {
  const [query, setQuery] = useState('')
  const [sortField, setSortField] = useState('name')
  const [sortAsc, setSortAsc] = useState(true)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const rows = usersList.filter(
      (u) => !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    )
    return [...rows].sort((a, b) => {
      const res = String(a[sortField]).localeCompare(String(b[sortField]))
      return sortAsc ? res : -res
    })
  }, [query, sortField, sortAsc])

  const toggleSort = (field) => {
    if (field === sortField) setSortAsc((v) => !v)
    else {
      setSortField(field)
      setSortAsc(true)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card title="Рост пользователей" className="xl:col-span-2">
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={userGrowth} margin={{ left: -10 }}>
              <defs>
                <linearGradient id="userGrowthGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-800" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-400" />
              <YAxis tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-400" />
              <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.12)' }} />
              <Area type="monotone" dataKey="users" stroke="#8b5cf6" strokeWidth={2.5} fill="url(#userGrowthGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Источники трафика">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={trafficSources} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={2}>
                {trafficSources.map((entry, i) => (
                  <Cell key={entry.name} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.12)' }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card title="Активность по дням и часам">
        <div className="overflow-x-auto">
          <div className="flex min-w-[720px] flex-col gap-1">
            {activityHeatmap.map((row) => (
              <div key={row.day} className="flex items-center gap-1">
                <span className="w-8 shrink-0 text-xs text-slate-500 dark:text-slate-400">{row.day}</span>
                <div className="flex flex-1 gap-1">
                  {row.hours.map((value, hour) => (
                    <div
                      key={hour}
                      title={`${row.day} ${hour}:00 — активность ${value}`}
                      className={`h-4 flex-1 rounded-sm ${heatColor(value)}`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <Card
        title="Пользователи"
        action={
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск по имени или email"
              className="w-56 rounded-lg border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-sm outline-none focus:border-accent-500 dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                {Object.entries(SORT_FIELDS).map(([field, label]) => (
                  <th key={field} className="py-2 pr-4 font-medium">
                    <button className="flex items-center gap-1 hover:text-slate-700 dark:hover:text-slate-200" onClick={() => toggleSort(field)}>
                      {label}
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                ))}
                <th className="py-2 pr-4 font-medium">Email</th>
                <th className="py-2 pr-4 font-medium">Статус</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="border-b border-slate-100 last:border-0 dark:border-slate-800/60">
                  <td className="py-2.5 pr-4 font-medium text-slate-700 dark:text-slate-300">{u.name}</td>
                  <td className="py-2.5 pr-4 text-slate-600 dark:text-slate-400">{u.role}</td>
                  <td className="py-2.5 pr-4 text-slate-500 dark:text-slate-500">{u.joined}</td>
                  <td className="py-2.5 pr-4 text-slate-600 dark:text-slate-400">{u.email}</td>
                  <td className="py-2.5 pr-4"><StatusBadge status={u.status} /></td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-slate-400">Ничего не найдено</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
