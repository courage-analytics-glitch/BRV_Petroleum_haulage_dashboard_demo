interface KpiCardProps {
  label: string
  value: string
  tone?: 'default' | 'warn' | 'danger'
}

const toneClasses: Record<NonNullable<KpiCardProps['tone']>, string> = {
  default: 'border-slate-200 bg-white',
  warn: 'border-amber-300 bg-amber-50',
  danger: 'border-red-300 bg-red-50',
}

export function KpiCard({ label, value, tone = 'default' }: KpiCardProps) {
  return (
    <div className={`rounded-lg border px-4 py-3 ${toneClasses[tone]}`}>
      <div className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-1 text-2xl font-semibold text-slate-900">{value}</div>
    </div>
  )
}
