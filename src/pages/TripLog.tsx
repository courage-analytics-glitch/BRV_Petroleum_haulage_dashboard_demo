import { useMemo, useState } from 'react'
import { TripFiltersBar } from '../components/TripFilters'
import { TripTable } from '../components/TripTable'
import { TripDetailPanel } from '../components/TripDetailPanel'
import { useAppData } from '../lib/DataProvider'
import { LOSS_TOLERANCE_PCT } from '../lib/constants'
import {
  EMPTY_TRIP_FILTERS,
  applyTripFilters,
  sortTrips,
  uniqueSorted,
  type TripFilters,
  type TripSort,
} from '../lib/tripTable'
import type { Trip } from '../lib/types'

export function TripLog() {
  const { trips } = useAppData()
  const [filters, setFilters] = useState<TripFilters>(EMPTY_TRIP_FILTERS)
  const [sort, setSort] = useState<TripSort>({ key: 'loadDate', direction: 'desc' })
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null)

  const options = useMemo(
    () => ({
      products: uniqueSorted(trips.map((t) => t.product)),
      regions: uniqueSorted(trips.map((t) => t.region)),
      depots: uniqueSorted(trips.map((t) => t.loadingDepot)),
      trucks: uniqueSorted(trips.map((t) => t.brvRegNo)),
      drivers: uniqueSorted(trips.map((t) => t.driver)),
      statuses: uniqueSorted(trips.map((t) => t.status)),
    }),
    [trips],
  )

  const filteredTrips = useMemo(() => applyTripFilters(trips, filters), [trips, filters])
  const visibleTrips = useMemo(() => sortTrips(filteredTrips, sort), [filteredTrips, sort])

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Trip Log</h1>
        <p className="text-sm text-slate-500">Every haul, filterable and sortable</p>
      </div>

      <TripFiltersBar
        filters={filters}
        onChange={setFilters}
        resultCount={visibleTrips.length}
        {...options}
      />

      <TripTable
        trips={visibleTrips}
        sort={sort}
        onSortChange={setSort}
        onRowClick={setSelectedTrip}
        lossTolerancePct={LOSS_TOLERANCE_PCT}
      />

      {selectedTrip && <TripDetailPanel trip={selectedTrip} onClose={() => setSelectedTrip(null)} />}
    </div>
  )
}
