import type { ComplianceRecord, Trip } from './types'

export interface FleetRow {
  brvRegNo: string
  truckMake: string
  capacityLitres: number
  compartments: number | null
  tripCount: number
  totalVolumeHauledLitres: number
  avgVariancePct: number | null
  worseThanFleetAverage: boolean
  compliance: ComplianceRecord | null
}

export function computeFleetSummary(trips: Trip[], compliance: ComplianceRecord[]): FleetRow[] {
  const variancePcts = trips.map((t) => t.variancePct).filter((v): v is number => v !== null)
  const fleetAvgVariancePct =
    variancePcts.reduce((sum, v) => sum + v, 0) / variancePcts.length

  const complianceByTruck = new Map(compliance.map((c) => [c.brvRegNo, c]))

  const truckRegNos = [...new Set(trips.map((t) => t.brvRegNo))].sort((a, b) => a.localeCompare(b))

  return truckRegNos.map((brvRegNo) => {
    const truckTrips = trips.filter((t) => t.brvRegNo === brvRegNo)
    const truckVariances = truckTrips
      .map((t) => t.variancePct)
      .filter((v): v is number => v !== null)
    const avgVariancePct =
      truckVariances.length > 0
        ? truckVariances.reduce((sum, v) => sum + v, 0) / truckVariances.length
        : null

    return {
      brvRegNo,
      truckMake: truckTrips[0].truckMake,
      capacityLitres: truckTrips[0].capacityLitres,
      compartments: complianceByTruck.get(brvRegNo)?.compartments ?? null,
      tripCount: truckTrips.length,
      totalVolumeHauledLitres: truckTrips.reduce(
        (sum, t) => sum + (t.dischargedLitres ?? 0),
        0,
      ),
      avgVariancePct,
      worseThanFleetAverage: avgVariancePct !== null && avgVariancePct < fleetAvgVariancePct,
      compliance: complianceByTruck.get(brvRegNo) ?? null,
    }
  })
}
