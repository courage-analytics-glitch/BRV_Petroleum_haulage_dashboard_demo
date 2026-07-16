import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { RevenueByMonthPoint } from '../../lib/chartData'
import { formatGhs, formatMonth } from '../../lib/format'

const SEQUENTIAL_BLUE = '#2a78d6'

interface RevenueTrendChartProps {
  data: RevenueByMonthPoint[]
}

export function RevenueTrendChart({ data }: RevenueTrendChartProps) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid stroke="#e1e0d9" vertical={false} />
        <XAxis
          dataKey="month"
          tickFormatter={formatMonth}
          tick={{ fill: '#898781', fontSize: 12 }}
          axisLine={{ stroke: '#c3c2b7' }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: '#898781', fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(value: number) => `${Math.round(value / 1_000_000)}M`}
          width={40}
        />
        <Tooltip
          labelFormatter={(label) => formatMonth(String(label))}
          formatter={(value) => formatGhs(Number(value))}
          contentStyle={{ borderColor: '#e1e0d9', fontSize: 13 }}
        />
        <Line
          type="monotone"
          dataKey="revenueGhs"
          stroke={SEQUENTIAL_BLUE}
          strokeWidth={2}
          dot={{ r: 4, fill: SEQUENTIAL_BLUE }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
