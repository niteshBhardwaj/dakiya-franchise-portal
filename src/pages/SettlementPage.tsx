import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { paiseToRupees, formatDate } from '@/lib/formatters'

const MOCK_PAYOUTS = [
  { id: 'p1', date: '2026-02-25', amount: 2200000, status: 'COMPLETED', reference: 'PAY-20260225-001', method: 'NEFT' },
  { id: 'p2', date: '2026-02-18', amount: 2800000, status: 'COMPLETED', reference: 'PAY-20260218-001', method: 'NEFT' },
  { id: 'p3', date: '2026-02-11', amount: 1900000, status: 'COMPLETED', reference: 'PAY-20260211-001', method: 'NEFT' },
  { id: 'p4', date: '2026-02-04', amount: 3100000, status: 'COMPLETED', reference: 'PAY-20260204-001', method: 'NEFT' },
]

export default function SettlementPage() {
  const totalPaid = MOCK_PAYOUTS.reduce((s, p) => s + p.amount, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settlement</h1>
        <p className="text-muted-foreground">Payout history and settlement details</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Total Paid Out (This Month)</p>
            <p className="text-3xl font-bold text-green-600 mt-1">{paiseToRupees(totalPaid)}</p>
            <p className="text-xs text-muted-foreground mt-1">{MOCK_PAYOUTS.length} payouts</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Next Payout Estimate</p>
            <p className="text-3xl font-bold mt-1">{paiseToRupees(2570000)}</p>
            <p className="text-xs text-muted-foreground mt-1">Scheduled: 04 Mar 2026</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Payout History</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Reference</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_PAYOUTS.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>{formatDate(p.date)}</TableCell>
                  <TableCell className="font-medium text-green-600">{paiseToRupees(p.amount)}</TableCell>
                  <TableCell>{p.method}</TableCell>
                  <TableCell className="font-mono text-xs">{p.reference}</TableCell>
                  <TableCell><Badge variant="success">{p.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
