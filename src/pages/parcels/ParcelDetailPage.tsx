import { useMutation, useQuery } from '@apollo/client/react'
import { useParams } from '@tanstack/react-router'
import { ArrowLeft, Copy, Scan, UserPlus, Scale, RotateCcw } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { PageHero } from '@/components/common/PageHero'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { StatusBadge } from '@/components/common/StatusBadge'
import { CountdownTimer } from '@/components/common/CountdownTimer'
import { Separator } from '@/components/ui/separator'
import { paiseToRupees, formatDate, formatDateTime, formatWeight } from '@/lib/formatters'
import { GET_PARCEL_LEGS, GET_SCAN_HISTORY, LIST_FRANCHISE_PARCELS, MOCK_PARCELS, type Parcel, type ScanEvent } from '@/graphql/queries/parcels'
import { ASSIGN_RIDER_TO_LEG } from '@/graphql/mutations/dispatch'
import { INITIATE_RTO } from '@/graphql/mutations/rto'
import { INGEST_SCAN, WEIGHT_CHECK } from '@/graphql/mutations/scan'
import { GENERATE_TRACKING_TOKEN } from '@/graphql/mutations/override'
import toast from 'react-hot-toast'

interface ParcelLeg {
  id: string
  seq: number
  type: string
  mode: string
  fromNode: string
  toNode: string
  party: string
  rider: string | null
  status: string
}

export default function ParcelDetailPage() {
  const { orderId } = useParams({ strict: false })

  const { data: parcelData } = useQuery<{ listFranchiseParcels: Parcel[] }>(LIST_FRANCHISE_PARCELS)
  const { data: legData, refetch: refetchLegs } = useQuery<{ getParcelLegs: ParcelLeg[] }>(GET_PARCEL_LEGS, {
    variables: { orderId: orderId || '' },
    skip: !orderId,
  })
  const { data: scanData, refetch: refetchScans } = useQuery<{ getScanHistory: ScanEvent[] }>(GET_SCAN_HISTORY, {
    variables: { orderId: orderId || '' },
    skip: !orderId,
  })

  const [ingestScan] = useMutation(INGEST_SCAN)
  const [assignRiderToLeg] = useMutation(ASSIGN_RIDER_TO_LEG)
  const [weightCheck] = useMutation(WEIGHT_CHECK)
  const [initiateRto] = useMutation(INITIATE_RTO)
  const [generateTrackingToken] = useMutation<{ generateTrackingToken: { trackingUrl: string } }>(GENERATE_TRACKING_TOKEN)

  const parcels = parcelData?.listFranchiseParcels ?? MOCK_PARCELS
  const parcel = parcels.find((p) => p.orderId === orderId) ?? parcels[0]
  const legs = legData?.getParcelLegs ?? []
  const scans = scanData?.getScanHistory ?? []

  const handleIngestScan = async () => {
    try {
      await ingestScan({
        variables: {
          request: {
            orderId: parcel.orderId,
            awb: parcel.awb,
            scanCode: 'ORG_HUB_IN',
          },
        },
      })
      await refetchScans()
      toast.success('Scan ingested')
    } catch {
      toast.error('Failed to ingest scan')
    }
  }

  const handleAssign = async () => {
    if (!legs[0]?.id) {
      toast.error('No pending leg available')
      return
    }
    try {
      await assignRiderToLeg({ variables: { legId: legs[0].id } })
      await refetchLegs()
      toast.success('Rider assigned')
    } catch {
      toast.error('Failed to assign rider')
    }
  }

  const handleWeightCheck = async () => {
    try {
      await weightCheck({
        variables: {
          request: {
            orderId: parcel.orderId,
            declaredWeight: parcel.weight,
            measuredWeight: parcel.weight + 120,
          },
        },
      })
      toast.success('Weight check recorded')
    } catch {
      toast.error('Failed to record weight check')
    }
  }

  const handleRto = async () => {
    try {
      await initiateRto({ variables: { orderId: parcel.orderId, reason: 'CUSTOMER_REFUSED' } })
      toast.success('RTO initiated')
    } catch {
      toast.error('Failed to initiate RTO')
    }
  }

  const handleCopyTracking = async () => {
    try {
      const response = await generateTrackingToken({ variables: { orderId: parcel.orderId, awb: parcel.awb } })
      const url = response.data?.generateTrackingToken?.trackingUrl || `https://track.dakiya.com/${parcel.awb}`
      await navigator.clipboard.writeText(url)
      toast.success('Tracking link copied!')
    } catch {
      toast.error('Failed to copy tracking link')
    }
  }

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Parcel detail"
        title={`Parcel ${parcel.awb}`}
        description={`Operational detail view for order ${parcel.orderId}, including status, addresses, leg timeline, and scan history.`}
        actions={
          <Link to="/parcels">
            <Button variant="outline" className="rounded-full border-white/80 bg-white/82 text-slate-700 hover:bg-white hover:text-slate-900 dark:border-white/10 dark:bg-white/6 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Parcels
            </Button>
          </Link>
        }
        meta={[
          { label: 'Status', value: parcel.shipmentStatus.replace(/_/g, ' ') },
          { label: 'Payment', value: parcel.paymentMode },
          { label: 'SLA', value: formatDate(parcel.slaAt) },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Order Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <StatusBadge status={parcel.shipmentStatus} className="text-sm px-3 py-1" />
                <Badge variant="outline">{parcel.orderStatus}</Badge>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">AWB</p>
                  <p className="font-mono font-medium">{parcel.awb}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Created</p>
                  <p>{formatDate(parcel.createdAt)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">SLA Deadline</p>
                  <CountdownTimer targetDate={parcel.slaAt} />
                </div>
                <div>
                  <p className="text-muted-foreground">Payment</p>
                  <p>{parcel.paymentMode} {parcel.codAmount > 0 && `- ${paiseToRupees(parcel.codAmount)}`}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Weight</p>
                  <p>{formatWeight(parcel.weight)} (charged: {formatWeight(parcel.chargeWeight)})</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Leg Type</p>
                  <p>{parcel.legType.replace('_', ' ')}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Addresses</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium text-green-600">Pickup</p>
                <p className="text-sm">Seller Store, 42 Karol Bagh Main Road</p>
                <p className="text-xs text-muted-foreground">New Delhi, Delhi 110005 | +91 98765 43210</p>
              </div>
              <Separator />
              <div>
                <p className="text-sm font-medium text-blue-600">Drop</p>
                <p className="text-sm">Rahul Mehta, B-204 Lotus Heights</p>
                <p className="text-xs text-muted-foreground">Andheri West, Mumbai 400053 | +91 98765 12345</p>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={handleIngestScan}><Scan className="mr-2 h-3.5 w-3.5" /> Ingest Scan</Button>
            <Button size="sm" variant="outline" onClick={handleAssign}><UserPlus className="mr-2 h-3.5 w-3.5" /> Assign Rider</Button>
            <Button size="sm" variant="outline" onClick={handleWeightCheck}><Scale className="mr-2 h-3.5 w-3.5" /> Weight Check</Button>
            <Button size="sm" variant="outline" className="text-red-600" onClick={handleRto}><RotateCcw className="mr-2 h-3.5 w-3.5" /> Initiate RTO</Button>
            <Button size="sm" variant="ghost" onClick={handleCopyTracking}>
              <Copy className="mr-2 h-3.5 w-3.5" /> Copy Tracking Link
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Leg Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {legs.map((leg, i) => (
                  <div key={leg.id} className="relative flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold
                        ${leg.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                          leg.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-700' :
                          'bg-gray-100 text-gray-500'}`}>
                        {leg.seq}
                      </div>
                      {i < legs.length - 1 && <div className="w-0.5 flex-1 bg-border mt-1" />}
                    </div>
                    <div className="flex-1 pb-4">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">{leg.type.replace('_', ' ')}</span>
                        <StatusBadge status={leg.status} />
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{leg.fromNode} {'->'} {leg.toNode}</p>
                      <p className="text-xs mt-0.5">
                        <span className="text-muted-foreground">Party:</span> {leg.party}
                        {leg.rider && <> | <span className="text-muted-foreground">Rider:</span> {leg.rider}</>}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Scan History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {scans.map((scan) => (
                  <div key={scan.id} className="flex items-start justify-between text-sm border-b pb-2 last:border-0">
                    <div>
                      <StatusBadge status={scan.scanCode} />
                      <p className="text-xs text-muted-foreground mt-1">{scan.actorType} • {scan.nodeId || 'node'}</p>
                      {scan.remarks && <p className="text-xs text-muted-foreground">{scan.remarks}</p>}
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{formatDateTime(scan.eventTime)}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
