import { useState } from 'react'
import { useQuery } from '@apollo/client/react'
import { Link } from '@tanstack/react-router'
import { type ColumnDef } from '@tanstack/react-table'
import { Eye, MoreHorizontal } from 'lucide-react'
import { DataTable } from '@/components/common/DataTable'
import { PageHero } from '@/components/common/PageHero'
import { StatusBadge } from '@/components/common/StatusBadge'
import { CountdownTimer } from '@/components/common/CountdownTimer'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { paiseToRupees, formatDate, formatWeight } from '@/lib/formatters'
import { LIST_FRANCHISE_PARCELS, MOCK_PARCELS, type Parcel } from '@/graphql/queries/parcels'

const columns: ColumnDef<Parcel, unknown>[] = [
  { accessorKey: 'awb', header: 'AWB', cell: ({ row }) => <span className="font-mono text-xs">{row.original.awb}</span> },
  { accessorKey: 'shipmentStatus', header: 'Status', cell: ({ row }) => <StatusBadge status={row.original.shipmentStatus} /> },
  { accessorKey: 'legType', header: 'Leg', cell: ({ row }) => <span className="text-xs">{row.original.legType.replace('_', ' ')}</span> },
  { accessorKey: 'riderName', header: 'Rider', cell: ({ row }) => row.original.riderName || <span className="text-muted-foreground text-xs">Unassigned</span> },
  { accessorKey: 'paymentMode', header: 'Payment', cell: ({ row }) => (
    <div className="text-xs">
      <span>{row.original.paymentMode}</span>
      {row.original.codAmount > 0 && <span className="ml-1 text-muted-foreground">{paiseToRupees(row.original.codAmount)}</span>}
    </div>
  )},
  { accessorKey: 'weight', header: 'Weight', cell: ({ row }) => <span className="text-xs">{formatWeight(row.original.weight)}</span> },
  { accessorKey: 'createdAt', header: 'Created', cell: ({ row }) => <span className="text-xs">{formatDate(row.original.createdAt)}</span> },
  { accessorKey: 'slaAt', header: 'SLA', cell: ({ row }) => <CountdownTimer targetDate={row.original.slaAt} /> },
  {
    id: 'actions', header: '', cell: ({ row }) => (
      <div className="flex items-center gap-1">
        <Link to="/parcels/$orderId" params={{ orderId: row.original.orderId }}>
          <Button variant="ghost" size="icon" className="h-7 w-7"><Eye className="h-3.5 w-3.5" /></Button>
        </Link>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-7 w-7"><MoreHorizontal className="h-3.5 w-3.5" /></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Ingest Scan</DropdownMenuItem>
            <DropdownMenuItem>Assign Rider</DropdownMenuItem>
            <DropdownMenuItem>Weight Check</DropdownMenuItem>
            <DropdownMenuItem className="text-red-600">Initiate RTO</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    ),
  },
]

export default function ParcelListPage() {
  const [tab, setTab] = useState('all')
  const { data } = useQuery<{ listFranchiseParcels: Parcel[] }>(LIST_FRANCHISE_PARCELS)
  const parcels = data?.listFranchiseParcels ?? MOCK_PARCELS

  const filtered = tab === 'all' ? parcels
    : tab === 'at_hub' ? parcels.filter((p) => p.shipmentStatus.includes('HUB'))
    : tab === 'ofd' ? parcels.filter((p) => p.shipmentStatus === 'OUT_FOR_DELIVERY')
    : tab === 'failed' ? parcels.filter((p) => ['DELIVERY_FAILED', 'RTO_IN_PROGRESS', 'NDR_OPEN'].includes(p.shipmentStatus))
    : parcels

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Shipment control"
        title="Parcels"
        description="Track inbound, hub-held, and delivery-bound parcels with filtered operational views for rapid exception handling."
        meta={[
          { label: 'Total', value: String(parcels.length) },
          { label: 'At hub', value: String(parcels.filter((p) => p.shipmentStatus.includes('HUB')).length) },
          { label: 'OFD', value: String(parcels.filter((p) => p.shipmentStatus === 'OUT_FOR_DELIVERY').length) },
        ]}
      />

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="all">All ({parcels.length})</TabsTrigger>
          <TabsTrigger value="at_hub">At Hub</TabsTrigger>
          <TabsTrigger value="ofd">Out for Delivery</TabsTrigger>
          <TabsTrigger value="failed">Failed / NDR</TabsTrigger>
        </TabsList>
      </Tabs>

      <DataTable columns={columns} data={filtered} searchKey="awb" searchPlaceholder="Search by AWB..." />
    </div>
  )
}
