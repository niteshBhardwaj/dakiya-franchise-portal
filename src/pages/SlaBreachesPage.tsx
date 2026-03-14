import { useMutation, useQuery } from '@apollo/client/react'
import { Link } from '@tanstack/react-router'
import { type ColumnDef } from '@tanstack/react-table'
import { Eye, CheckCircle } from 'lucide-react'
import { DataTable } from '@/components/common/DataTable'
import { PageHero } from '@/components/common/PageHero'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatDateTime } from '@/lib/formatters'
import { GET_SLA_BREACHES, MOCK_SLA_BREACHES, RESOLVE_SLA_BREACH, type SlaBreach } from '@/graphql/queries/sla'
import toast from 'react-hot-toast'

function getColumns(onResolve: (breachId: string) => void): ColumnDef<SlaBreach, unknown>[] {
  return [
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
          <Button variant="ghost" size="icon" className="h-7 w-7 text-green-600" onClick={() => onResolve(row.original.id)}>
            <CheckCircle className="h-3.5 w-3.5" />
          </Button>
        )}
      </div>
    ),
  },
]
}

export default function SlaBreachesPage() {
  const { data, refetch } = useQuery<{ getSlaBreaches: SlaBreach[] }>(GET_SLA_BREACHES, { variables: { includeResolved: true } })
  const [resolveSlaBreach] = useMutation(RESOLVE_SLA_BREACH)

  const breaches = data?.getSlaBreaches ?? MOCK_SLA_BREACHES

  const handleResolve = async (breachId: string) => {
    try {
      await resolveSlaBreach({ variables: { breachId } })
      await refetch()
      toast.success(`Breach ${breachId} resolved`)
    } catch {
      toast.error('Failed to resolve breach')
    }
  }

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Exception monitor"
        title="SLA Breaches"
        description="Track breached service levels, inspect affected orders, and close operational exceptions from a single review surface."
        meta={[
          { label: 'Total', value: String(breaches.length) },
          { label: 'Open', value: String(breaches.filter((breach) => !breach.resolvedAt).length) },
        ]}
      />
      <DataTable columns={getColumns(handleResolve)} data={breaches} searchKey="orderId" searchPlaceholder="Search by order ID..." />
    </div>
  )
}
