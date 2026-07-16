import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { TripsByRegionPoint } from '../../lib/chartData'

const SEQUENTIAL_BLUE = '#2a78d6'

interface TripsByRegionChartProps {
  data: TripsByRegionPoint[]
}

export function TripsByRegionChart({ data }: TripsByRegionChartProps) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 4, right: 16, left: 8, bottom: 0 }}
      >
        <CartesianGrid stroke="#e1e0d9" horizontal={false} />
        <XAxis
          type="number"
          tick={{ fill: '#898781', fontSize: 12 }}
          axisLine={{ stroke: '#c3c2b7' }}
          tickLine={false}
        />
        <YAxis
          type="category"
          dataKey="region"
          tick={{ fill: '#52514e', fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          width={90}
        />
        <Tooltip
          formatter={(value) => [Number(value).toLocaleString('en-US'), 'Trips']}
          contentStyle={{ borderColor: '#e1e0d9', fontSize: 13 }}
        />
        <Bar dataKey="trips" fill={SEQUENTIAL_BLUE} radius={[0, 4, 4, 0]} maxBarSize={18} />
      </BarChart>
    </ResponsiveContainer>
  )
}
