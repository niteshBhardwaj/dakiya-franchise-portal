import { useState } from 'react'
import { CalendarDays, Plus, Trash2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { formatDate } from '@/lib/formatters'
import toast from 'react-hot-toast'

interface Holiday {
  id: string
  date: string
  reason: string
}

const INITIAL_HOLIDAYS: Holiday[] = [
  { id: 'h1', date: '2026-03-14', reason: 'Holi' },
  { id: 'h2', date: '2026-03-30', reason: 'Eid-ul-Fitr' },
  { id: 'h3', date: '2026-04-14', reason: 'Ambedkar Jayanti' },
  { id: 'h4', date: '2026-08-15', reason: 'Independence Day' },
  { id: 'h5', date: '2026-10-02', reason: 'Gandhi Jayanti' },
]

export default function HolidaysPage() {
  const [holidays, setHolidays] = useState<Holiday[]>(INITIAL_HOLIDAYS)
  const [newDate, setNewDate] = useState('')
  const [newReason, setNewReason] = useState('')
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const handleAdd = () => {
    if (!newDate || !newReason) { toast.error('Enter date and reason'); return }
    setHolidays([...holidays, { id: `h${Date.now()}`, date: newDate, reason: newReason }])
    setNewDate('')
    setNewReason('')
    toast.success('Holiday added')
  }

  const handleDelete = () => {
    if (!deleteId) return
    setHolidays(holidays.filter((h) => h.id !== deleteId))
    setDeleteId(null)
    toast.success('Holiday removed')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Holiday Management</h1>
        <p className="text-muted-foreground">Manage franchise non-operational days</p>
      </div>

      <Card className="max-w-2xl">
        <CardHeader><CardTitle className="text-base flex items-center gap-2"><Plus className="h-4 w-4" /> Add Holiday</CardTitle></CardHeader>
        <CardContent>
          <div className="flex gap-3 items-end">
            <div className="space-y-2 flex-1">
              <Label>Date</Label>
              <Input type="date" value={newDate} onChange={(e) => setNewDate(e.target.value)} />
            </div>
            <div className="space-y-2 flex-[2]">
              <Label>Reason</Label>
              <Input placeholder="e.g. Diwali" value={newReason} onChange={(e) => setNewReason(e.target.value)} />
            </div>
            <Button onClick={handleAdd}><CalendarDays className="mr-2 h-4 w-4" /> Add</Button>
          </div>
        </CardContent>
      </Card>

      <Card className="max-w-2xl">
        <CardHeader><CardTitle className="text-base">Holidays ({holidays.length})</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {holidays.sort((a, b) => a.date.localeCompare(b.date)).map((h) => (
                <TableRow key={h.id}>
                  <TableCell>{formatDate(h.date)}</TableCell>
                  <TableCell>{h.reason}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-red-600" onClick={() => setDeleteId(h.id)}>
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Remove Holiday"
        description="Are you sure you want to remove this holiday?"
        onConfirm={handleDelete}
        variant="destructive"
      />
    </div>
  )
}
