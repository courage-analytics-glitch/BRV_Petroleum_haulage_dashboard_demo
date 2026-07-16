import Papa from 'papaparse'
import complianceCsv from '../../data/compliance.csv?raw'
import type { ComplianceRecord, OperatingStatus, OverallAlert } from './types'
import { computeOverallAlert } from './alerts'

interface ComplianceRow {
  'BRV Reg No': string
  'Capacity (L)': string
  Compartments: string
  Insurer: string
  'Insurance Expiry': string
  'Insurance Days Left': string
  'NPA Permit Expiry': string
  'NPA Days Left': string
  'Calibration Expiry': string
  'Calibration Days Left': string
  'Last Service Date': string
  'Next Service Due': string
  'Service Days Left': string
  'Operating Status': string
  'Workshop Name': string
  'Workshop Reason': string
  'Workshop Expected Out': string
  'Overall Alert': string
}

function toDateOnly(value: string): string {
  return value.split(' ')[0]
}

function toCompliance(row: ComplianceRow): ComplianceRecord {
  const insuranceExpiry = toDateOnly(row['Insurance Expiry'])
  const npaPermitExpiry = toDateOnly(row['NPA Permit Expiry'])
  const calibrationExpiry = toDateOnly(row['Calibration Expiry'])

  const record: ComplianceRecord = {
    brvRegNo: row['BRV Reg No'],
    capacityLitres: Number(row['Capacity (L)']),
    compartments: row.Compartments ? Number(row.Compartments) : null,
    insurer: row.Insurer,
    insuranceExpiry,
    npaPermitExpiry,
    calibrationExpiry,
    lastServiceDate: toDateOnly(row['Last Service Date']),
    nextServiceDue: toDateOnly(row['Next Service Due']),
    operatingStatus: row['Operating Status'] as OperatingStatus,
    workshopName: row['Workshop Name'],
    workshopReason: row['Workshop Reason'],
    workshopExpectedOut: row['Workshop Expected Out']
      ? toDateOnly(row['Workshop Expected Out'])
      : '',
    overallAlert: row['Overall Alert'] as OverallAlert,
  }

  record.overallAlert = computeOverallAlert(record)
  return record
}

export function parseComplianceCsv(csvText: string): ComplianceRecord[] {
  const { data } = Papa.parse<ComplianceRow>(csvText, {
    header: true,
    skipEmptyLines: true,
  })
  return data.map(toCompliance)
}

let cached: ComplianceRecord[] | null = null

/** Compliance records parsed from the bundled local CSV, used as the offline/dev fallback. */
export function loadCompliance(): ComplianceRecord[] {
  if (cached) return cached
  cached = parseComplianceCsv(complianceCsv)
  return cached
}
