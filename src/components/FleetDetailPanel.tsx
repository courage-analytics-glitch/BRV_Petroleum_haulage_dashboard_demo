import type { FleetRow } from '../lib/fleetData'
import { formatDate, formatLitres, formatPercent } from '../lib/format'

interface FleetDetailPanelProps {
  row: FleetRow
  onClose: () => void
}

const ALERT_CLASSES: Record<string, string> = {
  'EXPIRED / OVERDUE': 'bg-red-100 text-red-800',
  'RENEW WITHIN 30 DAYS': 'bg-amber-100 text-amber-800',
  'DUE WITHIN 90 DAYS': 'bg-blue-100 text-blue-800',
  OK: 'bg-green-100 text-green-800',
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-slate-500">{label}</div>
      <div className="text-sm font-medium text-slate-800">{value}</div>
    </div>
  )
}

export function FleetDetailPanel({ row, onClose }: FleetDetailPanelProps) {
  const c = row.compliance

  return (
    <div
      className="fixed inset-0 z-20 flex items-start justify-center overflow-y-auto bg-slate-900/40 p-6"
      onClick={onClose}
    >
      <div className="w-full max-w-2xl rounded-lg bg-white shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">{row.brvRegNo}</h2>
            <p className="text-sm text-slate-500">{row.truckMake}</p>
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
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Fleet Summary
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <Field label="Capacity" value={formatLitres(row.capacityLitres)} />
              <Field label="Compartments" value={row.compartments === null ? '—' : String(row.compartments)} />
              <Field label="Trips" value={row.tripCount.toLocaleString('en-US')} />
              <Field label="Total Volume Hauled" value={formatLitres(row.totalVolumeHauledLitres)} />
              <Field
                label="Avg Variance %"
                value={row.avgVariancePct === null ? '—' : formatPercent(row.avgVariancePct)}
              />
              <Field label="Operating Status" value={c?.operatingStatus ?? '—'} />
            </div>
          </div>

          {c && (
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Compliance
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium normal-case ${ALERT_CLASSES[c.overallAlert]}`}>
                  {c.overallAlert}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                <Field label="Insurer" value={c.insurer} />
                <Field label="Insurance Expiry" value={formatDate(c.insuranceExpiry)} />
                <Field label="NPA Permit Expiry" value={formatDate(c.npaPermitExpiry)} />
                <Field label="Calibration Expiry" value={formatDate(c.calibrationExpiry)} />
                <Field label="Last Service" value={formatDate(c.lastServiceDate)} />
                <Field label="Next Service Due" value={formatDate(c.nextServiceDue)} />
              </div>
            </div>
          )}

          {c?.operatingStatus === 'At Workshop' && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-amber-800">
                At Workshop
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                <Field label="Workshop" value={c.workshopName} />
                <Field label="Reason" value={c.workshopReason} />
                <Field
                  label="Expected Back"
                  value={c.workshopExpectedOut ? formatDate(c.workshopExpectedOut) : '—'}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
