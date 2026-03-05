import { Link } from '@tanstack/react-router'
import { type ColumnDef } from '@tanstack/react-table'
import { Eye, CheckCircle } from 'lucide-react'
import { DataTable } from '@/components/common/DataTable'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatDateTime } from '@/lib/formatters'
import { MOCK_SLA_BREACHES, type SlaBreach } from '@/graphql/queries/sla'
import toast from 'react-hot-toast'

const columns: ColumnDef<SlaBreach, unknown>[] = [
  { accessorKey: 'orderId', header: 'Order ID', cell: ({ row }) => <span className="font-mono text-xs">{row.original.orderId}</span> },
  { accessorKey: 'breachType', header: 'Type', cell: ({ row }) => <Badge variant="destructive" className="text-xs">{row.original.breachType.replace('_', ' ')}</Badge> },
  { accessorKey: 'serviceLevel', header: 'Service', cell: ({ row }) => <Badge variant="outline" className="text-xs">{row.original.serviceLevel}</Badge> },
  { accessorKey: 'expectedBy', header: 'Expected By', cell: ({ row }) => <span className="text-xs">{formatDateTime(row.original.expectedBy)}</span> },
  { accessorKey: 'detectedAt', header: 'Detected', cell: ({ row }) => <span className="text-xs">{formatDateTime(row.original.detectedAt)}</span> },
  { accessorKey: 'resolvedAt', header: 'Status', cell: ({ row }) => (
    <Badge variant={row.original.resolvedAt ? 'success' : 'destructive'}>{row.original.resolvedAt ? 'RESOLVED' : 'OPEN'}</Badge>
  )},
  {
    id: 'actions', header: '', cell: ({ row }) => (
      <div className="flex gap-1">
        <Link to="/parcels/$orderId" params={{ orderId: row.original.orderId }}>
          <Button variant="ghost" size="icon" className="h-7 w-7"><Eye className="h-3.5 w-3.5" /></Button>
        </Link>
        {!row.original.resolvedAt && (
          <Button variant="ghost" size="icon" className="h-7 w-7 text-green-600" onClick={() => toast.success(`Breach ${row.original.id} resolved`)}>
            <CheckCircle className="h-3.5 w-3.5" />
          </Button>
        )}
      </div>
    ),
  },
]

export default function SlaBreachesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">SLA Breaches</h1>
        <p className="text-muted-foreground">Monitor and resolve service level breaches</p>
      </div>
      <DataTable columns={columns} data={MOCK_SLA_BREACHES} searchKey="awb" searchPlaceholder="Search by AWB..." />
    </div>
  )
}
