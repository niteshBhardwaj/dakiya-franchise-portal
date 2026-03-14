import { useRef, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client/react'
import { useParams, Link } from '@tanstack/react-router'
import { ArrowLeft, Lock, Truck, PackageCheck, ScanLine } from 'lucide-react'
import { PageHero } from '@/components/common/PageHero'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { formatDateTime } from '@/lib/formatters'
import { BAG_SCAN_IN, BAG_SCAN_OUT, DISPATCH_TRANSIT_BAG, RECEIVE_TRANSIT_BAG, SEAL_TRANSIT_BAG } from '@/graphql/mutations/bags'
import { GET_BAG_PARCELS, LIST_TRANSIT_BAGS, MOCK_BAGS, type TransitBag } from '@/graphql/queries/bags'
import toast from 'react-hot-toast'

interface BagParcel {
  orderId: string
  awb: string
  status: string
}

export default function BagDetailPage() {
  const { bagId } = useParams({ strict: false })
  const { data, refetch } = useQuery<{ listTransitBags: TransitBag[] }>(LIST_TRANSIT_BAGS)
  const { data: parcelData, refetch: refetchParcels } = useQuery<{ getBagParcels: BagParcel[] }>(GET_BAG_PARCELS, {
    variables: { bagId: bagId || '' },
    skip: !bagId,
  })
  const [bagScanIn] = useMutation(BAG_SCAN_IN)
  const [bagScanOut] = useMutation(BAG_SCAN_OUT)
  const [sealBag] = useMutation(SEAL_TRANSIT_BAG)
  const [dispatchBag] = useMutation(DISPATCH_TRANSIT_BAG)
  const [receiveBag] = useMutation(RECEIVE_TRANSIT_BAG)

  const bags = data?.listTransitBags ?? MOCK_BAGS
  const bag = bags.find((b) => b.id === bagId) || bags[0]
  const parcels = parcelData?.getBagParcels ?? []
  const [scanInput, setScanInput] = useState('')
  const [confirmAction, setConfirmAction] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleScanIn = async () => {
    if (!scanInput.trim()) return
    try {
      await bagScanIn({ variables: { request: { bagId: bag.id, awbOrOrderId: scanInput.trim() } } })
      await refetchParcels()
      await refetch()
      toast.success(`Scanned in: ${scanInput}`)
    } catch {
      toast.error('Failed to scan in')
    }
    setScanInput('')
    inputRef.current?.focus()
  }

  const handleScanOut = async () => {
    if (!scanInput.trim()) return
    try {
      await bagScanOut({ variables: { request: { bagId: bag.id, awbOrOrderId: scanInput.trim() } } })
      await refetchParcels()
      await refetch()
      toast.success(`Scanned out: ${scanInput}`)
    } catch {
      toast.error('Failed to scan out')
    }
    setScanInput('')
    inputRef.current?.focus()
  }

  const handleAction = async (action: string) => {
    setConfirmAction(null)
    try {
      if (action === 'seal') await sealBag({ variables: { request: { id: bag.id } } })
      if (action === 'dispatch') await dispatchBag({ variables: { request: { bagId: bag.id } } })
      if (action === 'receive') await receiveBag({ variables: { request: { id: bag.id } } })
      await refetch()
      toast.success(`Bag ${action}ed successfully`)
    } catch {
      toast.error(`Failed to ${action} bag`)
    }
  }

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Transit bag detail"
        title={bag.barcode}
        description="Manage bag scans, lifecycle transitions, and bag contents from the franchise operations surface."
        actions={
          <Link to="/bags">
            <Button variant="outline" className="rounded-full border-white/80 bg-white/82 text-slate-700 hover:bg-white hover:text-slate-900 dark:border-white/10 dark:bg-white/6 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Bags
            </Button>
          </Link>
        }
        meta={[
          { label: 'Status', value: bag.status },
          { label: 'Parcels', value: String(parcels.length) },
          { label: 'Origin', value: bag.originFranchiseId },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader><CardTitle className="text-base">Bag Info</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Status</span><StatusBadge status={bag.status} type="bag" /></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Parcels</span><span className="font-medium">{parcels.length}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Origin</span><span className="text-xs">{bag.originFranchiseId}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Destination</span><span className="text-xs">{bag.destinationFranchiseId}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Created</span><span className="text-xs">{formatDateTime(bag.createdAt)}</span></div>
            {bag.sealedAt && <div className="flex justify-between"><span className="text-muted-foreground">Sealed</span><span className="text-xs">{formatDateTime(bag.sealedAt)}</span></div>}
            {bag.dispatchedAt && <div className="flex justify-between"><span className="text-muted-foreground">Dispatched</span><span className="text-xs">{formatDateTime(bag.dispatchedAt)}</span></div>}
            {bag.receivedAt && <div className="flex justify-between"><span className="text-muted-foreground">Received</span><span className="text-xs">{formatDateTime(bag.receivedAt)}</span></div>}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Scan</CardTitle>
              <div className="flex gap-2">
                {bag.status === 'OPEN' && (
                  <Button size="sm" variant="outline" onClick={() => setConfirmAction('seal')}><Lock className="mr-1 h-3.5 w-3.5" /> Seal</Button>
                )}
                {bag.status === 'SEALED' && (
                  <Button size="sm" variant="outline" onClick={() => setConfirmAction('dispatch')}><Truck className="mr-1 h-3.5 w-3.5" /> Dispatch</Button>
                )}
                {bag.status === 'DISPATCHED' && (
                  <Button size="sm" variant="outline" onClick={() => setConfirmAction('receive')}><PackageCheck className="mr-1 h-3.5 w-3.5" /> Receive</Button>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 mb-4">
              <Input
                ref={inputRef}
                placeholder="Scan or enter AWB..."
                value={scanInput}
                onChange={(e) => setScanInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleScanIn() }}
                autoFocus
              />
              <Button onClick={handleScanIn} size="sm"><ScanLine className="mr-1 h-3.5 w-3.5" /> Scan In</Button>
              <Button onClick={handleScanOut} size="sm" variant="outline">Scan Out</Button>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>AWB</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {parcels.map((p) => (
                  <TableRow key={p.orderId}>
                    <TableCell className="font-mono text-xs">{p.orderId}</TableCell>
                    <TableCell className="font-mono text-xs">{p.awb}</TableCell>
                    <TableCell><StatusBadge status={p.status} /></TableCell>
                  </TableRow>
                ))}
                {parcels.length === 0 && (
                  <TableRow><TableCell colSpan={3} className="text-center text-muted-foreground h-16">No parcels in bag</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <ConfirmDialog
        open={!!confirmAction}
        onOpenChange={() => setConfirmAction(null)}
        title={confirmAction === 'seal' ? 'Seal Bag' : confirmAction === 'dispatch' ? 'Dispatch Bag' : 'Receive Bag'}
        description={confirmAction === 'seal' ? `Seal bag ${bag.barcode} with ${parcels.length} parcels? No more scans can be added.`
          : confirmAction === 'dispatch' ? `Dispatch bag ${bag.barcode}? ${parcels.length} parcels will be marked InTransit.`
          : `Confirm receipt of bag ${bag.barcode}?`}
        onConfirm={() => handleAction(confirmAction!)}
      />
    </div>
  )
}
