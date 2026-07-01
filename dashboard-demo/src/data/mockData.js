// Mock-данные для демо-дашбордов. Все значения сгенерированы, бэкенда нет.

const MONTHS = [
  'Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн',
  'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек',
]

// --- KPI (Overview) ---
export const kpis = [
  { id: 'revenue', label: 'Выручка', value: '$482,300', delta: 12.4, positive: true },
  { id: 'users', label: 'Пользователи', value: '18,942', delta: 8.1, positive: true },
  { id: 'orders', label: 'Заказы', value: '3,214', delta: -2.3, positive: false },
  { id: 'conversion', label: 'Конверсия', value: '4.7%', delta: 1.2, positive: true },
]

// --- Месячная выручка (Overview line chart) ---
export const monthlyRevenue = MONTHS.map((month, i) => ({
  month,
  revenue: Math.round(28000 + i * 3200 + Math.sin(i / 2) * 6000 + Math.random() * 2000),
}))

// --- Категории (Overview pie chart) ---
export const categoryDistribution = [
  { name: 'Электроника', value: 3820 },
  { name: 'Одежда', value: 2650 },
  { name: 'Дом и сад', value: 1930 },
  { name: 'Спорт', value: 1420 },
  { name: 'Прочее', value: 980 },
]

// --- Последние транзакции (Overview table) ---
export const recentTransactions = [
  { id: 'TX-10231', customer: 'Алия Нурланова', amount: 12400, status: 'success', date: '2026-06-29' },
  { id: 'TX-10230', customer: 'Данияр Ахметов', amount: 8600, status: 'pending', date: '2026-06-29' },
  { id: 'TX-10229', customer: 'Сара Ким', amount: 21500, status: 'success', date: '2026-06-28' },
  { id: 'TX-10228', customer: 'Ержан Тлеубаев', amount: 3200, status: 'failed', date: '2026-06-28' },
  { id: 'TX-10227', customer: 'Мадина Сатпаева', amount: 15900, status: 'success', date: '2026-06-27' },
  { id: 'TX-10226', customer: 'Алексей Волков', amount: 6700, status: 'success', date: '2026-06-27' },
  { id: 'TX-10225', customer: 'Гульнара Есенова', amount: 9800, status: 'pending', date: '2026-06-26' },
  { id: 'TX-10224', customer: 'Тимур Байжанов', amount: 4300, status: 'success', date: '2026-06-25' },
]

// --- Продажи по месяцам, план/факт (Sales) ---
export const salesByMonth = MONTHS.map((month, i) => {
  const plan = 40000 + i * 1800
  const fact = Math.round(plan * (0.82 + Math.random() * 0.32))
  return { month, plan, fact }
})

// --- Топ-5 товаров (Sales) ---
export const topProducts = [
  { name: 'Смартфон X12', sales: 9840 },
  { name: 'Ноутбук Air 14', sales: 8120 },
  { name: 'Наушники Pulse', sales: 6430 },
  { name: 'Умные часы Fit', sales: 5290 },
  { name: 'Планшет Nova 10', sales: 4110 },
]

// --- Периоды продаж для фильтра (Sales) ---
export const salesByPeriod = {
  month: salesByMonth,
  quarter: [
    { month: 'Q1', plan: 132000, fact: 118500 },
    { month: 'Q2', plan: 145000, fact: 151200 },
    { month: 'Q3', plan: 158000, fact: 149800 },
    { month: 'Q4', plan: 171000, fact: 176900 },
  ],
  year: [
    { month: '2023', plan: 480000, fact: 452300 },
    { month: '2024', plan: 540000, fact: 561800 },
    { month: '2025', plan: 606000, fact: 596400 },
  ],
}

// --- Рост пользователей (Users area chart) ---
export const userGrowth = MONTHS.map((month, i) => ({
  month,
  users: Math.round(1200 + i * 420 + Math.pow(i, 1.4) * 30),
}))

// --- Источники трафика (Users donut) ---
export const trafficSources = [
  { name: 'Прямой заход', value: 3400 },
  { name: 'Поиск', value: 5200 },
  { name: 'Соцсети', value: 2800 },
  { name: 'Реферальный', value: 1600 },
  { name: 'Email', value: 950 },
]

// --- Активность по дням/часам (Users heatmap) ---
const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
export const activityHeatmap = WEEKDAYS.map((day) => ({
  day,
  hours: Array.from({ length: 24 }, (_, hour) => {
    const base = hour >= 8 && hour <= 22 ? 40 : 8
    return Math.round(base + Math.random() * 60)
  }),
}))

// --- Таблица пользователей (Users) ---
export const usersList = [
  { id: 1, name: 'Алия Нурланова', email: 'aliya.n@example.com', role: 'Admin', status: 'active', joined: '2024-02-11' },
  { id: 2, name: 'Данияр Ахметов', email: 'daniyar.a@example.com', role: 'Editor', status: 'active', joined: '2024-04-03' },
  { id: 3, name: 'Сара Ким', email: 'sara.kim@example.com', role: 'Viewer', status: 'invited', joined: '2025-01-19' },
  { id: 4, name: 'Ержан Тлеубаев', email: 'erzhan.t@example.com', role: 'Editor', status: 'inactive', joined: '2023-11-27' },
  { id: 5, name: 'Мадина Сатпаева', email: 'madina.s@example.com', role: 'Viewer', status: 'active', joined: '2025-06-08' },
  { id: 6, name: 'Алексей Волков', email: 'alexey.v@example.com', role: 'Admin', status: 'active', joined: '2023-08-14' },
  { id: 7, name: 'Гульнара Есенова', email: 'gulnara.e@example.com', role: 'Viewer', status: 'invited', joined: '2026-03-02' },
  { id: 8, name: 'Тимур Байжанов', email: 'timur.b@example.com', role: 'Editor', status: 'active', joined: '2024-09-22' },
  { id: 9, name: 'Жанна Оспанова', email: 'zhanna.o@example.com', role: 'Viewer', status: 'inactive', joined: '2023-05-30' },
  { id: 10, name: 'Марат Куанышев', email: 'marat.k@example.com', role: 'Admin', status: 'active', joined: '2025-10-17' },
]

// --- Мультилинейный график (Analytics) ---
export const analyticsMetrics = MONTHS.map((month, i) => ({
  month,
  sessions: Math.round(4200 + i * 260 + Math.random() * 400),
  pageViews: Math.round(11000 + i * 700 + Math.random() * 900),
  bounceRate: Math.round(48 - i * 0.6 + Math.random() * 4),
}))

// --- Воронка конверсии (Analytics funnel) ---
export const conversionFunnel = [
  { stage: 'Посетители', value: 24800 },
  { stage: 'Просмотр товара', value: 15600 },
  { stage: 'Добавили в корзину', value: 7400 },
  { stage: 'Оформили заказ', value: 3900 },
  { stage: 'Оплатили', value: 3120 },
]

// --- Прогресс-метрики (Analytics) ---
export const progressMetrics = [
  { label: 'Выполнение плана продаж', value: 78 },
  { label: 'Удержание клиентов', value: 91 },
  { label: 'Удовлетворённость (CSAT)', value: 86 },
  { label: 'Загрузка серверов', value: 64 },
]

export const CHART_COLORS = ['#8b5cf6', '#06b6d4', '#f59e0b', '#10b981', '#ef4444', '#3b82f6']
