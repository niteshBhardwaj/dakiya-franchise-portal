import { useState } from 'react'
import { useMutation, useQuery } from '@apollo/client/react'
import { PageHero } from '@/components/common/PageHero'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { UPDATE_FRANCHISE } from '@/graphql/mutations/override'
import { GET_FRANCHISE_BY_ID } from '@/graphql/queries/dashboard'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'

interface FranchiseDetails {
  id: string
  code: string
  name: string
  managerName: string
  managerPhone: string
  managerEmail: string
  maxDailyCapacity: number
  alertThresholdPct: number
  bypassThresholdPct: number
  commissionConfig?: {
    originPickupPct: number
    destinationDelivPct: number
    rtoHandlingFee: number
  }
  bankDetails?: {
    accountHolderName: string
    accountNumber: string
    bankName: string
    ifscCode: string
    upiId: string
  }
  kycStatus?: string
}

export default function SettingsPage() {
  const { user } = useAuth()
  const franchiseId = user?.franchiseId || 'fr_001'
  const { data, refetch } = useQuery<{ getFranchiseById: FranchiseDetails }>(GET_FRANCHISE_BY_ID, {
    variables: { request: { id: franchiseId } },
  })
  const [updateFranchise] = useMutation(UPDATE_FRANCHISE)

  const [profileDraft, setProfileDraft] = useState<Partial<{ name: string; managerName: string; phone: string; email: string }>>({})
  const [capacityDraft, setCapacityDraft] = useState<Partial<{ maxDaily: string; alertPct: string; bypassPct: string }>>({})
  const [bankDraft, setBankDraft] = useState<Partial<{ holder: string; account: string; ifsc: string; bankName: string; upi: string }>>({})
  const franchise = data?.getFranchiseById
  const profile = {
    name: profileDraft.name ?? franchise?.name ?? '',
    code: franchise?.code ?? '',
    managerName: profileDraft.managerName ?? franchise?.managerName ?? '',
    phone: profileDraft.phone ?? franchise?.managerPhone ?? '',
    email: profileDraft.email ?? franchise?.managerEmail ?? '',
  }
  const capacity = {
    maxDaily: capacityDraft.maxDaily ?? String(franchise?.maxDailyCapacity ?? ''),
    alertPct: capacityDraft.alertPct ?? String(franchise?.alertThresholdPct ?? ''),
    bypassPct: capacityDraft.bypassPct ?? String(franchise?.bypassThresholdPct ?? ''),
  }
  const bank = {
    holder: bankDraft.holder ?? franchise?.bankDetails?.accountHolderName ?? '',
    account: bankDraft.account ?? franchise?.bankDetails?.accountNumber ?? '',
    ifsc: bankDraft.ifsc ?? franchise?.bankDetails?.ifscCode ?? '',
    bankName: bankDraft.bankName ?? franchise?.bankDetails?.bankName ?? '',
    upi: bankDraft.upi ?? franchise?.bankDetails?.upiId ?? '',
  }

  const saveProfile = async () => {
    try {
      await updateFranchise({
        variables: {
          request: {
            id: franchiseId,
            name: profile.name,
            managerName: profile.managerName,
            managerPhone: profile.phone,
            managerEmail: profile.email,
          },
        },
      })
      await refetch()
      setProfileDraft({})
      toast.success('Profile saved')
    } catch {
      toast.error('Failed to save profile')
    }
  }

  const saveCapacity = async () => {
    try {
      await updateFranchise({
        variables: {
          request: {
            id: franchiseId,
            maxDailyCapacity: Number(capacity.maxDaily),
            alertThresholdPct: Number(capacity.alertPct),
            bypassThresholdPct: Number(capacity.bypassPct),
          },
        },
      })
      await refetch()
      setCapacityDraft({})
      toast.success('Capacity settings saved')
    } catch {
      toast.error('Failed to save capacity settings')
    }
  }

  const saveBank = async () => {
    try {
      await updateFranchise({
        variables: {
          request: {
            id: franchiseId,
            bankDetails: {
              accountHolderName: bank.holder,
              accountNumber: bank.account,
              ifscCode: bank.ifsc,
              bankName: bank.bankName,
              upiId: bank.upi,
            },
          },
        },
      })
      await refetch()
      setBankDraft({})
      toast.success('Bank details saved')
    } catch {
      toast.error('Failed to save bank details')
    }
  }

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Configuration"
        title="Settings"
        description="Manage franchise identity, manager contact details, capacity thresholds, payout settings, and KYC state."
        meta={[
          { label: 'Franchise', value: franchise?.code ?? '-' },
          { label: 'KYC', value: franchise?.kycStatus ?? 'Pending' },
          { label: 'Capacity', value: String(franchise?.maxDailyCapacity ?? 0) },
        ]}
      />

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
                <Input value={profile.name} onChange={(e) => setProfileDraft((prev) => ({ ...prev, name: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label>Code (read-only)</Label>
                <Input value={profile.code} disabled />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Manager Name</Label><Input value={profile.managerName} onChange={(e) => setProfileDraft((prev) => ({ ...prev, managerName: e.target.value }))} /></div>
                <div className="space-y-2"><Label>Phone</Label><Input value={profile.phone} onChange={(e) => setProfileDraft((prev) => ({ ...prev, phone: e.target.value }))} /></div>
              </div>
              <div className="space-y-2"><Label>Email</Label><Input value={profile.email} onChange={(e) => setProfileDraft((prev) => ({ ...prev, email: e.target.value }))} /></div>
              <Button onClick={saveProfile}>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="capacity">
          <Card className="max-w-lg">
            <CardHeader><CardTitle className="text-base">Capacity Settings</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2"><Label>Max Daily Capacity</Label><Input type="number" value={capacity.maxDaily} onChange={(e) => setCapacityDraft((prev) => ({ ...prev, maxDaily: e.target.value }))} /></div>
              <div className="space-y-2"><Label>Alert Threshold (%)</Label><Input type="number" value={capacity.alertPct} onChange={(e) => setCapacityDraft((prev) => ({ ...prev, alertPct: e.target.value }))} /></div>
              <div className="space-y-2"><Label>Bypass Threshold (%)</Label><Input type="number" value={capacity.bypassPct} onChange={(e) => setCapacityDraft((prev) => ({ ...prev, bypassPct: e.target.value }))} /></div>
              <Button onClick={saveCapacity}>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="commission">
          <Card className="max-w-lg">
            <CardHeader><CardTitle className="text-base">Commission Rates (set by admin)</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Origin Pickup Commission</span><span className="font-medium">{franchise?.commissionConfig?.originPickupPct ?? 0}%</span></div>
                <Separator />
                <div className="flex justify-between"><span className="text-muted-foreground">Destination Delivery Commission</span><span className="font-medium">{franchise?.commissionConfig?.destinationDelivPct ?? 0}%</span></div>
                <Separator />
                <div className="flex justify-between"><span className="text-muted-foreground">RTO Handling Fee</span><span className="font-medium">INR {(franchise?.commissionConfig?.rtoHandlingFee ?? 0) / 100}</span></div>
              </div>
              <p className="text-xs text-muted-foreground">Contact admin to modify commission rates.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bank">
          <Card className="max-w-lg">
            <CardHeader><CardTitle className="text-base">Bank Details</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2"><Label>Account Holder</Label><Input value={bank.holder} onChange={(e) => setBankDraft((prev) => ({ ...prev, holder: e.target.value }))} /></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Account Number</Label><Input value={bank.account} onChange={(e) => setBankDraft((prev) => ({ ...prev, account: e.target.value }))} /></div>
                <div className="space-y-2"><Label>IFSC Code</Label><Input value={bank.ifsc} onChange={(e) => setBankDraft((prev) => ({ ...prev, ifsc: e.target.value }))} /></div>
              </div>
              <div className="space-y-2"><Label>Bank Name</Label><Input value={bank.bankName} onChange={(e) => setBankDraft((prev) => ({ ...prev, bankName: e.target.value }))} /></div>
              <div className="space-y-2"><Label>UPI ID</Label><Input value={bank.upi} onChange={(e) => setBankDraft((prev) => ({ ...prev, upi: e.target.value }))} /></div>
              <Button onClick={saveBank}>Save Changes</Button>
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
                  <p className="text-xs text-muted-foreground">Stored in backend</p>
                </div>
                <Badge variant={(franchise?.kycStatus || '').toUpperCase() === 'VERIFIED' ? 'success' : 'warning'}>
                  {franchise?.kycStatus || 'PENDING'}
                </Badge>
              </div>
              <Button variant="outline" className="w-full">Upload Document</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
