import { useState } from 'react'
import { useQuery } from '@apollo/client/react'
import { Link } from '@tanstack/react-router'
import { type ColumnDef } from '@tanstack/react-table'
import { Eye, Plus } from 'lucide-react'
import { DataTable } from '@/components/common/DataTable'
import { PageHero } from '@/components/common/PageHero'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { formatDateTime } from '@/lib/formatters'
import { LIST_TRANSIT_BAGS, MOCK_BAGS, type TransitBag } from '@/graphql/queries/bags'

const columns: ColumnDef<TransitBag, unknown>[] = [
  { accessorKey: 'barcode', header: 'Barcode', cell: ({ row }) => <span className="font-mono text-xs font-medium">{row.original.barcode}</span> },
  { accessorKey: 'status', header: 'Status', cell: ({ row }) => <StatusBadge status={row.original.status} type="bag" /> },
  { accessorKey: 'parcelCount', header: 'Parcels' },
  { accessorKey: 'originHub', header: 'Origin Hub' },
  { accessorKey: 'destinationHub', header: 'Destination Hub' },
  { accessorKey: 'createdAt', header: 'Created', cell: ({ row }) => <span className="text-xs">{formatDateTime(row.original.createdAt)}</span> },
  { accessorKey: 'sealedAt', header: 'Sealed', cell: ({ row }) => row.original.sealedAt ? <span className="text-xs">{formatDateTime(row.original.sealedAt)}</span> : <span className="text-xs text-muted-foreground">—</span> },
  {
    id: 'actions', header: '', cell: ({ row }) => (
      <Link to="/bags/$bagId" params={{ bagId: row.original.id }}>
        <Button variant="ghost" size="icon" className="h-7 w-7"><Eye className="h-3.5 w-3.5" /></Button>
      </Link>
    ),
  },
]

export default function BagListPage() {
  const [tab, setTab] = useState('all')
  const { data } = useQuery<{ listTransitBags: TransitBag[] }>(LIST_TRANSIT_BAGS)

  const bags = data?.listTransitBags ?? MOCK_BAGS
  const filtered = tab === 'all' ? bags : bags.filter((b) => b.status === tab.toUpperCase())

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Bagging flow"
        title="Transit Bags"
        description="Monitor bag lifecycle from open to received, and jump directly into creation or bag detail handling."
        meta={[
          { label: 'Total bags', value: String(bags.length) },
          { label: 'Open', value: String(bags.filter((b) => b.status === 'OPEN').length) },
          { label: 'Dispatched', value: String(bags.filter((b) => b.status === 'DISPATCHED').length) },
        ]}
        actions={
          <Link to="/bags/create">
            <Button className="rounded-full">
              <Plus className="mr-2 h-4 w-4" /> Create Bag
            </Button>
          </Link>
        }
      />

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="all">All ({bags.length})</TabsTrigger>
          <TabsTrigger value="open">Open</TabsTrigger>
          <TabsTrigger value="sealed">Sealed</TabsTrigger>
          <TabsTrigger value="dispatched">Dispatched</TabsTrigger>
          <TabsTrigger value="received">Received</TabsTrigger>
          <TabsTrigger value="empty">Empty</TabsTrigger>
        </TabsList>
      </Tabs>

      <DataTable columns={columns} data={filtered} searchKey="barcode" searchPlaceholder="Search by barcode..." />
    </div>
  )
}
