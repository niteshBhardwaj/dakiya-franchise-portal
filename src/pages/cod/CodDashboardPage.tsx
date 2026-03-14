import { useQuery } from '@apollo/client/react'
import { Banknote, AlertTriangle } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { PageHero } from '@/components/common/PageHero'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { StatCard } from '@/components/common/StatCard'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { paiseToRupees } from '@/lib/formatters'
import { GET_COD_PENDING_RIDERS, MOCK_COD_PENDING, type CodRiderPending } from '@/graphql/queries/cod'

export default function CodDashboardPage() {
  const { data } = useQuery<{ getCodPendingRiders: CodRiderPending[] }>(GET_COD_PENDING_RIDERS)
  const codPending = data?.getCodPendingRiders ?? MOCK_COD_PENDING
  const totalPending = codPending.reduce((sum, r) => sum + r.pendingAmount, 0)

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="COD control"
        title="COD Management"
        description="Track rider-held COD, identify limit pressure, and jump into handover processing before liability grows."
        meta={[
          { label: 'Pending COD', value: paiseToRupees(totalPending) },
          { label: 'Riders with COD', value: String(codPending.length) },
          { label: 'Limit alerts', value: String(codPending.filter((r) => r.pendingAmount / r.dailyLimit > 0.8).length) },
        ]}
        actions={
          <Link to="/cod/handover">
            <Button className="rounded-full">
              <Banknote className="mr-2 h-4 w-4" /> Process Handover
            </Button>
          </Link>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Total Pending" value={paiseToRupees(totalPending)} subtitle={`From ${codPending.length} riders`} icon={Banknote} color={totalPending > 2000000 ? 'red' : 'orange'} />
        <StatCard title="Riders with COD" value={codPending.length} subtitle="Active COD holders" icon={Banknote} color="blue" />
        <StatCard title="Limit Alerts" value={codPending.filter((r) => r.pendingAmount / r.dailyLimit > 0.8).length} subtitle="Approaching daily limit" icon={AlertTriangle} color="red" />
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Pending by Rider</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Rider</TableHead>
                <TableHead>Code</TableHead>
                <TableHead>Orders</TableHead>
                <TableHead>Pending Amount</TableHead>
                <TableHead>Daily Limit Usage</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {codPending.map((r) => {
                const pct = Math.round((r.pendingAmount / r.dailyLimit) * 100)
                return (
                  <TableRow key={r.riderId}>
                    <TableCell className="font-medium">{r.riderName}</TableCell>
                    <TableCell className="font-mono text-xs">{r.riderCode}</TableCell>
                    <TableCell>{r.orderCount}</TableCell>
                    <TableCell className={`font-medium ${pct > 80 ? 'text-red-600' : ''}`}>{paiseToRupees(r.pendingAmount)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={pct} className={`w-24 ${pct > 80 ? '[&>div]:bg-red-500' : ''}`} />
                        <span className="text-xs text-muted-foreground">{pct}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Link to="/cod/handover">
                        <Button size="sm" variant="outline" className="h-7 text-xs">Collect</Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
