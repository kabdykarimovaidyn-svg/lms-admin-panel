import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, Legend,
} from 'recharts'
import Card from '../components/Card'
import KpiCard from '../components/KpiCard'
import StatusBadge from '../components/StatusBadge'
import { kpis, monthlyRevenue, categoryDistribution, recentTransactions, CHART_COLORS } from '../data/mockData'

const currency = (n) => `$${n.toLocaleString('en-US')}`

export default function Overview() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi, i) => (
          <KpiCard key={kpi.id} {...kpi} style={{ animationDelay: `${i * 60}ms` }} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card title="Динамика выручки за 12 месяцев" className="xl:col-span-2">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyRevenue} margin={{ left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-800" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-400" />
              <YAxis tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-400" tickFormatter={currency} />
              <Tooltip
                formatter={(value) => currency(value)}
                contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.12)' }}
              />
              <Line type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Распределение по категориям">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryDistribution}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={95}
                paddingAngle={2}
              >
                {categoryDistribution.map((entry, i) => (
                  <Cell key={entry.name} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.12)' }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card title="Последние транзакции">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="py-2 pr-4 font-medium">ID</th>
                <th className="py-2 pr-4 font-medium">Клиент</th>
                <th className="py-2 pr-4 font-medium">Сумма</th>
                <th className="py-2 pr-4 font-medium">Статус</th>
                <th className="py-2 pr-4 font-medium">Дата</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((tx) => (
                <tr key={tx.id} className="border-b border-slate-100 last:border-0 dark:border-slate-800/60">
                  <td className="py-2.5 pr-4 font-medium text-slate-700 dark:text-slate-300">{tx.id}</td>
                  <td className="py-2.5 pr-4 text-slate-600 dark:text-slate-400">{tx.customer}</td>
                  <td className="py-2.5 pr-4 text-slate-600 dark:text-slate-400">{currency(tx.amount)}</td>
                  <td className="py-2.5 pr-4"><StatusBadge status={tx.status} /></td>
                  <td className="py-2.5 pr-4 text-slate-500 dark:text-slate-500">{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
