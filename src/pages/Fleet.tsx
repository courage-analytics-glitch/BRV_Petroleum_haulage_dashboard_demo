import { useMemo, useState } from 'react'
import { FleetAlertBanner } from '../components/FleetAlertBanner'
import { FleetTable } from '../components/FleetTable'
import { FleetDetailPanel } from '../components/FleetDetailPanel'
import { useAppData } from '../lib/DataProvider'
import { computeFleetSummary, type FleetRow } from '../lib/fleetData'

export function Fleet() {
  const { trips, compliance } = useAppData()
  const fleetRows = useMemo(() => computeFleetSummary(trips, compliance), [trips, compliance])
  const [selectedRow, setSelectedRow] = useState<FleetRow | null>(null)

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Fleet</h1>
        <p className="text-sm text-slate-500">Per-truck trip totals and compliance status</p>
      </div>

      <FleetAlertBanner compliance={compliance} />

      <FleetTable rows={fleetRows} onRowClick={setSelectedRow} />

      {selectedRow && <FleetDetailPanel row={selectedRow} onClose={() => setSelectedRow(null)} />}
    </div>
  )
}
