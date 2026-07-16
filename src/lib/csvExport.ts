import type { Trip } from './types'

const EXPORT_COLUMNS: { header: string; value: (t: Trip) => string | number }[] = [
  { header: 'Trip ID', value: (t) => t.tripId },
  { header: 'BRV Reg No', value: (t) => t.brvRegNo },
  { header: 'Truck Make', value: (t) => t.truckMake },
  { header: 'Capacity (L)', value: (t) => t.capacityLitres },
  { header: 'Driver', value: (t) => t.driver },
  { header: 'Product', value: (t) => t.product },
  { header: 'Rate (GHS/L)', value: (t) => t.rateGhsPerLitre },
  { header: 'Loading Depot', value: (t) => t.loadingDepot },
  { header: 'Destination', value: (t) => t.destination },
  { header: 'Region', value: (t) => t.region },
  { header: 'Distance (km)', value: (t) => t.distanceKm },
  { header: 'Load Date', value: (t) => t.loadDate },
  { header: 'Discharge Date', value: (t) => t.dischargeDate ?? '' },
  { header: 'Loaded (L)', value: (t) => t.loadedLitres },
  { header: 'Discharged (L)', value: (t) => t.dischargedLitres ?? '' },
  { header: 'Variance (L)', value: (t) => t.varianceLitres ?? '' },
  { header: 'Variance %', value: (t) => (t.variancePct ?? '') },
  { header: 'Duration (hrs)', value: (t) => t.durationHours },
  { header: 'Freight Revenue (GHS)', value: (t) => t.freightRevenueGhs ?? '' },
  { header: 'Waybill No', value: (t) => t.waybillNo },
  { header: 'NPA Permit No', value: (t) => t.npaPermitNo },
  { header: 'Status', value: (t) => t.status },
]

function escapeCsvField(value: string | number): string {
  const str = String(value)
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

export function tripsToCsv(trips: Trip[]): string {
  const header = EXPORT_COLUMNS.map((c) => escapeCsvField(c.header)).join(',')
  const rows = trips.map((t) => EXPORT_COLUMNS.map((c) => escapeCsvField(c.value(t))).join(','))
  return [header, ...rows].join('\r\n')
}

export function downloadCsv(filename: string, csvContent: string): void {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
