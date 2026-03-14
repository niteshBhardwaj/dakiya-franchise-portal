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
import { paiseToRupees, formatTimeAgo } from '@/lib/formatters'
import { LIST_RIDERS, MOCK_RIDERS, type Rider } from '@/graphql/queries/riders'

const columns: ColumnDef<Rider, unknown>[] = [
  { accessorKey: 'code', header: 'Code', cell: ({ row }) => <span className="font-mono text-xs">{row.original.code}</span> },
  { accessorKey: 'name', header: 'Name', cell: ({ row }) => <span className="font-medium">{row.original.name}</span> },
  { accessorKey: 'phone', header: 'Phone', cell: ({ row }) => <span className="text-xs">{row.original.phone}</span> },
  { accessorKey: 'status', header: 'Status', cell: ({ row }) => <StatusBadge status={row.original.status} type="rider" /> },
  { accessorKey: 'activeParcelCount', header: 'Active' },
  { accessorKey: 'pendingCodDebt', header: 'Pending COD', cell: ({ row }) => (
    <span className={row.original.pendingCodDebt > 1000000 ? 'text-red-600 font-medium' : ''}>{paiseToRupees(row.original.pendingCodDebt)}</span>
  )},
  { accessorKey: 'performanceScore', header: 'Score', cell: ({ row }) => (
    <span className={`font-medium ${row.original.performanceScore >= 90 ? 'text-green-600' : row.original.performanceScore >= 80 ? 'text-blue-600' : 'text-yellow-600'}`}>
      {row.original.performanceScore}
    </span>
  )},
  { accessorKey: 'customerRating', header: 'Rating', cell: ({ row }) => <span className="text-xs">⭐ {row.original.customerRating}</span> },
  { accessorKey: 'lastLocationAt', header: 'Last Seen', cell: ({ row }) => <span className="text-xs text-muted-foreground">{row.original.lastLocationAt ? formatTimeAgo(row.original.lastLocationAt) : 'N/A'}</span> },
  {
    id: 'actions', header: '', cell: ({ row }) => (
      <Link to="/riders/$riderId" params={{ riderId: row.original.id }}>
        <Button variant="ghost" size="icon" className="h-7 w-7"><Eye className="h-3.5 w-3.5" /></Button>
      </Link>
    ),
  },
]

export default function RiderListPage() {
  const [tab, setTab] = useState('all')

  const { data } = useQuery<{ listRiders: Rider[] }>(LIST_RIDERS, { variables: { request: {} } })
  const riders = data?.listRiders ?? MOCK_RIDERS
  const filtered = tab === 'all' ? riders : riders.filter((r) => r.status === tab.toUpperCase())

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Field workforce"
        title="Riders"
        description="Manage active fleet members, COD risk, delivery performance, and rider availability from one roster view."
        meta={[
          { label: 'Total riders', value: String(riders.length) },
          { label: 'Available', value: String(riders.filter((r) => r.status === 'AVAILABLE').length) },
          { label: 'On trip', value: String(riders.filter((r) => r.status === 'ON_TRIP').length) },
        ]}
        actions={
          <Link to="/riders/create">
            <Button className="rounded-full">
              <Plus className="mr-2 h-4 w-4" /> Add Rider
            </Button>
          </Link>
        }
      />

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="all">All ({riders.length})</TabsTrigger>
          <TabsTrigger value="available">Online</TabsTrigger>
          <TabsTrigger value="on_trip">On Trip</TabsTrigger>
          <TabsTrigger value="offline">Offline</TabsTrigger>
          <TabsTrigger value="blocked">Blocked</TabsTrigger>
        </TabsList>
      </Tabs>

      <DataTable columns={columns} data={filtered} searchKey="name" searchPlaceholder="Search by name..." />
    </div>
  )
}
