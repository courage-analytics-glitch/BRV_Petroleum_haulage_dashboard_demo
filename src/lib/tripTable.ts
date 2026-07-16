import type { Trip, TripStatus } from './types'

export const ALL = 'All' as const

export interface TripFilters {
  search: string
  dateFrom: string
  dateTo: string
  product: string
  region: string
  depot: string
  truck: string
  driver: string
  status: string
}

export const EMPTY_TRIP_FILTERS: TripFilters = {
  search: '',
  dateFrom: '',
  dateTo: '',
  product: ALL,
  region: ALL,
  depot: ALL,
  truck: ALL,
  driver: ALL,
  status: ALL,
}

export function uniqueSorted(values: string[]): string[] {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b))
}

export function applyTripFilters(trips: Trip[], filters: TripFilters): Trip[] {
  const search = filters.search.trim().toLowerCase()

  return trips.filter((t) => {
    if (filters.dateFrom && t.loadDate < filters.dateFrom) return false
    if (filters.dateTo && t.loadDate > filters.dateTo) return false
    if (filters.product !== ALL && t.product !== filters.product) return false
    if (filters.region !== ALL && t.region !== filters.region) return false
    if (filters.depot !== ALL && t.loadingDepot !== filters.depot) return false
    if (filters.truck !== ALL && t.brvRegNo !== filters.truck) return false
    if (filters.driver !== ALL && t.driver !== filters.driver) return false
    if (filters.status !== ALL && t.status !== (filters.status as TripStatus)) return false

    if (search) {
      const haystack = [
        t.tripId,
        t.brvRegNo,
        t.driver,
        t.destination,
        t.loadingDepot,
        t.waybillNo,
        t.npaPermitNo,
      ]
        .join(' ')
        .toLowerCase()
      if (!haystack.includes(search)) return false
    }

    return true
  })
}

export type TripSortKey =
  | 'tripId'
  | 'brvRegNo'
  | 'product'
  | 'loadingDepot'
  | 'destination'
  | 'region'
  | 'loadDate'
  | 'dischargeDate'
  | 'loadedLitres'
  | 'dischargedLitres'
  | 'variancePct'
  | 'freightRevenueGhs'
  | 'status'

export interface TripSort {
  key: TripSortKey
  direction: 'asc' | 'desc'
}

function compareValues(a: string | number, b: string | number): number {
  if (typeof a === 'number' && typeof b === 'number') return a - b
  return String(a).localeCompare(String(b))
}

export function sortTrips(trips: Trip[], sort: TripSort): Trip[] {
  const withValue = trips.filter((t) => t[sort.key] !== null)
  const withoutValue = trips.filter((t) => t[sort.key] === null)

  const sorted = [...withValue].sort((a, b) =>
    compareValues(a[sort.key] as string | number, b[sort.key] as string | number),
  )
  const ordered = sort.direction === 'asc' ? sorted : sorted.reverse()

  // Trips missing this field (e.g. In Transit trips have no variance/discharge data yet)
  // always sink to the bottom, regardless of sort direction.
  return [...ordered, ...withoutValue]
}
