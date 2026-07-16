const TRIPS_SHEET_ID = import.meta.env.VITE_TRIPS_SHEET_ID as string | undefined
const TRIPS_SHEET_GID = import.meta.env.VITE_TRIPS_SHEET_GID as string | undefined
const COMPLIANCE_SHEET_ID = import.meta.env.VITE_COMPLIANCE_SHEET_ID as string | undefined
const COMPLIANCE_SHEET_GID = import.meta.env.VITE_COMPLIANCE_SHEET_GID as string | undefined

export const isSheetsConfigured = Boolean(TRIPS_SHEET_ID && COMPLIANCE_SHEET_ID)

// Omit gid unless explicitly set — each Sheet here is single-tab, and its
// actual tab gid isn't guaranteed to be 0 (e.g. after a "replace sheet" import).
// Google exports the first/only tab when gid is left off.
function sheetCsvUrl(sheetId: string, gid: string | undefined): string {
  const url = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv`
  return gid ? `${url}&gid=${gid}` : url
}

async function fetchCsv(url: string): Promise<string> {
  const response = await fetch(url, { cache: 'no-store' })
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`)
  }
  return response.text()
}

export async function fetchTripsCsv(): Promise<string> {
  if (!TRIPS_SHEET_ID) throw new Error('VITE_TRIPS_SHEET_ID is not configured')
  return fetchCsv(sheetCsvUrl(TRIPS_SHEET_ID, TRIPS_SHEET_GID))
}

export async function fetchComplianceCsv(): Promise<string> {
  if (!COMPLIANCE_SHEET_ID) throw new Error('VITE_COMPLIANCE_SHEET_ID is not configured')
  return fetchCsv(sheetCsvUrl(COMPLIANCE_SHEET_ID, COMPLIANCE_SHEET_GID))
}
