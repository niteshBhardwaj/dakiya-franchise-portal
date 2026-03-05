import { useState } from 'react'
import { Wallet, ArrowDownRight, ArrowUpRight, MinusCircle } from 'lucide-react'
import { type ColumnDef } from '@tanstack/react-table'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DataTable } from '@/components/common/DataTable'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { paiseToRupees, formatDateTime } from '@/lib/formatters'
import { MOCK_WALLET, MOCK_TRANSACTIONS, MOCK_COMMISSION, type WalletTransaction } from '@/graphql/queries/wallet'

const columns: ColumnDef<WalletTransaction, unknown>[] = [
  { accessorKey: 'date', header: 'Date', cell: ({ row }) => <span className="text-xs">{formatDateTime(row.original.date)}</span> },
  { accessorKey: 'type', header: 'Type', cell: ({ row }) => <StatusBadge status={row.original.type} type="transaction" /> },
  { accessorKey: 'amount', header: 'Amount', cell: ({ row }) => (
    <span className={`font-medium ${row.original.type === 'FRANCHISE_CREDIT' ? 'text-green-600' : row.original.type === 'FRANCHISE_DEBIT' ? 'text-red-600' : 'text-yellow-600'}`}>
      {row.original.type === 'FRANCHISE_CREDIT' ? '+' : '-'}{paiseToRupees(row.original.amount)}
    </span>
  )},
  { accessorKey: 'description', header: 'Description' },
  { accessorKey: 'referenceId', header: 'Reference', cell: ({ row }) => <span className="font-mono text-xs">{row.original.referenceId || '—'}</span> },
]

export default function WalletPage() {
  const [tab, setTab] = useState('all')

  const filtered = tab === 'all' ? MOCK_TRANSACTIONS
    : tab === 'credit' ? MOCK_TRANSACTIONS.filter((t) => t.type === 'FRANCHISE_CREDIT')
    : tab === 'debit' ? MOCK_TRANSACTIONS.filter((t) => t.type === 'FRANCHISE_DEBIT')
    : MOCK_TRANSACTIONS.filter((t) => t.type === 'FRANCHISE_CREDIT_WITHHELD')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Wallet & Settlement</h1>
        <p className="text-muted-foreground">Financial overview and transactions</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg p-2 bg-green-50"><Wallet className="h-5 w-5 text-green-600" /></div>
              <div>
                <p className="text-sm text-muted-foreground">Balance</p>
                <p className="text-2xl font-bold text-green-600">{paiseToRupees(MOCK_WALLET.balance)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg p-2 bg-yellow-50"><MinusCircle className="h-5 w-5 text-yellow-600" /></div>
              <div>
                <p className="text-sm text-muted-foreground">Security Deposit</p>
                <p className="text-2xl font-bold text-yellow-600">{paiseToRupees(MOCK_WALLET.securityDeposit)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg p-2 bg-red-50"><ArrowDownRight className="h-5 w-5 text-red-600" /></div>
              <div>
                <p className="text-sm text-muted-foreground">COD Liability</p>
                <p className="text-2xl font-bold text-red-600">{paiseToRupees(MOCK_WALLET.pendingCodLiability)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg p-2 bg-blue-50"><ArrowUpRight className="h-5 w-5 text-blue-600" /></div>
              <div>
                <p className="text-sm text-muted-foreground">Net Payout</p>
                <p className="text-2xl font-bold text-blue-600">{paiseToRupees(MOCK_WALLET.netPayout)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Commission Summary — {MOCK_COMMISSION.month}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4 text-sm">
            <div><p className="text-muted-foreground">Pickup</p><p className="text-lg font-bold">{paiseToRupees(MOCK_COMMISSION.pickupCommission)}</p></div>
            <div><p className="text-muted-foreground">Delivery</p><p className="text-lg font-bold">{paiseToRupees(MOCK_COMMISSION.deliveryCommission)}</p></div>
            <div><p className="text-muted-foreground">RTO Handling</p><p className="text-lg font-bold">{paiseToRupees(MOCK_COMMISSION.rtoHandlingFee)}</p></div>
            <div><p className="text-muted-foreground">Total</p><p className="text-lg font-bold text-green-600">{paiseToRupees(MOCK_COMMISSION.total)}</p></div>
          </div>
        </CardContent>
      </Card>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Transaction History</h2>
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="credit">Credit</TabsTrigger>
              <TabsTrigger value="debit">Debit</TabsTrigger>
              <TabsTrigger value="withheld">Withheld</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <DataTable columns={columns} data={filtered} />
      </div>
    </div>
  )
}
