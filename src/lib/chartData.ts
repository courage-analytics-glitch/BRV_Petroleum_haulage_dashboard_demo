import { LOSS_TOLERANCE_PCT } from './constants'
import type { Trip } from './types'

export interface VolumeByProductPoint {
  product: string
  litres: number
}

export function volumeByProduct(trips: Trip[]): VolumeByProductPoint[] {
  const totals = new Map<string, number>()
  for (const t of trips) {
    if (t.dischargedLitres === null) continue
    totals.set(t.product, (totals.get(t.product) ?? 0) + t.dischargedLitres)
  }
  return [...totals.entries()].map(([product, litres]) => ({ product, litres }))
}

export interface TripsByRegionPoint {
  region: string
  trips: number
}

export function tripsByRegion(trips: Trip[]): TripsByRegionPoint[] {
  const counts = new Map<string, number>()
  for (const t of trips) {
    counts.set(t.region, (counts.get(t.region) ?? 0) + 1)
  }
  return [...counts.entries()]
    .map(([region, count]) => ({ region, trips: count }))
    .sort((a, b) => b.trips - a.trips)
}

export interface RevenueByMonthPoint {
  month: string
  revenueGhs: number
}

export function revenueByMonth(trips: Trip[]): RevenueByMonthPoint[] {
  const totals = new Map<string, number>()
  for (const t of trips) {
    if (t.freightRevenueGhs === null) continue
    const month = t.loadDate.slice(0, 7)
    totals.set(month, (totals.get(month) ?? 0) + t.freightRevenueGhs)
  }
  return [...totals.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, revenueGhs]) => ({ month, revenueGhs }))
}

export interface VariancePoint {
  tripId: string
  loadDate: string
  variancePct: number
  belowTolerance: boolean
}

export function varianceTrend(trips: Trip[]): VariancePoint[] {
  return trips
    .filter((t): t is Trip & { variancePct: number } => t.variancePct !== null)
    .map((t) => ({
      tripId: t.tripId,
      loadDate: t.loadDate,
      variancePct: t.variancePct,
      belowTolerance: t.variancePct < LOSS_TOLERANCE_PCT,
    }))
    .sort((a, b) => a.loadDate.localeCompare(b.loadDate))
}
