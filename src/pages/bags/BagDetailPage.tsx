import { useState, useRef } from 'react'
import { useParams, Link } from '@tanstack/react-router'
import { ArrowLeft, Lock, Truck, PackageCheck, ScanLine } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { formatDateTime } from '@/lib/formatters'
import { MOCK_BAGS } from '@/graphql/queries/bags'
import toast from 'react-hot-toast'

const MOCK_BAG_PARCELS = [
  { orderId: 'ORD001', awb: 'DKY100001', status: 'AT_ORIGIN_HUB' },
  { orderId: 'ORD006', awb: 'DKY100006', status: 'AT_ORIGIN_HUB' },
  { orderId: 'ORD007', awb: 'DKY100007', status: 'AT_ORIGIN_HUB' },
]

export default function BagDetailPage() {
  const { bagId } = useParams({ strict: false })
  const bag = MOCK_BAGS.find((b) => b.id === bagId) || MOCK_BAGS[0]
  const [parcels, setParcels] = useState(MOCK_BAG_PARCELS)
  const [scanInput, setScanInput] = useState('')
  const [confirmAction, setConfirmAction] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleScanIn = () => {
    if (!scanInput.trim()) return
    const exists = parcels.find((p) => p.awb === scanInput || p.orderId === scanInput)
    if (exists) {
      toast.error('Parcel already in this bag')
    } else {
      setParcels([...parcels, { orderId: `ORD-${Date.now()}`, awb: scanInput, status: 'AT_ORIGIN_HUB' }])
      toast.success(`Scanned in: ${scanInput} (${parcels.length + 1} parcels)`)
    }
    setScanInput('')
    inputRef.current?.focus()
  }

  const handleScanOut = () => {
    if (!scanInput.trim()) return
    const idx = parcels.findIndex((p) => p.awb === scanInput || p.orderId === scanInput)
    if (idx === -1) {
      toast.error('Parcel not found in this bag')
    } else {
      setParcels(parcels.filter((_, i) => i !== idx))
      toast.success(`Scanned out: ${scanInput} (${parcels.length - 1} remaining)`)
    }
    setScanInput('')
    inputRef.current?.focus()
  }

  const handleAction = (action: string) => {
    setConfirmAction(null)
    if (action === 'seal') toast.success('Bag sealed successfully')
    if (action === 'dispatch') toast.success(`Bag dispatched! ${parcels.length} parcels moved to InTransit`)
    if (action === 'receive') toast.success('Bag received at hub')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/bags"><Button variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button></Link>
        <div>
          <h1 className="text-2xl font-bold font-mono">{bag.barcode}</h1>
          <p className="text-muted-foreground">Transit Bag Detail</p>
        </div>
      </div>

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
                  <>
                    <Button size="sm" variant="outline" onClick={() => setConfirmAction('seal')}><Lock className="mr-1 h-3.5 w-3.5" /> Seal</Button>
                  </>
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
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {parcels.map((p) => (
                  <TableRow key={p.orderId}>
                    <TableCell className="font-mono text-xs">{p.orderId}</TableCell>
                    <TableCell className="font-mono text-xs">{p.awb}</TableCell>
                    <TableCell><StatusBadge status={p.status} /></TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" className="text-red-600 text-xs h-6" onClick={() => {
                        setParcels(parcels.filter((x) => x.orderId !== p.orderId))
                        toast.success('Removed from bag')
                      }}>Remove</Button>
                    </TableCell>
                  </TableRow>
                ))}
                {parcels.length === 0 && (
                  <TableRow><TableCell colSpan={4} className="text-center text-muted-foreground h-16">No parcels in bag</TableCell></TableRow>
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
