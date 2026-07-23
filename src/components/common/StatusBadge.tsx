type StatusBadgeProps = {
  tone: 'success' | 'warning' | 'neutral'
  label: string
}

export function StatusBadge({ tone, label }: StatusBadgeProps) {
  const styles = {
    success: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    warning: 'border-amber-200 bg-amber-50 text-amber-700',
    neutral: 'border-slate-200 bg-slate-50 text-slate-700',
  }

  return <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${styles[tone]}`}>{label}</span>
}
