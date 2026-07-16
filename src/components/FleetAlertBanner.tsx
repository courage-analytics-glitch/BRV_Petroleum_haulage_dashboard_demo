import { soonestExpiryDays } from '../lib/alerts'
import type { ComplianceRecord } from '../lib/types'

interface FleetAlertBannerProps {
  compliance: ComplianceRecord[]
}

const ALERT_STYLES: Record<'EXPIRED / OVERDUE' | 'RENEW WITHIN 30 DAYS', string> = {
  'EXPIRED / OVERDUE': 'bg-red-100 text-red-800',
  'RENEW WITHIN 30 DAYS': 'bg-amber-100 text-amber-800',
}

function expiryLabel(days: number): string {
  if (days < 0) return `expired ${Math.abs(days)} day${Math.abs(days) === 1 ? '' : 's'} ago`
  if (days === 0) return 'expires today'
  return `due in ${days} day${days === 1 ? '' : 's'}`
}

export function FleetAlertBanner({ compliance }: FleetAlertBannerProps) {
  const urgent = compliance
    .filter(
      (c): c is ComplianceRecord & { overallAlert: 'EXPIRED / OVERDUE' | 'RENEW WITHIN 30 DAYS' } =>
        c.overallAlert === 'EXPIRED / OVERDUE' || c.overallAlert === 'RENEW WITHIN 30 DAYS',
    )
    .sort((a, b) => soonestExpiryDays(a) - soonestExpiryDays(b))

  if (urgent.length === 0) return null

  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-3">
      <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-red-800">
        {urgent.length} truck{urgent.length === 1 ? '' : 's'} need compliance attention
      </div>
      <ul className="space-y-1.5">
        {urgent.map((c) => (
          <li key={c.brvRegNo} className="flex flex-wrap items-center gap-2 text-sm">
            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${ALERT_STYLES[c.overallAlert]}`}>
              {c.overallAlert}
            </span>
            <span className="font-medium text-slate-800">{c.brvRegNo}</span>
            <span className="text-slate-500">soonest document {expiryLabel(soonestExpiryDays(c))}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
