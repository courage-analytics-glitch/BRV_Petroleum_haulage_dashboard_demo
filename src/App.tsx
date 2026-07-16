import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { Dashboard } from './pages/Dashboard'
import { TripLog } from './pages/TripLog'
import { Fleet } from './pages/Fleet'
import { Reports } from './pages/Reports'
import { DataProvider, useAppData } from './lib/DataProvider'

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard' },
  { to: '/trip-log', label: 'Trip Log' },
  { to: '/fleet', label: 'Fleet' },
  { to: '/reports', label: 'Reports' },
]

function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
}

function DataStatus() {
  const { source, loading, error, lastUpdated, refresh } = useAppData()

  return (
    <div className="ml-auto flex items-center gap-2 text-xs text-slate-500">
      {source === 'local' && (
        <span
          className="rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-600"
          title={error ?? 'Google Sheets source not configured, using bundled sample data'}
        >
          Sample data
        </span>
      )}
      {lastUpdated && <span>Updated {formatTime(lastUpdated)}</span>}
      <button
        type="button"
        onClick={refresh}
        disabled={loading}
        className="rounded border border-slate-300 px-2 py-1 font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
      >
        {loading ? 'Refreshing…' : 'Refresh'}
      </button>
    </div>
  )
}

function NavBar() {
  const location = useLocation()

  return (
    <header className="no-print border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-3">
        <span className="text-sm font-bold tracking-wide text-slate-900">BRV DASHBOARD</span>
        <nav className="flex gap-4">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`text-sm font-medium ${
                location.pathname === item.to
                  ? 'text-slate-900'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <DataStatus />
      </div>
    </header>
  )
}

function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-slate-50">
          <NavBar />
          <main className="mx-auto max-w-7xl px-4 py-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/trip-log" element={<TripLog />} />
              <Route path="/fleet" element={<Fleet />} />
              <Route path="/reports" element={<Reports />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </DataProvider>
  )
}

export default App
