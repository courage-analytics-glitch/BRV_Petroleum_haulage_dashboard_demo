import Papa from 'papaparse'
import tripsCsv from '../../data/trips.csv?raw'
import type { Product, Trip, TripStatus } from './types'

interface TripRow {
  'Trip ID': string
  'BRV Reg No': string
  'Truck Make': string
  'Capacity (L)': string
  Driver: string
  Product: string
  'Rate (GHS/L)': string
  'Loading Depot': string
  Destination: string
  Region: string
  'Distance (km)': string
  'Load Date': string
  'Discharge Date': string
  'Loaded (L)': string
  'Discharged (L)': string
  'Variance (L)': string
  'Variance %': string
  'Duration (hrs)': string
  'Freight Revenue (GHS)': string
  'Waybill No': string
  'NPA Permit No': string
  Status: string
}

function toNumber(value: string): number {
  return Number(value)
}

function toNullableNumber(value: string): number | null {
  return value === '' ? null : Number(value)
}

function toNullableString(value: string): string | null {
  return value === '' ? null : value
}

function toTrip(row: TripRow): Trip {
  return {
    tripId: row['Trip ID'],
    brvRegNo: row['BRV Reg No'],
    truckMake: row['Truck Make'],
    capacityLitres: toNumber(row['Capacity (L)']),
    driver: row.Driver,
    product: row.Product as Product,
    rateGhsPerLitre: toNumber(row['Rate (GHS/L)']),
    loadingDepot: row['Loading Depot'],
    destination: row.Destination,
    region: row.Region,
    distanceKm: toNumber(row['Distance (km)']),
    loadDate: row['Load Date'],
    dischargeDate: toNullableString(row['Discharge Date']),
    loadedLitres: toNumber(row['Loaded (L)']),
    dischargedLitres: toNullableNumber(row['Discharged (L)']),
    varianceLitres: toNullableNumber(row['Variance (L)']),
    variancePct: toNullableNumber(row['Variance %']),
    durationHours: toNumber(row['Duration (hrs)']),
    freightRevenueGhs: toNullableNumber(row['Freight Revenue (GHS)']),
    waybillNo: row['Waybill No'],
    npaPermitNo: row['NPA Permit No'],
    status: row.Status as TripStatus,
  }
}

export function parseTripsCsv(csvText: string): Trip[] {
  const { data } = Papa.parse<TripRow>(csvText, {
    header: true,
    skipEmptyLines: true,
  })
  return data.map(toTrip)
}

let cached: Trip[] | null = null

/** Trips parsed from the bundled local CSV, used as the offline/dev fallback. */
export function loadTrips(): Trip[] {
  if (cached) return cached
  cached = parseTripsCsv(tripsCsv)
  return cached
}
