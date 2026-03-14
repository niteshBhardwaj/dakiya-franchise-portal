import { useState } from 'react'
import { useQuery } from '@apollo/client/react'
import { Wallet, ArrowDownRight, ArrowUpRight, MinusCircle } from 'lucide-react'
import { type ColumnDef } from '@tanstack/react-table'
import { PageHero } from '@/components/common/PageHero'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DataTable } from '@/components/common/DataTable'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { paiseToRupees, formatDateTime } from '@/lib/formatters'
import {
  GET_COMMISSION_SUMMARY,
  GET_WALLET_SUMMARY,
  GET_WALLET_TRANSACTIONS,
  MOCK_COMMISSION,
  MOCK_TRANSACTIONS,
  MOCK_WALLET,
  type CommissionSummary,
  type WalletSummary,
  type WalletTransaction,
} from '@/graphql/queries/wallet'

const columns: ColumnDef<WalletTransaction, unknown>[] = [
  { accessorKey: 'date', header: 'Date', cell: ({ row }) => <span className="text-xs">{formatDateTime(row.original.date)}</span> },
  { accessorKey: 'type', header: 'Type', cell: ({ row }) => <StatusBadge status={row.original.type} type="transaction" /> },
  { accessorKey: 'amount', header: 'Amount', cell: ({ row }) => (
    <span className={`font-medium ${row.original.type === 'FRANCHISE_CREDIT' ? 'text-green-600' : row.original.type === 'FRANCHISE_DEBIT' ? 'text-red-600' : 'text-yellow-600'}`}>
      {row.original.type === 'FRANCHISE_CREDIT' ? '+' : '-'}{paiseToRupees(row.original.amount)}
    </span>
  )},
  { accessorKey: 'description', header: 'Description' },
  { accessorKey: 'referenceId', header: 'Reference', cell: ({ row }) => <span className="font-mono text-xs">{row.original.referenceId || '-'}</span> },
]

export default function WalletPage() {
  const [tab, setTab] = useState('all')
  const { data: walletData } = useQuery<{ getWalletSummary: WalletSummary }>(GET_WALLET_SUMMARY)
  const { data: transactionData } = useQuery<{ getWalletTransactions: WalletTransaction[] }>(GET_WALLET_TRANSACTIONS)
  const { data: commissionData } = useQuery<{ getCommissionSummary: CommissionSummary }>(GET_COMMISSION_SUMMARY)

  const wallet = walletData?.getWalletSummary ?? MOCK_WALLET
  const transactions = transactionData?.getWalletTransactions ?? MOCK_TRANSACTIONS
  const commission = commissionData?.getCommissionSummary ?? MOCK_COMMISSION

  const filtered = tab === 'all' ? transactions
    : tab === 'credit' ? transactions.filter((t) => t.type === 'FRANCHISE_CREDIT')
    : tab === 'debit' ? transactions.filter((t) => t.type === 'FRANCHISE_DEBIT')
    : transactions.filter((t) => t.type === 'FRANCHISE_CREDIT_WITHHELD')

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Finance desk"
        title="Wallet & Settlement"
        description="Review balance, COD liability, commission buildup, and transaction movement across the franchise ledger."
        meta={[
          { label: 'Balance', value: paiseToRupees(wallet.balance) },
          { label: 'Net payout', value: paiseToRupees(wallet.netPayout) },
          { label: 'Security deposit', value: paiseToRupees(wallet.securityDeposit) },
        ]}
      />

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg p-2 bg-green-50"><Wallet className="h-5 w-5 text-green-600" /></div>
              <div>
                <p className="text-sm text-muted-foreground">Balance</p>
                <p className="text-2xl font-bold text-green-600">{paiseToRupees(wallet.balance)}</p>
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
                <p className="text-2xl font-bold text-yellow-600">{paiseToRupees(wallet.securityDeposit)}</p>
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
                <p className="text-2xl font-bold text-red-600">{paiseToRupees(wallet.pendingCodLiability)}</p>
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
                <p className="text-2xl font-bold text-blue-600">{paiseToRupees(wallet.netPayout)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Commission Summary - {commission.month}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4 text-sm">
            <div><p className="text-muted-foreground">Pickup</p><p className="text-lg font-bold">{paiseToRupees(commission.pickupCommission)}</p></div>
            <div><p className="text-muted-foreground">Delivery</p><p className="text-lg font-bold">{paiseToRupees(commission.deliveryCommission)}</p></div>
            <div><p className="text-muted-foreground">RTO Handling</p><p className="text-lg font-bold">{paiseToRupees(commission.rtoHandlingFee)}</p></div>
            <div><p className="text-muted-foreground">Total</p><p className="text-lg font-bold text-green-600">{paiseToRupees(commission.total)}</p></div>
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
