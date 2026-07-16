import {
  CartesianGrid,
  Legend,
  ReferenceLine,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ResponsiveContainer } from 'recharts'
import { LOSS_TOLERANCE_PCT } from '../../lib/constants'
import type { VariancePoint } from '../../lib/chartData'
import { formatDate, formatPercent } from '../../lib/format'

const WITHIN_TOLERANCE_BLUE = '#2a78d6'
const BELOW_TOLERANCE_RED = '#e34948'

interface VarianceTrendChartProps {
  data: VariancePoint[]
}

interface ScatterDatum {
  x: number
  y: number
  tripId: string
  loadDate: string
}

function toScatterDatum(point: VariancePoint): ScatterDatum {
  return {
    x: new Date(point.loadDate).getTime(),
    y: point.variancePct,
    tripId: point.tripId,
    loadDate: point.loadDate,
  }
}

export function VarianceTrendChart({ data }: VarianceTrendChartProps) {
  const withinTolerance = data.filter((d) => !d.belowTolerance).map(toScatterDatum)
  const belowTolerance = data.filter((d) => d.belowTolerance).map(toScatterDatum)

  return (
    <ResponsiveContainer width="100%" height={280}>
      <ScatterChart margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid stroke="#e1e0d9" vertical={false} />
        <XAxis
          dataKey="x"
          type="number"
          domain={['dataMin', 'dataMax']}
          tickFormatter={(value: number) => formatDate(new Date(value).toISOString().slice(0, 10))}
          tick={{ fill: '#898781', fontSize: 11 }}
          axisLine={{ stroke: '#c3c2b7' }}
          tickLine={false}
        />
        <YAxis
          dataKey="y"
          type="number"
          tickFormatter={(value: number) => formatPercent(value)}
          tick={{ fill: '#898781', fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          width={64}
        />
        <ReferenceLine
          y={LOSS_TOLERANCE_PCT}
          stroke="#898781"
          strokeDasharray="4 4"
          label={{ value: '-0.5% tolerance', position: 'insideTopRight', fill: '#898781', fontSize: 11 }}
        />
        <Tooltip
          labelFormatter={() => ''}
          formatter={(value, _name, item) => [
            formatPercent(Number(value)),
            (item.payload as ScatterDatum).tripId,
          ]}
          contentStyle={{ borderColor: '#e1e0d9', fontSize: 13 }}
        />
        <Legend
          verticalAlign="top"
          height={28}
          formatter={(value: string) => <span className="text-xs text-slate-600">{value}</span>}
        />
        <Scatter name="Within tolerance" data={withinTolerance} fill={WITHIN_TOLERANCE_BLUE} />
        <Scatter name="Below -0.5% tolerance" data={belowTolerance} fill={BELOW_TOLERANCE_RED} />
      </ScatterChart>
    </ResponsiveContainer>
  )
}
