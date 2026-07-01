import { useMemo, useState } from 'react'
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts'
import Card from '../components/Card'
import { salesByPeriod, topProducts } from '../data/mockData'

const currency = (n) => `$${n.toLocaleString('en-US')}`

const PERIOD_LABELS = { month: 'По месяцам', quarter: 'По кварталам', year: 'По годам' }

export default function Sales() {
  const [period, setPeriod] = useState('month')
  const data = useMemo(() => salesByPeriod[period], [period])

  return (
    <div className="flex flex-col gap-6">
      <Card
        title="Продажи: план / факт"
        action={
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 outline-none focus:border-accent-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            {Object.entries(PERIOD_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        }
      >
        <ResponsiveContainer width="100%" height={340}>
          <BarChart data={data} margin={{ left: -10 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-800" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-400" />
            <YAxis tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-400" tickFormatter={currency} />
            <Tooltip
              formatter={(value) => currency(value)}
              contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.12)' }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} formatter={(v) => (v === 'plan' ? 'План' : 'Факт')} />
            <Bar dataKey="plan" fill="#c4b5fd" radius={[4, 4, 0, 0]} name="plan" />
            <Bar dataKey="fact" fill="#7c3aed" radius={[4, 4, 0, 0]} name="fact" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card title="Топ-5 товаров">
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={topProducts} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-800" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-400" />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} width={140} stroke="currentColor" className="text-slate-400" />
            <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.12)' }} />
            <Bar dataKey="sales" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}
