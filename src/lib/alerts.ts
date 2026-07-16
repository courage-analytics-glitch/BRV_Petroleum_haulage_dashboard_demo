import type { ComplianceRecord, OverallAlert } from './types'

const DAY_MS = 24 * 60 * 60 * 1000

export function daysUntil(dateStr: string, reference: Date): number {
  const target = new Date(`${dateStr}T00:00:00`)
  const start = new Date(reference.getFullYear(), reference.getMonth(), reference.getDate())
  return Math.round((target.getTime() - start.getTime()) / DAY_MS)
}

export function soonestExpiryDays(
  record: Pick<ComplianceRecord, 'insuranceExpiry' | 'npaPermitExpiry' | 'calibrationExpiry'>,
  reference: Date = new Date(),
): number {
  return Math.min(
    daysUntil(record.insuranceExpiry, reference),
    daysUntil(record.npaPermitExpiry, reference),
    daysUntil(record.calibrationExpiry, reference),
  )
}

export function computeOverallAlert(
  record: Pick<ComplianceRecord, 'insuranceExpiry' | 'npaPermitExpiry' | 'calibrationExpiry'>,
  reference: Date = new Date(),
): OverallAlert {
  const soonest = soonestExpiryDays(record, reference)

  if (soonest < 0) return 'EXPIRED / OVERDUE'
  if (soonest <= 30) return 'RENEW WITHIN 30 DAYS'
  if (soonest <= 90) return 'DUE WITHIN 90 DAYS'
  return 'OK'
}
