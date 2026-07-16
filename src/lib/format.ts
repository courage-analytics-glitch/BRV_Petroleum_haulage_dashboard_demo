export function formatLitres(value: number): string {
  return `${Math.round(value).toLocaleString('en-US')} L`
}

export function formatGhs(value: number): string {
  return `GHS ${Math.round(value).toLocaleString('en-US')}`
}

export function formatPercent(value: number): string {
  return `${(value * 100).toFixed(2)}%`
}

const MONTH_LABELS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

export function formatMonth(yyyyMm: string): string {
  const [year, month] = yyyyMm.split('-')
  return `${MONTH_LABELS[Number(month) - 1]} ${year}`
}

export function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-')
  return `${MONTH_LABELS[Number(month) - 1]} ${Number(day)}, ${year}`
}
