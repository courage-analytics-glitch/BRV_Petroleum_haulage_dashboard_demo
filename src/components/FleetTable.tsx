import type { FleetRow } from '../lib/fleetData'
import { formatLitres, formatPercent } from '../lib/format'

const ALERT_DOT: Record<string, string> = {
  'EXPIRED / OVERDUE': 'bg-red-500',
  'RENEW WITHIN 30 DAYS': 'bg-amber-500',
  'DUE WITHIN 90 DAYS': 'bg-blue-400',
  OK: 'bg-green-500',
}

interface FleetTableProps {
  rows: FleetRow[]
  onRowClick: (row: FleetRow) => void
}

export function FleetTable({ rows, onRowClick }: FleetTableProps) {
  return (
    <div className="overflow-auto rounded-lg border border-slate-200 bg-white">
      <table className="w-full min-w-[900px] border-collapse text-sm">
        <thead className="bg-slate-50">
          <tr>
            {[
              'BRV Reg No',
              'Make',
              'Capacity (L)',
              'Compartments',
              'Trips',
              'Total Volume Hauled (L)',
              'Avg Variance %',
              'Compliance',
            ].map((label, i) => (
              <th
                key={label}
                className={`whitespace-nowrap border-b border-slate-200 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500 ${
                  i >= 2 && i <= 6 ? 'text-right' : 'text-left'
                }`}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.brvRegNo}
              className="cursor-pointer border-b border-slate-100 hover:bg-slate-50"
              onClick={() => onRowClick(row)}
            >
              <td className="whitespace-nowrap px-3 py-1.5 font-medium text-slate-800">{row.brvRegNo}</td>
              <td className="whitespace-nowrap px-3 py-1.5">{row.truckMake}</td>
              <td className="whitespace-nowrap px-3 py-1.5 text-right tabular-nums">
                {row.capacityLitres.toLocaleString('en-US')}
              </td>
              <td className="whitespace-nowrap px-3 py-1.5 text-right tabular-nums">
                {row.compartments ?? '—'}
              </td>
              <td className="whitespace-nowrap px-3 py-1.5 text-right tabular-nums">{row.tripCount}</td>
              <td className="whitespace-nowrap px-3 py-1.5 text-right tabular-nums">
                {formatLitres(row.totalVolumeHauledLitres)}
              </td>
              <td
                className={`whitespace-nowrap px-3 py-1.5 text-right tabular-nums ${
                  row.worseThanFleetAverage ? 'font-semibold text-red-700' : ''
                }`}
              >
                {row.avgVariancePct === null ? '—' : formatPercent(row.avgVariancePct)}
                {row.worseThanFleetAverage ? ' ▼' : ''}
              </td>
              <td className="whitespace-nowrap px-3 py-1.5">
                {row.compliance && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                    <span className={`h-2 w-2 rounded-full ${ALERT_DOT[row.compliance.overallAlert]}`} />
                    {row.compliance.overallAlert}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
