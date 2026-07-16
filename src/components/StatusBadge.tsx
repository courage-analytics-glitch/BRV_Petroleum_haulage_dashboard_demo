import type { TripStatus } from '../lib/types'

const STATUS_CLASSES: Record<TripStatus, string> = {
  Completed: 'bg-green-100 text-green-800',
  'Completed - Delayed': 'bg-amber-100 text-amber-800',
  'Completed - Short Delivery': 'bg-red-100 text-red-800',
  'In Transit': 'bg-blue-100 text-blue-800',
}

interface StatusBadgeProps {
  status: TripStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_CLASSES[status]}`}
    >
      {status}
    </span>
  )
}
