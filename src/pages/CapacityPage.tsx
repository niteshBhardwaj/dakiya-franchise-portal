import { useQuery } from '@apollo/client/react'
import { BarChart3 } from 'lucide-react'
import { RadialBarChart, RadialBar, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import { PageHero } from '@/components/common/PageHero'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StatCard } from '@/components/common/StatCard'
import { GET_DASHBOARD_OVERVIEW, MOCK_DASHBOARD } from '@/graphql/queries/dashboard'

export default function CapacityPage() {
  const { data } = useQuery<{ getDashboardOverview: typeof MOCK_DASHBOARD }>(GET_DASHBOARD_OVERVIEW)
  const dashboard = data?.getDashboardOverview ?? MOCK_DASHBOARD
  const capacity = dashboard.capacity
  const pct = Math.round((capacity.assigned / capacity.max) * 100)

  const gaugeData = [
    { name: 'capacity', value: pct, fill: pct > 90 ? '#ef4444' : pct > 70 ? '#eab308' : '#22c55e' },
  ]

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Hub capacity"
        title="Capacity Dashboard"
        description="Monitor current slot utilization, pressure thresholds, and hourly trend lines before SLA risk turns into backlog."
        meta={[
          { label: 'Assigned', value: String(capacity.assigned) },
          { label: 'Available', value: String(capacity.max - capacity.assigned) },
          { label: 'Utilization', value: `${pct}%` },
        ]}
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Assigned Today" value={capacity.assigned} subtitle={`of ${capacity.max} max`} icon={BarChart3} color={pct > 90 ? 'red' : pct > 70 ? 'yellow' : 'green'} />
        <StatCard title="Remaining" value={capacity.max - capacity.assigned} subtitle="slots available" icon={BarChart3} color="blue" />
        <StatCard title="Utilization" value={`${pct}%`} subtitle={pct > 80 ? 'Approaching threshold' : 'Healthy'} icon={BarChart3} color={pct > 80 ? 'yellow' : 'green'} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Capacity Gauge</CardTitle></CardHeader>
          <CardContent className="flex flex-col items-center">
            <ResponsiveContainer width={250} height={250}>
              <RadialBarChart innerRadius="60%" outerRadius="100%" data={gaugeData} startAngle={90} endAngle={-270}>
                <RadialBar dataKey="value" cornerRadius={12} background />
              </RadialBarChart>
            </ResponsiveContainer>
            <p className="text-4xl font-bold mt-2">{pct}%</p>
            <p className="text-muted-foreground">Current Utilization</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">24-Hour Utilization Trend</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={dashboard.capacityTrend}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="hour" className="text-xs" />
                <YAxis domain={[0, 100]} className="text-xs" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="utilization"
                  stroke="oklch(0.45 0.18 260)"
                  fill="oklch(0.45 0.18 260 / 0.2)"
                  name="Utilization %"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
