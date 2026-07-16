import { StatusBadge } from './StatusBadge'
import type { Trip } from '../lib/types'
import { formatDate, formatGhs, formatLitres, formatPercent } from '../lib/format'

interface TripDetailPanelProps {
  trip: Trip
  onClose: () => void
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-slate-500">{label}</div>
      <div className="text-sm font-medium text-slate-800">{value}</div>
    </div>
  )
}

export function TripDetailPanel({ trip, onClose }: TripDetailPanelProps) {
  return (
    <div
      className="fixed inset-0 z-20 flex items-start justify-center overflow-y-auto bg-slate-900/40 p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-lg bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">{trip.tripId}</h2>
            <p className="text-sm text-slate-500">
              {trip.brvRegNo} &middot; {trip.driver}
            </p>
          </div>
          <button
            type="button"
            className="rounded px-2 py-1 text-sm text-slate-500 hover:bg-slate-100"
            onClick={onClose}
          >
            Close
          </button>
        </div>

        <div className="space-y-5 px-5 py-4">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <Field label="Waybill No" value={trip.waybillNo} />
            <Field label="NPA Permit No" value={trip.npaPermitNo} />
            <div>
              <div className="text-xs uppercase tracking-wide text-slate-500">Status</div>
              <StatusBadge status={trip.status} />
            </div>
            <Field label="Product" value={trip.product} />
            <Field label="Rate (GHS/L)" value={trip.rateGhsPerLitre.toFixed(2)} />
            <Field label="Distance" value={`${trip.distanceKm.toLocaleString('en-US')} km`} />
            <Field label="Loaded" value={formatLitres(trip.loadedLitres)} />
            <Field
              label="Discharged"
              value={trip.dischargedLitres === null ? '—' : formatLitres(trip.dischargedLitres)}
            />
            <Field
              label="Variance"
              value={trip.variancePct === null ? '—' : formatPercent(trip.variancePct)}
            />
            <Field
              label="Freight Revenue"
              value={trip.freightRevenueGhs === null ? '—' : formatGhs(trip.freightRevenueGhs)}
            />
          </div>

          <div>
            <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Trip Timeline
            </div>
            <ol className="relative ml-2 space-y-6 border-l-2 border-slate-200 pl-5">
              <li>
                <div className="absolute -left-[9px] h-4 w-4 rounded-full border-2 border-white bg-blue-500" />
                <div className="text-sm font-medium text-slate-800">Loaded at {trip.loadingDepot}</div>
                <div className="text-xs text-slate-500">{formatDate(trip.loadDate)}</div>
              </li>
              <li>
                <div className="absolute -left-[9px] h-4 w-4 rounded-full border-2 border-white bg-slate-300" />
                <div className="text-sm font-medium text-slate-800">
                  In transit to {trip.destination} ({trip.region})
                </div>
                <div className="text-xs text-slate-500">{trip.distanceKm.toLocaleString('en-US')} km</div>
              </li>
              <li>
                <div
                  className={`absolute -left-[9px] h-4 w-4 rounded-full border-2 border-white ${
                    trip.dischargeDate ? 'bg-green-500' : 'bg-slate-300'
                  }`}
                />
                <div className="text-sm font-medium text-slate-800">
                  {trip.dischargeDate ? `Discharged at ${trip.destination}` : 'Awaiting discharge'}
                </div>
                <div className="text-xs text-slate-500">
                  {trip.dischargeDate ? formatDate(trip.dischargeDate) : 'In transit'}
                  {trip.dischargeDate ? ` · ${trip.durationHours.toFixed(1)} hrs total` : ''}
                </div>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}
