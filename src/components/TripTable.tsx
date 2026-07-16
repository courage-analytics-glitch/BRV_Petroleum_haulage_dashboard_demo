import { StatusBadge } from './StatusBadge'
import type { Trip } from '../lib/types'
import type { TripSort, TripSortKey } from '../lib/tripTable'
import { formatDate } from '../lib/format'

interface Column {
  key: TripSortKey
  label: string
  align?: 'right'
}

const COLUMNS: Column[] = [
  { key: 'tripId', label: 'Trip ID' },
  { key: 'brvRegNo', label: 'Truck' },
  { key: 'product', label: 'Product' },
  { key: 'loadingDepot', label: 'Depot' },
  { key: 'destination', label: 'Destination' },
  { key: 'region', label: 'Region' },
  { key: 'loadDate', label: 'Load Date' },
  { key: 'dischargeDate', label: 'Discharge Date' },
  { key: 'loadedLitres', label: 'Loaded (L)', align: 'right' },
  { key: 'dischargedLitres', label: 'Discharged (L)', align: 'right' },
  { key: 'variancePct', label: 'Variance %', align: 'right' },
  { key: 'freightRevenueGhs', label: 'Revenue (GHS)', align: 'right' },
  { key: 'status', label: 'Status' },
]

interface TripTableProps {
  trips: Trip[]
  sort: TripSort
  onSortChange: (sort: TripSort) => void
  onRowClick: (trip: Trip) => void
  lossTolerancePct: number
}

export function TripTable({ trips, sort, onSortChange, onRowClick, lossTolerancePct }: TripTableProps) {
  function toggleSort(key: TripSortKey) {
    if (sort.key === key) {
      onSortChange({ key, direction: sort.direction === 'asc' ? 'desc' : 'asc' })
    } else {
      onSortChange({ key, direction: 'asc' })
    }
  }

  return (
    <div className="max-h-[70vh] overflow-auto rounded-lg border border-slate-200 bg-white">
      <table className="w-full min-w-[1100px] border-collapse text-sm">
        <thead className="sticky top-0 z-10 bg-slate-50">
          <tr>
            {COLUMNS.map((col) => (
              <th
                key={col.key}
                className={`cursor-pointer select-none whitespace-nowrap border-b border-slate-200 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500 hover:text-slate-800 ${
                  col.align === 'right' ? 'text-right' : 'text-left'
                }`}
                onClick={() => toggleSort(col.key)}
              >
                {col.label}
                {sort.key === col.key ? (sort.direction === 'asc' ? ' ▲' : ' ▼') : ''}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {trips.map((trip) => {
            const flagged = trip.variancePct !== null && trip.variancePct < lossTolerancePct
            return (
              <tr
                key={trip.tripId}
                className={`cursor-pointer border-b border-slate-100 hover:bg-slate-50 ${flagged ? 'bg-red-50/60' : ''}`}
                onClick={() => onRowClick(trip)}
              >
                <td className="whitespace-nowrap px-3 py-1.5 font-medium text-slate-800">{trip.tripId}</td>
                <td className="whitespace-nowrap px-3 py-1.5">{trip.brvRegNo}</td>
                <td className="whitespace-nowrap px-3 py-1.5">{trip.product}</td>
                <td className="whitespace-nowrap px-3 py-1.5">{trip.loadingDepot}</td>
                <td className="whitespace-nowrap px-3 py-1.5">{trip.destination}</td>
                <td className="whitespace-nowrap px-3 py-1.5">{trip.region}</td>
                <td className="whitespace-nowrap px-3 py-1.5">{formatDate(trip.loadDate)}</td>
                <td className="whitespace-nowrap px-3 py-1.5">
                  {trip.dischargeDate ? formatDate(trip.dischargeDate) : '—'}
                </td>
                <td className="whitespace-nowrap px-3 py-1.5 text-right tabular-nums">
                  {trip.loadedLitres.toLocaleString('en-US')}
                </td>
                <td className="whitespace-nowrap px-3 py-1.5 text-right tabular-nums">
                  {trip.dischargedLitres === null ? '—' : trip.dischargedLitres.toLocaleString('en-US')}
                </td>
                <td
                  className={`whitespace-nowrap px-3 py-1.5 text-right tabular-nums ${
                    flagged ? 'font-semibold text-red-700' : ''
                  }`}
                >
                  {trip.variancePct === null ? '—' : `${(trip.variancePct * 100).toFixed(2)}%`}
                </td>
                <td className="whitespace-nowrap px-3 py-1.5 text-right tabular-nums">
                  {trip.freightRevenueGhs === null
                    ? '—'
                    : Math.round(trip.freightRevenueGhs).toLocaleString('en-US')}
                </td>
                <td className="whitespace-nowrap px-3 py-1.5">
                  <StatusBadge status={trip.status} />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {trips.length === 0 && (
        <div className="p-6 text-center text-sm text-slate-500">No trips match the current filters.</div>
      )}
    </div>
  )
}
