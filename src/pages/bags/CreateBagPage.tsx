import { useState } from 'react'
import { useMutation, useQuery } from '@apollo/client/react'
import { useNavigate, Link } from '@tanstack/react-router'
import { ArrowLeft, Luggage } from 'lucide-react'
import { PageHero } from '@/components/common/PageHero'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CREATE_TRANSIT_BAG } from '@/graphql/mutations/bags'
import { LIST_HUBS, MOCK_HUBS, type Hub } from '@/graphql/queries/bags'
import toast from 'react-hot-toast'

export default function CreateBagPage() {
  const navigate = useNavigate()
  const [createTransitBag] = useMutation(CREATE_TRANSIT_BAG)
  const [originHub, setOriginHub] = useState('hub1')
  const [destinationHub, setDestinationHub] = useState('')
  const [barcode, setBarcode] = useState('')
  const { data } = useQuery<{ listHubs: Hub[] }>(LIST_HUBS, { variables: { request: {} } })

  const hubs = data?.listHubs ?? MOCK_HUBS

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!destinationHub || !barcode) {
      toast.error('Please fill all fields')
      return
    }
    try {
      await createTransitBag({
        variables: {
          request: {
            barcode,
            originFranchiseId: originHub,
            destinationFranchiseId: destinationHub,
          },
        },
      })
      toast.success(`Bag ${barcode} created successfully`)
      navigate({ to: '/bags' })
    } catch {
      toast.error('Failed to create bag')
    }
  }

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Create bag"
        title="Create Transit Bag"
        description="Set origin, destination, and barcode details before the bag moves into the active sorting and dispatch flow."
        actions={
          <Link to="/bags">
            <Button variant="outline" className="rounded-full border-white/80 bg-white/82 text-slate-700 hover:bg-white hover:text-slate-900 dark:border-white/10 dark:bg-white/6 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Bags
            </Button>
          </Link>
        }
        meta={[{ label: 'Available hubs', value: String(hubs.length) }]}
      />

      <Card className="max-w-lg">
        <CardHeader><CardTitle className="text-base"><span className="inline-flex items-center gap-2"><Luggage className="h-4 w-4 text-primary" /> Bag Details</span></CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Origin Hub</Label>
              <Select value={originHub} onValueChange={setOriginHub}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {hubs.map((h) => <SelectItem key={h.id} value={h.id}>{h.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Destination Hub</Label>
              <Select value={destinationHub} onValueChange={setDestinationHub}>
                <SelectTrigger><SelectValue placeholder="Select destination hub" /></SelectTrigger>
                <SelectContent>
                  {hubs.filter((h) => h.id !== originHub).map((h) => <SelectItem key={h.id} value={h.id}>{h.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Barcode</Label>
              <Input placeholder="Enter or scan barcode" value={barcode} onChange={(e) => setBarcode(e.target.value)} autoFocus />
            </div>
            <Button type="submit" className="w-full">Create Bag</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
