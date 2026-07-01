import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts'
import Card from '../components/Card'
import { analyticsMetrics, conversionFunnel, progressMetrics } from '../data/mockData'

const METRIC_LABELS = { sessions: 'Сессии', pageViews: 'Просмотры страниц', bounceRate: 'Отказы (%)' }
const METRIC_COLORS = { sessions: '#8b5cf6', pageViews: '#06b6d4', bounceRate: '#f59e0b' }

export default function Analytics() {
  const maxFunnelValue = conversionFunnel[0].value

  return (
    <div className="flex flex-col gap-6">
      <Card title="Ключевые метрики за 12 месяцев">
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={analyticsMetrics} margin={{ left: -10 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-800" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-400" />
            <YAxis yAxisId="left" tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-400" />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-400" />
            <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.12)' }} />
            <Legend wrapperStyle={{ fontSize: 12 }} formatter={(v) => METRIC_LABELS[v] ?? v} />
            {Object.keys(METRIC_LABELS).map((key) => (
              <Line
                key={key}
                yAxisId={key === 'bounceRate' ? 'right' : 'left'}
                type="monotone"
                dataKey={key}
                stroke={METRIC_COLORS[key]}
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card title="Воронка конверсии">
          <div className="flex flex-col gap-3">
            {conversionFunnel.map((step, i) => {
              const widthPct = Math.max(12, (step.value / maxFunnelValue) * 100)
              return (
                <div key={step.stage}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700 dark:text-slate-300">{step.stage}</span>
                    <span className="text-slate-500 dark:text-slate-400">{step.value.toLocaleString('en-US')}</span>
                  </div>
                  <div className="h-6 w-full rounded-md bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-6 rounded-md transition-all"
                      style={{
                        width: `${widthPct}%`,
                        backgroundColor: `color-mix(in srgb, #8b5cf6 ${100 - i * 12}%, #c4b5fd)`,
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        <Card title="Метрики">
          <div className="flex flex-col gap-5">
            {progressMetrics.map((m) => (
              <div key={m.label}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700 dark:text-slate-300">{m.label}</span>
                  <span className="text-slate-500 dark:text-slate-400">{m.value}%</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-2.5 rounded-full bg-accent-500 transition-all"
                    style={{ width: `${m.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
