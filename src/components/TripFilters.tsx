import { ALL, type TripFilters as TripFiltersState } from '../lib/tripTable'

interface TripFiltersProps {
  filters: TripFiltersState
  onChange: (filters: TripFiltersState) => void
  products: string[]
  regions: string[]
  depots: string[]
  trucks: string[]
  drivers: string[]
  statuses: string[]
  resultCount: number
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: string[]
  onChange: (value: string) => void
}) {
  return (
    <label className="flex flex-col gap-1 text-xs text-slate-500">
      {label}
      <select
        className="rounded border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-800"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value={ALL}>All</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  )
}

export function TripFiltersBar({
  filters,
  onChange,
  products,
  regions,
  depots,
  trucks,
  drivers,
  statuses,
  resultCount,
}: TripFiltersProps) {
  function set<K extends keyof TripFiltersState>(key: K, value: TripFiltersState[K]) {
    onChange({ ...filters, [key]: value })
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3">
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex min-w-[220px] flex-1 flex-col gap-1 text-xs text-slate-500">
          Search
          <input
            type="text"
            placeholder="Trip ID, truck, driver, waybill, NPA permit, destination..."
            className="rounded border border-slate-300 px-2 py-1.5 text-sm text-slate-800"
            value={filters.search}
            onChange={(e) => set('search', e.target.value)}
          />
        </label>

        <label className="flex flex-col gap-1 text-xs text-slate-500">
          Load date from
          <input
            type="date"
            className="rounded border border-slate-300 px-2 py-1.5 text-sm text-slate-800"
            value={filters.dateFrom}
            onChange={(e) => set('dateFrom', e.target.value)}
          />
        </label>

        <label className="flex flex-col gap-1 text-xs text-slate-500">
          Load date to
          <input
            type="date"
            className="rounded border border-slate-300 px-2 py-1.5 text-sm text-slate-800"
            value={filters.dateTo}
            onChange={(e) => set('dateTo', e.target.value)}
          />
        </label>

        <SelectField label="Product" value={filters.product} options={products} onChange={(v) => set('product', v)} />
        <SelectField label="Region" value={filters.region} options={regions} onChange={(v) => set('region', v)} />
        <SelectField label="Depot" value={filters.depot} options={depots} onChange={(v) => set('depot', v)} />
        <SelectField label="Truck" value={filters.truck} options={trucks} onChange={(v) => set('truck', v)} />
        <SelectField label="Driver" value={filters.driver} options={drivers} onChange={(v) => set('driver', v)} />
        <SelectField label="Status" value={filters.status} options={statuses} onChange={(v) => set('status', v)} />

        <button
          type="button"
          className="rounded border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50"
          onClick={() =>
            onChange({
              search: '',
              dateFrom: '',
              dateTo: '',
              product: ALL,
              region: ALL,
              depot: ALL,
              truck: ALL,
              driver: ALL,
              status: ALL,
            })
          }
        >
          Clear filters
        </button>

        <span className="ml-auto self-center text-xs text-slate-500">
          {resultCount.toLocaleString('en-US')} trip{resultCount === 1 ? '' : 's'}
        </span>
      </div>
    </div>
  )
}
