import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import toast from 'react-hot-toast'

export default function SettingsPage() {
  const [profile, setProfile] = useState({
    name: 'Delhi North Hub', code: 'DEL-N-001', managerName: 'Rajesh Kumar',
    phone: '9999999999', email: 'rajesh@dakiya.com',
  })
  const [capacity, setCapacity] = useState({ maxDaily: '500', alertPct: '80', bypassPct: '95' })
  const [bank, setBank] = useState({
    holder: 'Rajesh Kumar', account: '1234567890', ifsc: 'SBIN0001234', bankName: 'State Bank of India', upi: 'rajesh@upi',
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Franchise configuration and profile</p>
      </div>

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="capacity">Capacity</TabsTrigger>
          <TabsTrigger value="commission">Commission</TabsTrigger>
          <TabsTrigger value="bank">Bank Details</TabsTrigger>
          <TabsTrigger value="kyc">KYC</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card className="max-w-lg">
            <CardHeader><CardTitle className="text-base">Franchise Profile</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Franchise Name</Label>
                <Input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Code (read-only)</Label>
                <Input value={profile.code} disabled />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Manager Name</Label><Input value={profile.managerName} onChange={(e) => setProfile({ ...profile, managerName: e.target.value })} /></div>
                <div className="space-y-2"><Label>Phone</Label><Input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} /></div>
              </div>
              <div className="space-y-2"><Label>Email</Label><Input value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} /></div>
              <Button onClick={() => toast.success('Profile saved')}>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="capacity">
          <Card className="max-w-lg">
            <CardHeader><CardTitle className="text-base">Capacity Settings</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2"><Label>Max Daily Capacity</Label><Input type="number" value={capacity.maxDaily} onChange={(e) => setCapacity({ ...capacity, maxDaily: e.target.value })} /></div>
              <div className="space-y-2"><Label>Alert Threshold (%)</Label><Input type="number" value={capacity.alertPct} onChange={(e) => setCapacity({ ...capacity, alertPct: e.target.value })} /></div>
              <div className="space-y-2"><Label>Bypass Threshold (%)</Label><Input type="number" value={capacity.bypassPct} onChange={(e) => setCapacity({ ...capacity, bypassPct: e.target.value })} /></div>
              <Button onClick={() => toast.success('Capacity settings saved')}>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="commission">
          <Card className="max-w-lg">
            <CardHeader><CardTitle className="text-base">Commission Rates (set by admin)</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Origin Pickup Commission</span><span className="font-medium">12%</span></div>
                <Separator />
                <div className="flex justify-between"><span className="text-muted-foreground">Destination Delivery Commission</span><span className="font-medium">15%</span></div>
                <Separator />
                <div className="flex justify-between"><span className="text-muted-foreground">RTO Handling Fee</span><span className="font-medium">₹25 per parcel</span></div>
              </div>
              <p className="text-xs text-muted-foreground">Contact admin to modify commission rates.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bank">
          <Card className="max-w-lg">
            <CardHeader><CardTitle className="text-base">Bank Details</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2"><Label>Account Holder</Label><Input value={bank.holder} onChange={(e) => setBank({ ...bank, holder: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Account Number</Label><Input value={bank.account} onChange={(e) => setBank({ ...bank, account: e.target.value })} /></div>
                <div className="space-y-2"><Label>IFSC Code</Label><Input value={bank.ifsc} onChange={(e) => setBank({ ...bank, ifsc: e.target.value })} /></div>
              </div>
              <div className="space-y-2"><Label>Bank Name</Label><Input value={bank.bankName} onChange={(e) => setBank({ ...bank, bankName: e.target.value })} /></div>
              <div className="space-y-2"><Label>UPI ID</Label><Input value={bank.upi} onChange={(e) => setBank({ ...bank, upi: e.target.value })} /></div>
              <Button onClick={() => toast.success('Bank details saved')}>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="kyc">
          <Card className="max-w-lg">
            <CardHeader><CardTitle className="text-base">KYC Documents</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium text-sm">PAN Card</p>
                  <p className="text-xs text-muted-foreground">ABCDE1234F</p>
                </div>
                <Badge variant="success">Verified</Badge>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium text-sm">GST Certificate</p>
                  <p className="text-xs text-muted-foreground">29ABCDE1234F1Z5</p>
                </div>
                <Badge variant="success">Verified</Badge>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium text-sm">Address Proof</p>
                  <p className="text-xs text-muted-foreground">Aadhaar Card</p>
                </div>
                <Badge variant="warning">Pending Review</Badge>
              </div>
              <Button variant="outline" className="w-full">Upload Document</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
