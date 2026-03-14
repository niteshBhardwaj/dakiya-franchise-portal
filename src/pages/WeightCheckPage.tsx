import { useState } from 'react'
import { useMutation, useQuery } from '@apollo/client/react'
import { Scale, Search, CheckCircle, AlertTriangle } from 'lucide-react'
import { PageHero } from '@/components/common/PageHero'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { formatWeight, paiseToRupees } from '@/lib/formatters'
import { LIST_FRANCHISE_PARCELS, type Parcel } from '@/graphql/queries/parcels'
import { WEIGHT_CHECK } from '@/graphql/mutations/scan'
import toast from 'react-hot-toast'

export default function WeightCheckPage() {
  const [awb, setAwb] = useState('')
  const [selectedParcel, setSelectedParcel] = useState<Parcel | null>(null)
  const [measuredWeight, setMeasuredWeight] = useState('')
  const [measuredL, setMeasuredL] = useState('')
  const [measuredB, setMeasuredB] = useState('')
  const [measuredH, setMeasuredH] = useState('')
  const [result, setResult] = useState<{ diff: number; surcharge: number } | null>(null)
  const { data } = useQuery<{ listFranchiseParcels: Parcel[] }>(LIST_FRANCHISE_PARCELS)
  const [weightCheck] = useMutation(WEIGHT_CHECK)

  const handleSearch = () => {
    if (!awb.trim()) { toast.error('Enter AWB or Order ID'); return }
    const found = data?.listFranchiseParcels?.find((p) => p.awb === awb.trim() || p.orderId === awb.trim()) ?? null
    if (!found) {
      toast.error('Parcel not found')
      setSelectedParcel(null)
      return
    }
    setSelectedParcel(found)
    setResult(null)
    toast.success('Parcel found')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedParcel || !measuredWeight) { toast.error('Enter measured weight'); return }
    const mw = parseInt(measuredWeight, 10)
    try {
      await weightCheck({
        variables: {
          request: {
            orderId: selectedParcel.orderId,
            declaredWeight: selectedParcel.weight,
            measuredWeight: mw,
            measuredLength: measuredL ? parseInt(measuredL, 10) : null,
            measuredBreadth: measuredB ? parseInt(measuredB, 10) : null,
            measuredHeight: measuredH ? parseInt(measuredH, 10) : null,
          },
        },
      })
      const diff = mw - selectedParcel.weight
      const surcharge = diff > 100 ? Math.ceil(diff / 500) * 50 : 0
      setResult({ diff, surcharge })
      toast.success('Weight check recorded')
    } catch {
      toast.error('Failed to record weight check')
    }
  }

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Reconciliation"
        title="Weight Check"
        description="Search a parcel, compare measured dimensions against the declared values, and capture overweight adjustments."
        meta={[
          { label: 'Parcel loaded', value: selectedParcel ? selectedParcel.awb : 'Awaiting search' },
          { label: 'Variance', value: result ? formatWeight(result.diff) : '-' },
        ]}
      />

      <Card className="max-w-2xl">
        <CardHeader><CardTitle className="text-base flex items-center gap-2"><Scale className="h-4 w-4" /> Parcel Weight Check</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          <div className="flex gap-2">
            <Input
              placeholder="Scan or enter AWB / Order ID"
              value={awb}
              onChange={(e) => setAwb(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleSearch() }}
              className="text-lg h-12"
              autoFocus
            />
            <Button size="lg" onClick={handleSearch}><Search className="mr-2 h-4 w-4" /> Find</Button>
          </div>

          {selectedParcel && (
            <>
              <div className="rounded-lg bg-muted/50 p-4">
                <h3 className="font-medium mb-2">Declared Values</h3>
                <div className="grid grid-cols-4 gap-4 text-sm">
                  <div><p className="text-muted-foreground">Weight</p><p className="font-medium">{formatWeight(selectedParcel.weight)}</p></div>
                  <div><p className="text-muted-foreground">Length</p><p className="font-medium">-</p></div>
                  <div><p className="text-muted-foreground">Breadth</p><p className="font-medium">-</p></div>
                  <div><p className="text-muted-foreground">Height</p><p className="font-medium">-</p></div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-medium">Measured Values</h3>
                <div className="grid grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label>Weight (g) *</Label>
                    <Input type="number" placeholder="grams" value={measuredWeight} onChange={(e) => setMeasuredWeight(e.target.value)} className="text-lg h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label>Length (cm)</Label>
                    <Input type="number" placeholder="cm" value={measuredL} onChange={(e) => setMeasuredL(e.target.value)} className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label>Breadth (cm)</Label>
                    <Input type="number" placeholder="cm" value={measuredB} onChange={(e) => setMeasuredB(e.target.value)} className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label>Height (cm)</Label>
                    <Input type="number" placeholder="cm" value={measuredH} onChange={(e) => setMeasuredH(e.target.value)} className="h-12" />
                  </div>
                </div>
                <Button type="submit" size="lg" className="w-full">Record Weight Check</Button>
              </form>

              {result && (
                <div className={`rounded-lg p-4 flex items-center gap-3 ${
                  Math.abs(result.diff) > 100 ? 'bg-red-50 border border-red-200' : 'bg-green-50 border border-green-200'
                }`}>
                  {Math.abs(result.diff) > 100 ? (
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                  ) : (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  )}
                  <div>
                    <p className="font-medium">
                      Weight difference: {result.diff > 0 ? '+' : ''}{formatWeight(result.diff)}
                    </p>
                    {result.surcharge > 0 && (
                      <p className="text-sm text-red-600">Estimated surcharge: {paiseToRupees(result.surcharge)}</p>
                    )}
                    {result.surcharge === 0 && (
                      <p className="text-sm text-green-600">Within tolerance - no adjustment needed</p>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
