import { KpiCard } from '../components/KpiCard'
import { ChartCard } from '../components/ChartCard'
import { VolumeByProductChart } from '../components/charts/VolumeByProductChart'
import { TripsByRegionChart } from '../components/charts/TripsByRegionChart'
import { RevenueTrendChart } from '../components/charts/RevenueTrendChart'
import { VarianceTrendChart } from '../components/charts/VarianceTrendChart'
import { useAppData } from '../lib/DataProvider'
import { computeComplianceKpis, computeDashboardKpis } from '../lib/kpis'
import { revenueByMonth, tripsByRegion, varianceTrend, volumeByProduct } from '../lib/chartData'
import { LOSS_TOLERANCE_PCT } from '../lib/constants'
import { formatGhs, formatLitres, formatPercent } from '../lib/format'

export function Dashboard() {
  const { trips, compliance } = useAppData()
  const kpis = computeDashboardKpis(trips, compliance)
  const complianceKpis = computeComplianceKpis(compliance)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Operations Dashboard</h1>
        <p className="text-sm text-slate-500">Fleet, trip, and compliance summary</p>
      </div>

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
          Trips &amp; Revenue
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <KpiCard label="Total Trips" value={kpis.totalTrips.toLocaleString('en-US')} />
          <KpiCard label="Total Volume Discharged" value={formatLitres(kpis.totalVolumeDischargedLitres)} />
          <KpiCard label="Total Freight Revenue" value={formatGhs(kpis.totalFreightRevenueGhs)} />
          <KpiCard
            label="Average Variance %"
            value={kpis.averageVariancePct === null ? '—' : formatPercent(kpis.averageVariancePct)}
            tone={
              kpis.averageVariancePct !== null && kpis.averageVariancePct < LOSS_TOLERANCE_PCT
                ? 'danger'
                : 'default'
            }
          />
          <KpiCard
            label="Delayed Trips"
            value={kpis.delayedTrips.toLocaleString('en-US')}
            tone={kpis.delayedTrips > 0 ? 'warn' : 'default'}
          />
          <KpiCard label="Active Fleet Size" value={kpis.activeFleetSize.toLocaleString('en-US')} />
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
          Fleet Compliance
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <KpiCard
            label="Documents Expired / Overdue"
            value={complianceKpis.expiredOrOverdue.toLocaleString('en-US')}
            tone={complianceKpis.expiredOrOverdue > 0 ? 'danger' : 'default'}
          />
          <KpiCard
            label="Renewals Due (30 days)"
            value={complianceKpis.renewalsDueWithin30Days.toLocaleString('en-US')}
            tone={complianceKpis.renewalsDueWithin30Days > 0 ? 'warn' : 'default'}
          />
          <KpiCard
            label="BRVs at Workshop"
            value={complianceKpis.atWorkshop.toLocaleString('en-US')}
          />
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
          Charts
        </h2>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <ChartCard title="Volume Discharged by Product (L)">
            <VolumeByProductChart data={volumeByProduct(trips)} />
          </ChartCard>
          <ChartCard title="Trips by Region">
            <TripsByRegionChart data={tripsByRegion(trips)} />
          </ChartCard>
          <ChartCard title="Revenue Trend by Month (GHS)">
            <RevenueTrendChart data={revenueByMonth(trips)} />
          </ChartCard>
          <ChartCard title="Variance % Trend (flagged below -0.5% tolerance)">
            <VarianceTrendChart data={varianceTrend(trips)} />
          </ChartCard>
        </div>
      </section>
    </div>
  )
}
