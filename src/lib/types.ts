export type Product = 'PMS' | 'AGO' | 'LPG' | 'DPK'

export type TripStatus =
  | 'Completed'
  | 'Completed - Delayed'
  | 'Completed - Short Delivery'
  | 'In Transit'

export interface Trip {
  tripId: string
  brvRegNo: string
  truckMake: string
  capacityLitres: number
  driver: string
  product: Product
  rateGhsPerLitre: number
  loadingDepot: string
  destination: string
  region: string
  distanceKm: number
  loadDate: string
  dischargeDate: string | null
  loadedLitres: number
  dischargedLitres: number | null
  varianceLitres: number | null
  variancePct: number | null
  durationHours: number
  freightRevenueGhs: number | null
  waybillNo: string
  npaPermitNo: string
  status: TripStatus
}

export type OperatingStatus = 'Active' | 'At Workshop' | 'Out of Service'

export type OverallAlert =
  | 'EXPIRED / OVERDUE'
  | 'RENEW WITHIN 30 DAYS'
  | 'DUE WITHIN 90 DAYS'
  | 'OK'

export interface ComplianceRecord {
  brvRegNo: string
  capacityLitres: number
  compartments: number | null
  insurer: string
  insuranceExpiry: string
  npaPermitExpiry: string
  calibrationExpiry: string
  lastServiceDate: string
  nextServiceDue: string
  operatingStatus: OperatingStatus
  workshopName: string
  workshopReason: string
  workshopExpectedOut: string
  overallAlert: OverallAlert
}
