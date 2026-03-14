import { useState } from 'react'
import { useMutation, useQuery } from '@apollo/client/react'
import { Link } from '@tanstack/react-router'
import { ArrowLeft, CheckCircle } from 'lucide-react'
import { PageHero } from '@/components/common/PageHero'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { paiseToRupees, formatDateTime } from '@/lib/formatters'
import { PROCESS_COD_HANDOVER } from '@/graphql/mutations/cod'
import { GET_COD_PENDING_RIDERS, MOCK_COD_PENDING, type CodRiderPending } from '@/graphql/queries/cod'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'

export default function CodHandoverPage() {
  const { user } = useAuth()
  const { data, refetch } = useQuery<{ getCodPendingRiders: CodRiderPending[] }>(GET_COD_PENDING_RIDERS)
  const [processCodHandover] = useMutation(PROCESS_COD_HANDOVER)
  const [selectedRider, setSelectedRider] = useState<CodRiderPending | null>(null)
  const [checkedOrders, setCheckedOrders] = useState<Set<string>>(new Set())
  const [submitted, setSubmitted] = useState(false)
  const codPending = data?.getCodPendingRiders ?? MOCK_COD_PENDING

  const handleRiderSelect = (riderId: string) => {
    const rider = codPending.find((r) => r.riderId === riderId) || null
    setSelectedRider(rider)
    setCheckedOrders(new Set())
    setSubmitted(false)
  }

  const toggleOrder = (orderId: string) => {
    const next = new Set(checkedOrders)
    if (next.has(orderId)) next.delete(orderId)
    else next.add(orderId)
    setCheckedOrders(next)
  }

  const selectedTotal = selectedRider?.orders.filter((o) => checkedOrders.has(o.orderId)).reduce((s, o) => s + o.codAmount, 0) || 0

  const handleSubmit = async () => {
    if (checkedOrders.size === 0 || !selectedRider) { toast.error('Select at least one order'); return }
    try {
      await processCodHandover({
        variables: {
          riderId: selectedRider.riderId,
          franchiseId: user?.franchiseId || 'fr_001',
          orderIds: [...checkedOrders],
          verifiedBy: user?.id || 'mgr_001',
        },
      })
      await refetch()
      setSubmitted(true)
      toast.success(`COD handover processed: ${paiseToRupees(selectedTotal)}`)
    } catch {
      toast.error('Failed to process handover')
    }
  }

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Cash collection"
        title="COD Handover"
        description="Select a rider, verify delivered orders, and close the cash handover with franchise-level attribution."
        actions={
          <Link to="/cod">
            <Button variant="outline" className="rounded-full border-white/80 bg-white/82 text-slate-700 hover:bg-white hover:text-slate-900 dark:border-white/10 dark:bg-white/6 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to COD
            </Button>
          </Link>
        }
        meta={[
          { label: 'Riders pending', value: String(codPending.length) },
          { label: 'Selected total', value: paiseToRupees(selectedTotal) },
        ]}
      />

      <Card className="max-w-2xl">
        <CardHeader><CardTitle className="text-base">Select Rider</CardTitle></CardHeader>
        <CardContent>
          <Select onValueChange={handleRiderSelect}>
            <SelectTrigger><SelectValue placeholder="Choose a rider" /></SelectTrigger>
            <SelectContent>
              {codPending.map((r) => (
                <SelectItem key={r.riderId} value={r.riderId}>
                  {r.riderName} ({r.riderCode}) - {paiseToRupees(r.pendingAmount)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {selectedRider && !submitted && (
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle className="text-base">
              {selectedRider.riderName}'s Pending Orders ({selectedRider.orderCount})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-10"></TableHead>
                  <TableHead>AWB</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Delivered At</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {selectedRider.orders.map((o) => (
                  <TableRow key={o.orderId} className="cursor-pointer" onClick={() => toggleOrder(o.orderId)}>
                    <TableCell>
                      <input type="checkbox" checked={checkedOrders.has(o.orderId)} onChange={() => toggleOrder(o.orderId)} className="h-4 w-4 rounded" />
                    </TableCell>
                    <TableCell className="font-mono text-xs">{o.awb}</TableCell>
                    <TableCell className="font-medium">{paiseToRupees(o.codAmount)}</TableCell>
                    <TableCell className="text-xs">{formatDateTime(o.deliveredAt)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <div className="flex items-center justify-between pt-4 border-t">
              <div>
                <p className="text-sm text-muted-foreground">{checkedOrders.size} orders selected</p>
                <p className="text-xl font-bold">{paiseToRupees(selectedTotal)}</p>
              </div>
              <Button onClick={handleSubmit} disabled={checkedOrders.size === 0}>
                Confirm Handover
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {submitted && (
        <Card className="max-w-2xl">
          <CardContent className="py-12 text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold">Handover Complete</h2>
            <p className="text-muted-foreground mt-2">
              {paiseToRupees(selectedTotal)} collected from {selectedRider?.riderName}
            </p>
            <p className="text-sm text-muted-foreground mt-1">{checkedOrders.size} orders cleared</p>
            <Button variant="outline" className="mt-6" onClick={() => { setSelectedRider(null); setSubmitted(false) }}>
              Process Another
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
