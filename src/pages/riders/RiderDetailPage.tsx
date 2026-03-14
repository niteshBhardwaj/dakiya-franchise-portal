import { useQuery } from '@apollo/client/react'
import { useParams, Link } from '@tanstack/react-router'
import { ArrowLeft, Phone, Mail, MapPin } from 'lucide-react'
import { RadialBarChart, RadialBar, ResponsiveContainer } from 'recharts'
import { PageHero } from '@/components/common/PageHero'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { paiseToRupees, formatTimeAgo } from '@/lib/formatters'
import { GET_RIDER_ASSIGNMENTS, GET_RIDER_BY_ID, MOCK_RIDERS, type Rider, type RiderAssignment } from '@/graphql/queries/riders'

const MOCK_ASSIGNMENTS = [
  { legId: 'l10', orderId: 'ORD010', awb: 'DKY100010', legType: 'LAST_MILE', status: 'IN_PROGRESS', fromNode: 'Delhi North SC', toNode: 'Customer - Rohini' },
  { legId: 'l11', orderId: 'ORD011', awb: 'DKY100011', legType: 'LAST_MILE', status: 'IN_PROGRESS', fromNode: 'Delhi North SC', toNode: 'Customer - Pitampura' },
]

export default function RiderDetailPage() {
  const { riderId } = useParams({ strict: false })
  const { data: riderByIdData } = useQuery<{ getRiderById: Rider | null }>(GET_RIDER_BY_ID, {
    variables: { request: { id: riderId || '' } },
    skip: !riderId,
  })
  const { data: assignmentData } = useQuery<{ getRiderAssignments: RiderAssignment[] }>(GET_RIDER_ASSIGNMENTS, {
    variables: { riderId: riderId || '' },
    skip: !riderId,
  })

  const rider = riderByIdData?.getRiderById
    ? riderByIdData.getRiderById
    : (MOCK_RIDERS.find((r) => r.id === riderId) ?? MOCK_RIDERS[0])
  const codPct = Math.round((rider.pendingCodDebt / rider.maxDailyCodLimit) * 100)
  const assignments = assignmentData?.getRiderAssignments
    ? assignmentData.getRiderAssignments.map((a) => ({
      legId: a.legId,
      awb: a.orderId,
      legType: a.type,
      status: a.status,
      fromNode: '-',
      toNode: '-',
    }))
    : MOCK_ASSIGNMENTS

  const gaugeData = [{ name: 'score', value: rider.performanceScore, fill: rider.performanceScore >= 90 ? '#22c55e' : rider.performanceScore >= 80 ? '#3b82f6' : '#eab308' }]

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Rider profile"
        title={rider.name}
        description={`Detailed rider health, COD exposure, and active assignment visibility for ${rider.code}.`}
        actions={
          <div className="flex items-center gap-3">
            <Link to="/riders">
              <Button variant="outline" className="rounded-full border-white/80 bg-white/82 text-slate-700 hover:bg-white hover:text-slate-900 dark:border-white/10 dark:bg-white/6 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Riders
              </Button>
            </Link>
            <StatusBadge status={rider.status} type="rider" className="text-sm px-3 py-1.5" />
          </div>
        }
        meta={[
          { label: 'Code', value: rider.code },
          { label: 'Score', value: String(rider.performanceScore) },
          { label: 'Pending COD', value: paiseToRupees(rider.pendingCodDebt) },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader><CardTitle className="text-base">Profile</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-muted-foreground" /> {rider.phone}</div>
            <div className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-muted-foreground" /> {rider.name.toLowerCase().replace(' ', '.')}@rider.dakiya.com</div>
            <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-muted-foreground" /> Last seen {rider.lastLocationAt ? formatTimeAgo(rider.lastLocationAt) : 'N/A'}</div>
            <div className="flex gap-2 pt-2">
              <Badge variant="outline">{rider.partyType}</Badge>
              <Badge variant="secondary">FRANCHISE</Badge>
              <Badge variant="success">KYC Verified</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Performance</CardTitle></CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <ResponsiveContainer width={100} height={100}>
                <RadialBarChart innerRadius="70%" outerRadius="100%" data={gaugeData} startAngle={90} endAngle={-270}>
                  <RadialBar dataKey="value" cornerRadius={10} background />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="space-y-1 text-sm">
                <p className="text-2xl font-bold">{rider.performanceScore}</p>
                <p className="text-muted-foreground">Performance Score</p>
                <p>⭐ {rider.customerRating} rating</p>
                <p className="text-xs text-muted-foreground">{rider.firstAttemptSuccessRate ?? 0}% first attempt | {rider.averageDeliveryMinutes ?? 0} min avg</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">COD Status</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <p className="text-muted-foreground">Pending Debt</p>
                <span className={`font-medium ${codPct > 80 ? 'text-red-600' : ''}`}>{paiseToRupees(rider.pendingCodDebt)}</span>
              </div>
              <Progress value={codPct} className={codPct > 80 ? '[&>div]:bg-red-500' : ''} />
              <p className="text-xs text-muted-foreground mt-1">{codPct}% of {paiseToRupees(rider.maxDailyCodLimit)} daily limit</p>
            </div>
            <Button size="sm" variant="outline" className="w-full">Process COD Handover</Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Active Assignments</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>AWB</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>From</TableHead>
                <TableHead>To</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assignments.map((a) => (
                <TableRow key={a.legId}>
                  <TableCell className="font-mono text-xs">{a.awb}</TableCell>
                  <TableCell><span className="text-xs">{a.legType.replace('_', ' ')}</span></TableCell>
                  <TableCell className="text-xs">{a.fromNode}</TableCell>
                  <TableCell className="text-xs">{a.toNode}</TableCell>
                  <TableCell><StatusBadge status={a.status} /></TableCell>
                </TableRow>
              ))}
              {assignments.length === 0 && (
                <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground h-16">No active assignments</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
