import { useState } from 'react'
import { useMutation } from '@apollo/client/react'
import { useNavigate, Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CREATE_RIDER } from '@/graphql/mutations/riders'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'

export default function CreateRiderPage() {
  const { user } = useAuth()
  const [createRider] = useMutation(CREATE_RIDER)
  const navigate = useNavigate()
  const [form, setForm] = useState({
    code: '', name: '', phone: '', email: '', password: '', vehicleType: 'Bike', partyType: 'FRANCHISE', maxDailyCod: '15000',
  })

  const update = (key: string, value: string) => setForm({ ...form, [key]: value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.code || !form.name || !form.phone || !form.password) {
      toast.error('Please fill all required fields')
      return
    }
    if (form.phone.length !== 10) {
      toast.error('Phone must be 10 digits')
      return
    }
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }
    try {
      await createRider({
        variables: {
          request: {
            code: form.code,
            name: form.name,
            phone: form.phone,
            email: form.email || null,
            password: form.password,
            partyType: form.partyType,
            franchiseId: user?.franchiseId || 'fr_001',
            maxDailyCodLimit: Number(form.maxDailyCod) * 100,
          },
        },
      })
      toast.success(`Rider ${form.name} created successfully`)
      navigate({ to: '/riders' })
    } catch {
      toast.error('Failed to create rider')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/riders"><Button variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button></Link>
        <div>
          <h1 className="text-2xl font-bold">Add Rider</h1>
          <p className="text-muted-foreground">Register a new rider for your franchise</p>
        </div>
      </div>

      <Card className="max-w-lg">
        <CardHeader><CardTitle className="text-base">Rider Details</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Rider Code *</Label>
                <Input placeholder="RDR-XXX" value={form.code} onChange={(e) => update('code', e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Full Name *</Label>
                <Input placeholder="Full name" value={form.name} onChange={(e) => update('name', e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Phone *</Label>
                <Input placeholder="10-digit phone" value={form.phone} onChange={(e) => update('phone', e.target.value)} maxLength={10} />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input placeholder="email@example.com" value={form.email} onChange={(e) => update('email', e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Password *</Label>
              <Input type="password" placeholder="Min 6 characters" value={form.password} onChange={(e) => update('password', e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Vehicle Type</Label>
                <Select value={form.vehicleType} onValueChange={(v) => update('vehicleType', v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Bike">Bike</SelectItem>
                    <SelectItem value="Van">Van</SelectItem>
                    <SelectItem value="Tempo">Tempo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Party Type</Label>
                <Select value={form.partyType} onValueChange={(v) => update('partyType', v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="FRANCHISE">Franchise</SelectItem>
                    <SelectItem value="COMPANY">Company</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Max Daily COD Limit (₹)</Label>
              <Input type="number" value={form.maxDailyCod} onChange={(e) => update('maxDailyCod', e.target.value)} />
            </div>
            <Button type="submit" className="w-full">Create Rider</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
