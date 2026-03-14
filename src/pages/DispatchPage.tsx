import { useState } from 'react'
import { useMutation, useQuery } from '@apollo/client/react'
import { Zap, ArrowRightLeft } from 'lucide-react'
import { PageHero } from '@/components/common/PageHero'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { CountdownTimer } from '@/components/common/CountdownTimer'
import { GET_RIDER_SCORES, GET_UNASSIGNED_LEGS, MOCK_RIDER_SCORES, MOCK_UNASSIGNED_LEGS, type RiderScore, type UnassignedLeg } from '@/graphql/queries/dispatch'
import { ASSIGN_RIDER_TO_LEG, SWITCH_LEG_PARTY } from '@/graphql/mutations/dispatch'
import { OVERRIDE_REASONS } from '@/lib/constants'
import toast from 'react-hot-toast'

export default function DispatchPage() {
  const [legFilter, setLegFilter] = useState('all')
  const [selectedLeg, setSelectedLeg] = useState<UnassignedLeg | null>(null)
  const [overrideReason, setOverrideReason] = useState('')
  const { data: legsData, refetch: refetchLegs } = useQuery<{ getUnassignedLegs: UnassignedLeg[] }>(GET_UNASSIGNED_LEGS)
  const { data: riderScoresData } = useQuery<{ getRiderScores: RiderScore[] }>(GET_RIDER_SCORES, {
    variables: { legId: selectedLeg?.legId || '' },
    skip: !selectedLeg?.legId,
  })
  const [assignRiderToLeg] = useMutation(ASSIGN_RIDER_TO_LEG)
  const [switchLegParty] = useMutation(SWITCH_LEG_PARTY)

  const legs = legsData?.getUnassignedLegs ?? MOCK_UNASSIGNED_LEGS
  const riderScores = riderScoresData?.getRiderScores ?? MOCK_RIDER_SCORES
  const filteredLegs = legFilter === 'all' ? legs : legs.filter((l) => l.legType === legFilter)

  const handleAssign = async (riderName: string) => {
    if (!selectedLeg) return
    try {
      await assignRiderToLeg({ variables: { legId: selectedLeg.legId } })
      await refetchLegs()
      toast.success(`Assigned ${selectedLeg.awb} to ${riderName}`)
      setSelectedLeg(null)
    } catch {
      toast.error('Assignment failed')
    }
  }

  const handleAutoAssign = async () => {
    if (!selectedLeg) return
    const best = riderScores[0]
    if (!best) return
    await handleAssign(best.name)
    toast.success(`Auto-assigned ${selectedLeg.awb} to ${best.name} (score: ${best.totalScore})`)
  }

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Dispatch control"
        title="Dispatch Console"
        description="Resolve unassigned legs, compare rider scores, and override ownership decisions with SLA-aware control."
        meta={[
          { label: 'Open legs', value: String(filteredLegs.length) },
          { label: 'Scored riders', value: String(riderScores.length) },
          { label: 'Current filter', value: legFilter === 'all' ? 'All legs' : legFilter.replace('_', ' ') },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Unassigned Legs ({filteredLegs.length})</CardTitle>
              <Tabs value={legFilter} onValueChange={setLegFilter}>
                <TabsList className="h-8">
                  <TabsTrigger value="all" className="text-xs px-2 h-6">All</TabsTrigger>
                  <TabsTrigger value="FIRST_MILE" className="text-xs px-2 h-6">Pickup</TabsTrigger>
                  <TabsTrigger value="LAST_MILE" className="text-xs px-2 h-6">Delivery</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {filteredLegs.map((leg) => (
                <div
                  key={leg.legId}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedLeg?.legId === leg.legId ? 'border-primary bg-primary/5' : 'hover:bg-muted/50'
                  }`}
                  onClick={() => setSelectedLeg(leg)}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium">{leg.awb}</span>
                    <Badge variant="outline" className="text-xs">{leg.legType.replace('_', ' ')}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{leg.fromNode} → {leg.toNode}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-muted-foreground">Party: {leg.plannedParty}</span>
                    <CountdownTimer targetDate={leg.slaDeadline} className="text-xs" />
                  </div>
                </div>
              ))}
              {filteredLegs.length === 0 && (
                <p className="text-center text-muted-foreground py-8">No unassigned legs</p>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">
                  {selectedLeg ? `Riders for ${selectedLeg.awb}` : 'Select a leg'}
                </CardTitle>
                {selectedLeg && (
                  <Button size="sm" onClick={handleAutoAssign}>
                    <Zap className="mr-1 h-3.5 w-3.5" /> Auto-Assign Best
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {selectedLeg ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Rider</TableHead>
                      <TableHead>Distance</TableHead>
                      <TableHead>Load</TableHead>
                      <TableHead>Perf</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {riderScores.map((rs) => (
                      <TableRow key={rs.riderId}>
                        <TableCell>
                          <div>
                            <p className="font-medium text-sm">{rs.name}</p>
                            <p className="text-xs text-muted-foreground">{rs.currentLoad} active</p>
                          </div>
                        </TableCell>
                        <TableCell className="text-xs">{rs.distanceScore}</TableCell>
                        <TableCell className="text-xs">{rs.loadScore}</TableCell>
                        <TableCell className="text-xs">{rs.performanceScore}</TableCell>
                        <TableCell><span className="font-bold text-sm">{rs.totalScore}</span></TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => handleAssign(rs.name)}>Assign</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <p className="text-center text-muted-foreground py-8">Click a leg on the left to see scored riders</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Override Party</CardTitle></CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <Select value={overrideReason} onValueChange={setOverrideReason}>
                  <SelectTrigger className="flex-1"><SelectValue placeholder="Select reason" /></SelectTrigger>
                  <SelectContent>
                    {OVERRIDE_REASONS.map((r) => <SelectItem key={r} value={r}>{r.replace(/_/g, ' ')}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Button
                  variant="outline"
                  disabled={!selectedLeg || !overrideReason}
                  onClick={async () => {
                    if (!selectedLeg) return
                    try {
                      await switchLegParty({
                        variables: {
                          orderId: selectedLeg.orderId,
                          legId: selectedLeg.legId,
                          toParty: 'COMPANY',
                          reason: overrideReason,
                        },
                      })
                      toast.success('Party switched to Company')
                      setOverrideReason('')
                    } catch {
                      toast.error('Failed to switch party')
                    }
                  }}
                >
                  <ArrowRightLeft className="mr-1 h-3.5 w-3.5" /> Switch to Company
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
