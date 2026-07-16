import type { Trip } from '../lib/types'
import { volumeByProduct, tripsByRegion } from '../lib/chartData'
import { computeDashboardKpisFromTrips } from '../lib/kpis'
import { formatDate, formatGhs, formatLitres, formatPercent } from '../lib/format'

interface ReportSummaryProps {
  trips: Trip[]
  dateFrom: string
  dateTo: string
}

export function ReportSummary({ trips, dateFrom, dateTo }: ReportSummaryProps) {
  const kpis = computeDashboardKpisFromTrips(trips)
  const byProduct = volumeByProduct(trips)
  const byRegion = tripsByRegion(trips)

  const rangeLabel =
    dateFrom || dateTo
      ? `${dateFrom ? formatDate(dateFrom) : 'Start'} – ${dateTo ? formatDate(dateTo) : 'Present'}`
      : 'All dates'

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 print:border-none print:p-0 print:shadow-none">
      <div className="mb-4 border-b border-slate-200 pb-4">
        <h2 className="text-lg font-semibold text-slate-900">BRV Petroleum Haulage — Trip Summary</h2>
        <p className="text-sm text-slate-500">{rangeLabel}</p>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <div>
          <div className="text-xs uppercase tracking-wide text-slate-500">Total Trips</div>
          <div className="text-xl font-semibold text-slate-900">
            {kpis.totalTrips.toLocaleString('en-US')}
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wide text-slate-500">Total Volume Discharged</div>
          <div className="text-xl font-semibold text-slate-900">
            {formatLitres(kpis.totalVolumeDischargedLitres)}
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wide text-slate-500">Total Freight Revenue</div>
          <div className="text-xl font-semibold text-slate-900">{formatGhs(kpis.totalFreightRevenueGhs)}</div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wide text-slate-500">Average Variance %</div>
          <div className="text-xl font-semibold text-slate-900">
            {kpis.averageVariancePct === null ? '—' : formatPercent(kpis.averageVariancePct)}
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wide text-slate-500">Delayed Trips</div>
          <div className="text-xl font-semibold text-slate-900">{kpis.delayedTrips.toLocaleString('en-US')}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Volume Discharged by Product
          </h3>
          <table className="w-full text-sm">
            <tbody>
              {byProduct.map((row) => (
                <tr key={row.product} className="border-b border-slate-100">
                  <td className="py-1 text-slate-700">{row.product}</td>
                  <td className="py-1 text-right tabular-nums text-slate-900">{formatLitres(row.litres)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Trips by Region</h3>
          <table className="w-full text-sm">
            <tbody>
              {byRegion.map((row) => (
                <tr key={row.region} className="border-b border-slate-100">
                  <td className="py-1 text-slate-700">{row.region}</td>
                  <td className="py-1 text-right tabular-nums text-slate-900">{row.trips}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
