import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { loadTrips } from './loadTrips'
import { loadCompliance } from './loadCompliance'
import { parseTripsCsv } from './loadTrips'
import { parseComplianceCsv } from './loadCompliance'
import { fetchComplianceCsv, fetchTripsCsv, isSheetsConfigured } from './sheetsSource'
import type { ComplianceRecord, Trip } from './types'

const POLL_INTERVAL_MS = 5 * 60 * 1000

export type DataSource = 'live' | 'local'

interface AppData {
  trips: Trip[]
  compliance: ComplianceRecord[]
  source: DataSource
  loading: boolean
  error: string | null
  lastUpdated: Date | null
  refresh: () => void
}

const AppDataContext = createContext<AppData | null>(null)

export function DataProvider({ children }: { children: ReactNode }) {
  const [trips, setTrips] = useState<Trip[]>(() => loadTrips())
  const [compliance, setCompliance] = useState<ComplianceRecord[]>(() => loadCompliance())
  const [source, setSource] = useState<DataSource>('local')
  const [loading, setLoading] = useState(isSheetsConfigured)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const requestId = useRef(0)

  const refresh = useCallback(() => {
    if (!isSheetsConfigured) return

    const thisRequest = ++requestId.current
    setLoading(true)

    Promise.all([fetchTripsCsv(), fetchComplianceCsv()])
      .then(([tripsCsvText, complianceCsvText]) => {
        if (thisRequest !== requestId.current) return
        setTrips(parseTripsCsv(tripsCsvText))
        setCompliance(parseComplianceCsv(complianceCsvText))
        setSource('live')
        setError(null)
        setLastUpdated(new Date())
      })
      .catch((err: Error) => {
        if (thisRequest !== requestId.current) return
        setSource('local')
        setError(err.message)
      })
      .finally(() => {
        if (thisRequest !== requestId.current) return
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    refresh()
    if (!isSheetsConfigured) return
    const interval = setInterval(refresh, POLL_INTERVAL_MS)
    return () => clearInterval(interval)
  }, [refresh])

  return (
    <AppDataContext.Provider value={{ trips, compliance, source, loading, error, lastUpdated, refresh }}>
      {children}
    </AppDataContext.Provider>
  )
}

export function useAppData(): AppData {
  const ctx = useContext(AppDataContext)
  if (!ctx) throw new Error('useAppData must be used within a DataProvider')
  return ctx
}
