import type { ComplianceRecord, Trip } from './types'

export interface TripKpis {
  totalTrips: number
  totalVolumeDischargedLitres: number
  totalFreightRevenueGhs: number
  averageVariancePct: number | null
  delayedTrips: number
}

export function computeDashboardKpisFromTrips(trips: Trip[]): TripKpis {
  const variancePcts = trips.map((t) => t.variancePct).filter((v): v is number => v !== null)

  return {
    totalTrips: trips.length,
    totalVolumeDischargedLitres: trips.reduce((sum, t) => sum + (t.dischargedLitres ?? 0), 0),
    totalFreightRevenueGhs: trips.reduce((sum, t) => sum + (t.freightRevenueGhs ?? 0), 0),
    averageVariancePct:
      variancePcts.length > 0
        ? variancePcts.reduce((sum, v) => sum + v, 0) / variancePcts.length
        : null,
    delayedTrips: trips.filter((t) => t.status === 'Completed - Delayed').length,
  }
}

export interface DashboardKpis extends TripKpis {
  activeFleetSize: number
}

export function computeDashboardKpis(trips: Trip[], compliance: ComplianceRecord[]): DashboardKpis {
  return {
    ...computeDashboardKpisFromTrips(trips),
    activeFleetSize: compliance.length,
  }
}

export interface ComplianceKpis {
  expiredOrOverdue: number
  renewalsDueWithin30Days: number
  atWorkshop: number
}

export function computeComplianceKpis(compliance: ComplianceRecord[]): ComplianceKpis {
  return {
    expiredOrOverdue: compliance.filter((c) => c.overallAlert === 'EXPIRED / OVERDUE').length,
    renewalsDueWithin30Days: compliance.filter((c) => c.overallAlert === 'RENEW WITHIN 30 DAYS').length,
    atWorkshop: compliance.filter((c) => c.operatingStatus === 'At Workshop').length,
  }
}
