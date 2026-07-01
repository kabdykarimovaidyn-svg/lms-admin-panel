const STYLES = {
  success: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400',
  active: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400',
  pending: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400',
  invited: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400',
  failed: 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400',
  inactive: 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400',
}

const LABELS = {
  success: 'Успешно',
  active: 'Активен',
  pending: 'В ожидании',
  invited: 'Приглашён',
  failed: 'Ошибка',
  inactive: 'Неактивен',
}

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${STYLES[status] ?? STYLES.inactive}`}>
      {LABELS[status] ?? status}
    </span>
  )
}
