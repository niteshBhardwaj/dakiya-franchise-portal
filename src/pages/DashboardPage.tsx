import { useQuery } from '@apollo/client/react'
import { BarChart3, Bike, Package, Luggage, Banknote, AlertTriangle, Wallet } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Cell } from 'recharts'
import { PageHero } from '@/components/common/PageHero'
import { StatCard } from '@/components/common/StatCard'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { paiseToRupees, formatTimeAgo } from '@/lib/formatters'
import { GET_DASHBOARD_OVERVIEW, MOCK_DASHBOARD } from '@/graphql/queries/dashboard'

export default function DashboardPage() {
  const { data } = useQuery<{ getDashboardOverview: typeof MOCK_DASHBOARD }>(GET_DASHBOARD_OVERVIEW)
  const d = data?.getDashboardOverview ?? MOCK_DASHBOARD
  const capacityPct = Math.round((d.capacity.assigned / d.capacity.max) * 100)
  const capacityColor = capacityPct > 90 ? 'red' : capacityPct > 70 ? 'yellow' : 'green'

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Operations overview"
        title="Dashboard"
        description="Live hub capacity, rider readiness, wallet health, and recent operational activity in one franchise command surface."
        meta={[
          { label: 'Utilization', value: `${capacityPct}%` },
          { label: 'Parcels at hub', value: String(d.parcelsAtHub) },
          { label: 'Pending COD', value: paiseToRupees(d.pendingCod) },
        ]}
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Today's Capacity"
          value={`${d.capacity.assigned} / ${d.capacity.max}`}
          subtitle={`${capacityPct}% utilized`}
          icon={BarChart3}
          color={capacityColor}
        />
        <StatCard
          title="Active Riders"
          value={`${d.riders.available + d.riders.onTrip} / ${d.riders.total}`}
          subtitle={`${d.riders.available} available, ${d.riders.onTrip} on trip`}
          icon={Bike}
          color="blue"
        />
        <StatCard
          title="Parcels at Hub"
          value={d.parcelsAtHub}
          subtitle="Awaiting dispatch or delivery"
          icon={Package}
          color="purple"
        />
        <StatCard
          title="Active Bags"
          value={d.activeBags}
          subtitle="Open + Sealed + Dispatched"
          icon={Luggage}
          color="orange"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="Pending COD"
          value={paiseToRupees(d.pendingCod)}
          subtitle="From riders"
          icon={Banknote}
          color={d.pendingCod > 100000 ? 'red' : 'orange'}
        />
        <StatCard
          title="SLA Breaches"
          value={d.slaBreaches}
          subtitle="Unresolved"
          icon={AlertTriangle}
          color={d.slaBreaches > 0 ? 'red' : 'green'}
        />
        <StatCard
          title="Wallet Balance"
          value={paiseToRupees(d.walletBalance)}
          icon={Wallet}
          color="green"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Deliveries This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={d.weeklyDeliveries}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="date" tickFormatter={(v) => new Date(v).toLocaleDateString('en-IN', { weekday: 'short' })} className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Bar dataKey="delivered" fill="oklch(0.55 0.18 145)" radius={[4, 4, 0, 0]} name="Delivered" />
                <Bar dataKey="failed" fill="oklch(0.577 0.245 27)" radius={[4, 4, 0, 0]} name="Failed" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Rider Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={d.riderPerformance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis type="number" domain={[0, 100]} className="text-xs" />
                <YAxis type="category" dataKey="name" width={100} className="text-xs" />
                <Tooltip />
                <Bar dataKey="score" radius={[0, 4, 4, 0]} name="Score">
                  {d.riderPerformance.map((entry, index) => (
                    <Cell key={index} fill={entry.score >= 90 ? 'oklch(0.55 0.18 145)' : entry.score >= 80 ? 'oklch(0.65 0.18 230)' : 'oklch(0.75 0.18 85)'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Capacity Trend (24h)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={d.capacityTrend}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="hour" className="text-xs" />
                <YAxis domain={[0, 100]} className="text-xs" />
                <Tooltip />
                <Area type="monotone" dataKey="utilization" stroke="oklch(0.45 0.18 260)" fill="oklch(0.45 0.18 260 / 0.2)" name="Utilization %" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Scans</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-[220px] overflow-auto">
              {d.recentScans.map((scan) => (
                <div key={scan.id} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-3">
                    <StatusBadge status={scan.scanCode} />
                    <span className="font-mono text-xs">{scan.awb}</span>
                  </div>
                  <div className="text-right text-xs text-muted-foreground">
                    <div>{scan.actorType}</div>
                    <div>{formatTimeAgo(scan.eventTime)}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
