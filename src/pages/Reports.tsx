import { useMemo, useState } from 'react'
import { TripFiltersBar } from '../components/TripFilters'
import { ReportSummary } from '../components/ReportSummary'
import { useAppData } from '../lib/DataProvider'
import { downloadCsv, tripsToCsv } from '../lib/csvExport'
import { EMPTY_TRIP_FILTERS, applyTripFilters, uniqueSorted, type TripFilters } from '../lib/tripTable'

export function Reports() {
  const { trips } = useAppData()

  const [exportFilters, setExportFilters] = useState<TripFilters>(EMPTY_TRIP_FILTERS)
  const [summaryFrom, setSummaryFrom] = useState('')
  const [summaryTo, setSummaryTo] = useState('')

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

  const filteredTrips = useMemo(() => applyTripFilters(trips, exportFilters), [trips, exportFilters])

  const summaryTrips = useMemo(
    () => applyTripFilters(trips, { ...EMPTY_TRIP_FILTERS, dateFrom: summaryFrom, dateTo: summaryTo }),
    [trips, summaryFrom, summaryTo],
  )

  function handleExport() {
    const csv = tripsToCsv(filteredTrips)
    const stamp = new Date().toISOString().slice(0, 10)
    downloadCsv(`brv-trip-log-${stamp}.csv`, csv)
  }

  return (
    <div className="space-y-8">
      <div className="no-print">
        <h1 className="text-xl font-semibold text-slate-900">Reports</h1>
        <p className="text-sm text-slate-500">Export trip data and print date-range summaries</p>
      </div>

      <section className="no-print space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Export Filtered Trip Data
        </h2>
        <TripFiltersBar
          filters={exportFilters}
          onChange={setExportFilters}
          resultCount={filteredTrips.length}
          {...options}
        />
        <button
          type="button"
          className="rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          onClick={handleExport}
          disabled={filteredTrips.length === 0}
        >
          Export {filteredTrips.length.toLocaleString('en-US')} trip
          {filteredTrips.length === 1 ? '' : 's'} to CSV
        </button>
      </section>

      <section className="space-y-3">
        <div className="no-print flex flex-wrap items-end gap-3">
          <h2 className="mr-auto text-sm font-semibold uppercase tracking-wide text-slate-500">
            Print Summary
          </h2>
          <label className="flex flex-col gap-1 text-xs text-slate-500">
            From
            <input
              type="date"
              className="rounded border border-slate-300 px-2 py-1.5 text-sm text-slate-800"
              value={summaryFrom}
              onChange={(e) => setSummaryFrom(e.target.value)}
            />
          </label>
          <label className="flex flex-col gap-1 text-xs text-slate-500">
            To
            <input
              type="date"
              className="rounded border border-slate-300 px-2 py-1.5 text-sm text-slate-800"
              value={summaryTo}
              onChange={(e) => setSummaryTo(e.target.value)}
            />
          </label>
          <button
            type="button"
            className="rounded border border-slate-300 px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            onClick={() => window.print()}
          >
            Print
          </button>
        </div>

        <ReportSummary trips={summaryTrips} dateFrom={summaryFrom} dateTo={summaryTo} />
      </section>
    </div>
  )
}
