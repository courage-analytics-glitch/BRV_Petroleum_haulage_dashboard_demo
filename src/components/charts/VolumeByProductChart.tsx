import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { VolumeByProductPoint } from '../../lib/chartData'
import { formatLitres } from '../../lib/format'

const SEQUENTIAL_BLUE = '#2a78d6'

interface VolumeByProductChartProps {
  data: VolumeByProductPoint[]
}

export function VolumeByProductChart({ data }: VolumeByProductChartProps) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid stroke="#e1e0d9" vertical={false} />
        <XAxis
          dataKey="product"
          tick={{ fill: '#898781', fontSize: 12 }}
          axisLine={{ stroke: '#c3c2b7' }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: '#898781', fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(value: number) => value.toLocaleString('en-US')}
          width={70}
        />
        <Tooltip
          formatter={(value) => formatLitres(Number(value))}
          contentStyle={{ borderColor: '#e1e0d9', fontSize: 13 }}
        />
        <Bar dataKey="litres" fill={SEQUENTIAL_BLUE} radius={[4, 4, 0, 0]} maxBarSize={64} />
      </BarChart>
    </ResponsiveContainer>
  )
}
