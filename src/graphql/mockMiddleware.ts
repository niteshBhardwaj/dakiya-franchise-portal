import { MOCK_BAGS, MOCK_HUBS } from '@/graphql/queries/bags'
import { MOCK_COD_PENDING } from '@/graphql/queries/cod'
import { MOCK_DASHBOARD } from '@/graphql/queries/dashboard'
import { MOCK_UNASSIGNED_LEGS, MOCK_RIDER_SCORES } from '@/graphql/queries/dispatch'
import { MOCK_PARCELS } from '@/graphql/queries/parcels'
import { MOCK_RIDERS } from '@/graphql/queries/riders'
import { MOCK_SLA_BREACHES } from '@/graphql/queries/sla'
import { MOCK_COMMISSION, MOCK_SETTLEMENT_PAYOUTS, MOCK_TRANSACTIONS, MOCK_WALLET } from '@/graphql/queries/wallet'

type GraphqlVariables = Record<string, unknown>

type ParcelLeg = {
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

let demoRiders = MOCK_RIDERS.map((r) => ({ ...r }))
let demoBags = MOCK_BAGS.map((b) => ({ ...b }))
const demoParcels = MOCK_PARCELS.map((p) => ({ ...p }))
let demoSlaBreaches = MOCK_SLA_BREACHES.map((b) => ({ ...b }))
let demoUnassignedLegs = MOCK_UNASSIGNED_LEGS.map((l) => ({ ...l }))
const demoRiderScores = MOCK_RIDER_SCORES.map((s) => ({ ...s }))
const demoCodPending = MOCK_COD_PENDING.map((entry) => ({ ...entry, orders: entry.orders.map((o) => ({ ...o })) }))
const demoWalletSummary = { ...MOCK_WALLET }
const demoWalletTransactions = MOCK_TRANSACTIONS.map((t) => ({ ...t }))
const demoCommission = { ...MOCK_COMMISSION }
const demoSettlementPayouts = MOCK_SETTLEMENT_PAYOUTS.map((p) => ({ ...p }))

let demoFranchise = {
  id: 'fr_001',
  code: 'DEL-N-001',
  name: 'Delhi North Hub',
  status: 'ACTIVE',
  maxDailyCapacity: 500,
  alertThresholdPct: 80,
  bypassThresholdPct: 95,
  managerName: 'Rajesh Kumar',
  managerPhone: '9999999999',
  managerEmail: 'rajesh@dakiya.com',
  serviceablePickupPincodes: ['110001', '110002'],
  serviceableDeliveryPincodes: ['110003', '110004'],
  kycStatus: 'VERIFIED',
  securityDeposit: MOCK_WALLET.securityDeposit,
  commissionConfig: {
    originPickupPct: 12,
    destinationDelivPct: 15,
    rtoHandlingFee: 2500,
  },
  bankDetails: {
    accountHolderName: 'Rajesh Kumar',
    accountNumber: '1234567890',
    bankName: 'State Bank of India',
    ifscCode: 'SBIN0001234',
    upiId: 'rajesh@upi',
  },
  createdAt: '2025-01-01T00:00:00Z',
  updatedAt: new Date().toISOString(),
}

let demoHolidays = [
  { id: 'h1', franchiseId: 'fr_001', date: '2026-03-14', reason: 'Holi', createdAt: '2026-01-01T00:00:00Z' },
  { id: 'h2', franchiseId: 'fr_001', date: '2026-03-30', reason: 'Eid-ul-Fitr', createdAt: '2026-01-01T00:00:00Z' },
  { id: 'h3', franchiseId: 'fr_001', date: '2026-04-14', reason: 'Ambedkar Jayanti', createdAt: '2026-01-01T00:00:00Z' },
  { id: 'h4', franchiseId: 'fr_001', date: '2026-08-15', reason: 'Independence Day', createdAt: '2026-01-01T00:00:00Z' },
  { id: 'h5', franchiseId: 'fr_001', date: '2026-10-02', reason: 'Gandhi Jayanti', createdAt: '2026-01-01T00:00:00Z' },
]

const demoBagParcels: Record<string, Array<{ orderId: string; awb: string; status: string }>> = {
  bag1: [
    { orderId: 'ORD001', awb: 'DKY100001', status: 'AT_ORIGIN_HUB' },
    { orderId: 'ORD006', awb: 'DKY100006', status: 'AT_ORIGIN_HUB' },
    { orderId: 'ORD007', awb: 'DKY100007', status: 'AT_ORIGIN_HUB' },
  ],
}

const demoParcelLegs: Record<string, ParcelLeg[]> = {
  ORD001: [
    { id: 'l1', seq: 1, type: 'FIRST_MILE', mode: 'SURFACE', fromNode: 'Seller - Karol Bagh', toNode: 'Delhi North SC', party: 'FRANCHISE', rider: 'Priya Sharma', status: 'COMPLETED' },
    { id: 'l2', seq: 2, type: 'MID_MILE', mode: 'SURFACE', fromNode: 'Delhi North SC', toNode: 'Mumbai Central SC', party: 'COMPANY', rider: null, status: 'IN_PROGRESS' },
    { id: 'l3', seq: 3, type: 'LAST_MILE', mode: 'SURFACE', fromNode: 'Mumbai Central SC', toNode: 'Customer - Andheri', party: 'FRANCHISE', rider: null, status: 'PENDING' },
  ],
}

const demoAssignmentsByRider: Record<string, Array<{
  legId: string
  orderId: string
  seq: number
  type: string
  mode: string
  status: string
  scheduledAt: string | null
}>> = {
  r1: [
    { legId: 'l10', orderId: 'ORD010', seq: 1, type: 'LAST_MILE', mode: 'SURFACE', status: 'IN_PROGRESS', scheduledAt: null },
    { legId: 'l11', orderId: 'ORD011', seq: 2, type: 'LAST_MILE', mode: 'SURFACE', status: 'IN_PROGRESS', scheduledAt: null },
  ],
  r2: [
    { legId: 'l12', orderId: 'ORD012', seq: 1, type: 'LAST_MILE', mode: 'SURFACE', status: 'ASSIGNED', scheduledAt: null },
  ],
}

function getFranchiseId(variables: GraphqlVariables): string {
  const direct = variables.franchiseId
  if (typeof direct === 'string' && direct.length > 0) return direct
  const request = variables.request
  if (request && typeof request === 'object' && 'franchiseId' in request) {
    const value = (request as { franchiseId?: string }).franchiseId
    if (typeof value === 'string' && value.length > 0) return value
  }
  return 'fr_001'
}

function upsertRecentScan(orderId: string, awb: string, scanCode: string) {
  MOCK_DASHBOARD.recentScans = [
    {
      id: `scan_${Date.now()}`,
      orderId,
      awb,
      scanCode,
      eventTime: new Date().toISOString(),
      actorType: 'OPS_USER',
      actorId: 'mgr_001',
    },
    ...MOCK_DASHBOARD.recentScans.slice(0, 9),
  ]
}

function maskContactIdentifier(identifier: string): string {
  if (identifier.includes('@')) {
    const [localPart, domain] = identifier.split('@')
    const visible = localPart.slice(0, 2)
    return `${visible}${'*'.repeat(Math.max(localPart.length - 2, 1))}@${domain}`
  }

  const digits = identifier.replace(/\D/g, '')
  if (digits.length < 4) {
    return identifier
  }

  return `${'*'.repeat(Math.max(digits.length - 4, 1))}${digits.slice(-4)}`
}

export function resolveDemoOperation(operationName: string, variables: GraphqlVariables): Record<string, unknown> | null {
  switch (operationName) {
    case 'FranchiseManagerLogin': {
      const request = (variables.request as { contactIdentifier?: string; password?: string } | undefined) ?? {}
      const identifier = request.contactIdentifier?.trim()
      const isKnownManager = identifier === 'rajesh@dakiya.com' || identifier === '9999999999'
      if (!isKnownManager || !request.password) {
        throw new Error('Invalid email or password')
      }
      return {
        franchiseManagerLogin: {
          authToken: 'mock-jwt-token-franchise-manager',
          refreshToken: 'mock-refresh-token-franchise-manager',
        },
      }
    }
    case 'FranchiseForgotPassword': {
      const request = (variables.request as { contactIdentifier?: string } | undefined) ?? {}
      const identifier = request.contactIdentifier?.trim() || ''
      const isKnownManager = identifier === 'rajesh@dakiya.com' || identifier === '9999999999'
      return {
        franchiseForgotPassword: {
          token: isKnownManager ? 'mock-otp-session-token' : '',
          contactIdentifier: identifier ? maskContactIdentifier(identifier) : null,
        },
      }
    }
    case 'VerifyOtp': {
      const request = (variables.request as { token?: string; code?: number } | undefined) ?? {}
      if (!request.token || request.code !== 123456) {
        throw new Error('Invalid OTP')
      }
      return {
        verifyOtp: {
          token: 'mock-verified-reset-token',
        },
      }
    }
    case 'FranchiseResetPassword': {
      const request = (variables.request as { token?: string; password?: string } | undefined) ?? {}
      if (!request.token || !request.password || request.password.length < 6) {
        throw new Error('Password must be at least 6 characters')
      }
      return {
        franchiseResetPassword: {
          message: 'Password updated successfully',
        },
      }
    }
    case 'FranchiseLogout':
      return {
        franchiseLogout: {
          message: 'Logged out successfully',
        },
      }
    case 'FranchiseMe':
      return {
        franchiseMe: {
          id: 'mgr_001',
          name: 'Rajesh Kumar',
          email: 'rajesh@dakiya.com',
          phone: '9999999999',
          isActive: true,
          franchiseId: demoFranchise.id,
          franchise: {
            id: demoFranchise.id,
            name: demoFranchise.name,
            code: demoFranchise.code,
            status: demoFranchise.status,
          },
          createdAt: '2025-01-01T00:00:00Z',
          updatedAt: new Date().toISOString(),
        },
      }
    case 'GetDashboardOverview':
      return { getDashboardOverview: MOCK_DASHBOARD }
    case 'GetFranchiseById':
      return { getFranchiseById: { ...demoFranchise } }
    case 'UpdateFranchise': {
      const request = (variables.request as Record<string, unknown> | undefined) ?? {}
      demoFranchise = {
        ...demoFranchise,
        name: (request.name as string | undefined) ?? demoFranchise.name,
        maxDailyCapacity: (request.maxDailyCapacity as number | undefined) ?? demoFranchise.maxDailyCapacity,
        alertThresholdPct: (request.alertThresholdPct as number | undefined) ?? demoFranchise.alertThresholdPct,
        bypassThresholdPct: (request.bypassThresholdPct as number | undefined) ?? demoFranchise.bypassThresholdPct,
        managerName: (request.managerName as string | undefined) ?? demoFranchise.managerName,
        managerPhone: (request.managerPhone as string | undefined) ?? demoFranchise.managerPhone,
        managerEmail: (request.managerEmail as string | undefined) ?? demoFranchise.managerEmail,
        bankDetails: {
          ...demoFranchise.bankDetails,
          accountHolderName: (request.bankDetails as { accountHolderName?: string } | undefined)?.accountHolderName ?? demoFranchise.bankDetails.accountHolderName,
          accountNumber: (request.bankDetails as { accountNumber?: string } | undefined)?.accountNumber ?? demoFranchise.bankDetails.accountNumber,
          bankName: (request.bankDetails as { bankName?: string } | undefined)?.bankName ?? demoFranchise.bankDetails.bankName,
          ifscCode: (request.bankDetails as { ifscCode?: string } | undefined)?.ifscCode ?? demoFranchise.bankDetails.ifscCode,
          upiId: (request.bankDetails as { upiId?: string } | undefined)?.upiId ?? demoFranchise.bankDetails.upiId,
        },
        updatedAt: new Date().toISOString(),
      }
      return {
        updateFranchise: {
          message: 'Franchise updated',
          franchise: {
            id: demoFranchise.id,
            name: demoFranchise.name,
            status: demoFranchise.status,
          },
        },
      }
    }
    case 'ListFranchiseParcels':
      return { listFranchiseParcels: demoParcels }
    case 'GetParcelLegs': {
      const orderId = typeof variables.orderId === 'string' ? variables.orderId : ''
      return { getParcelLegs: demoParcelLegs[orderId] ?? [] }
    }
    case 'GetScanHistory': {
      const orderId = typeof variables.orderId === 'string' ? variables.orderId : ''
      const events = MOCK_DASHBOARD.recentScans
        .filter((scan) => scan.orderId === orderId)
        .map((scan) => ({
          id: scan.id,
          orderId: scan.orderId,
          legId: null,
          runId: null,
          scanCode: scan.scanCode,
          statusAfter: 'IN_TRANSIT',
          nodeType: 'HUB',
          nodeId: 'hub_001',
          actorType: scan.actorType,
          actorId: scan.actorId,
          partyType: 'FRANCHISE',
          eventTime: scan.eventTime,
          remarks: null,
          idempotencyKey: `idem_${scan.id}`,
          createdAt: scan.eventTime,
        }))
      return { getScanHistory: events }
    }
    case 'GetProofOfDelivery': {
      const orderId = typeof variables.orderId === 'string' ? variables.orderId : ''
      return {
        getProofOfDelivery: {
          id: `pod_${orderId}`,
          orderId,
          riderId: 'r1',
          type: 'PHOTO',
          signatureUrl: null,
          photoUrl: null,
          otpVerified: true,
          capturedAt: new Date().toISOString(),
        },
      }
    }
    case 'GetOverrideHistory':
      return { getOverrideHistory: [] }
    case 'IngestScan': {
      const request = (variables.request as { orderId?: string; awb?: string; scanCode?: string } | undefined) ?? {}
      upsertRecentScan(request.orderId || 'ORD001', request.awb || 'DKY100001', request.scanCode || 'ORG_HUB_IN')
      return {
        ingestScan: {
          scanEventId: `scan_${Date.now()}`,
          previousShipmentStatus: 'AT_ORIGIN_HUB',
          newShipmentStatus: 'IN_LINEHAUL',
          previousOrderStatus: 'InTransit',
          newOrderStatus: 'InTransit',
          isDuplicate: false,
        },
      }
    }
    case 'WeightCheck': {
      const request = (variables.request as { orderId?: string; declaredWeight?: number; measuredWeight?: number } | undefined) ?? {}
      const declaredWeight = request.declaredWeight ?? 0
      const measuredWeight = request.measuredWeight ?? 0
      return {
        weightCheck: {
          orderId: request.orderId || 'ORD001',
          declaredWeight,
          measuredWeight,
          weightDifference: measuredWeight - declaredWeight,
          needsAdjustment: measuredWeight - declaredWeight > 100,
        },
      }
    }
    case 'InitiateRto':
      return { initiateRto: { orderId: variables.orderId, returnLegCount: 1, message: 'RTO initiated' } }
    case 'GenerateTrackingToken': {
      const awb = typeof variables.awb === 'string' ? variables.awb : 'DKY100001'
      return {
        generateTrackingToken: {
          token: `demo_${Date.now()}`,
          trackingUrl: `https://track.dakiya.com/${awb}`,
        },
      }
    }
    case 'GetUnassignedLegs':
      return { getUnassignedLegs: demoUnassignedLegs }
    case 'GetRiderScores':
      return { getRiderScores: demoRiderScores }
    case 'AssignRiderToLeg': {
      const legId = typeof variables.legId === 'string' ? variables.legId : ''
      demoUnassignedLegs = demoUnassignedLegs.filter((l) => l.legId !== legId)
      return {
        assignRiderToLeg: {
          scanEventId: `asg_${Date.now()}`,
          previousShipmentStatus: 'AT_DESTINATION_HUB',
          newShipmentStatus: 'LAST_MILE_ASSIGNED',
          previousOrderStatus: 'InTransit',
          newOrderStatus: 'OutForDelivery',
          isDuplicate: false,
        },
      }
    }
    case 'SwitchLegParty':
      return {
        switchLegParty: {
          orderId: variables.orderId,
          legId: variables.legId,
          fromParty: 'FRANCHISE',
          toParty: variables.toParty,
          message: 'Party switched',
        },
      }
    case 'ListTransitBags': {
      const status = typeof variables.status === 'string' ? variables.status : null
      return { listTransitBags: status ? demoBags.filter((b) => b.status === status) : demoBags }
    }
    case 'ListHubs':
      return { listHubs: MOCK_HUBS }
    case 'GetBagParcels': {
      const bagId = typeof variables.bagId === 'string' ? variables.bagId : ''
      return { getBagParcels: demoBagParcels[bagId] ?? [] }
    }
    case 'CreateTransitBag': {
      const request = (variables.request as { barcode?: string; originFranchiseId?: string; destinationFranchiseId?: string } | undefined) ?? {}
      const bag = {
        id: `bag_${Date.now()}`,
        barcode: request.barcode || `BAG-${Date.now()}`,
        originFranchiseId: request.originFranchiseId || 'fr_001',
        destinationFranchiseId: request.destinationFranchiseId || 'fr_002',
        status: 'OPEN',
        parcelCount: 0,
        createdAt: new Date().toISOString(),
        sealedAt: null,
        dispatchedAt: null,
        receivedAt: null,
        emptiedAt: null,
      }
      demoBags = [bag, ...demoBags]
      demoBagParcels[bag.id] = []
      return { createTransitBag: bag }
    }
    case 'BagScanIn': {
      const request = (variables.request as { bagId?: string; awbOrOrderId?: string } | undefined) ?? {}
      const bagId = request.bagId || 'bag1'
      const value = request.awbOrOrderId || `DKY${Date.now()}`
      const list = demoBagParcels[bagId] ?? []
      list.push({
        orderId: value.startsWith('ORD') ? value : `ORD-${Date.now()}`,
        awb: value,
        status: 'AT_ORIGIN_HUB',
      })
      demoBagParcels[bagId] = list
      demoBags = demoBags.map((bag) => bag.id === bagId ? { ...bag, parcelCount: list.length } : bag)
      return { bagScanIn: { message: 'Scanned in', parcelCount: list.length } }
    }
    case 'BagScanOut': {
      const request = (variables.request as { bagId?: string; awbOrOrderId?: string } | undefined) ?? {}
      const bagId = request.bagId || 'bag1'
      const value = request.awbOrOrderId || ''
      const next = (demoBagParcels[bagId] ?? []).filter((p) => p.awb !== value && p.orderId !== value)
      demoBagParcels[bagId] = next
      demoBags = demoBags.map((bag) => bag.id === bagId ? { ...bag, parcelCount: next.length } : bag)
      return { bagScanOut: { message: 'Scanned out', remaining: next.length } }
    }
    case 'SealTransitBag': {
      const request = (variables.request as { id?: string } | undefined) ?? {}
      demoBags = demoBags.map((b) => b.id === request.id ? { ...b, status: 'SEALED', sealedAt: new Date().toISOString() } : b)
      const bag = demoBags.find((b) => b.id === request.id)
      return { sealTransitBag: { message: 'Bag sealed', parcelCount: bag?.parcelCount ?? 0 } }
    }
    case 'DispatchTransitBag': {
      const request = (variables.request as { bagId?: string } | undefined) ?? {}
      demoBags = demoBags.map((b) => b.id === request.bagId ? { ...b, status: 'DISPATCHED', dispatchedAt: new Date().toISOString() } : b)
      const bag = demoBags.find((b) => b.id === request.bagId)
      return { dispatchTransitBag: { message: 'Bag dispatched', parcelCount: bag?.parcelCount ?? 0 } }
    }
    case 'ReceiveTransitBag': {
      const request = (variables.request as { id?: string } | undefined) ?? {}
      demoBags = demoBags.map((b) => b.id === request.id ? { ...b, status: 'RECEIVED', receivedAt: new Date().toISOString() } : b)
      const bag = demoBags.find((b) => b.id === request.id)
      return { receiveTransitBag: { message: 'Bag received', parcelCount: bag?.parcelCount ?? 0 } }
    }
    case 'ListRiders':
      return { listRiders: demoRiders }
    case 'GetRiderById': {
      const request = variables.request as { id?: string } | undefined
      const id = request?.id
      return { getRiderById: demoRiders.find((r) => r.id === id) ?? null }
    }
    case 'GetRiderAssignments': {
      const riderId = typeof variables.riderId === 'string' ? variables.riderId : ''
      return { getRiderAssignments: demoAssignmentsByRider[riderId] ?? [] }
    }
    case 'CreateRider': {
      const request = (variables.request as { code?: string; name?: string; phone?: string; email?: string } | undefined) ?? {}
      const rider = {
        id: `r_${Date.now()}`,
        code: request.code || `RDR-${Date.now()}`,
        name: request.name || 'New Rider',
        phone: request.phone || '9999999999',
        email: request.email || null,
      }
      demoRiders = [
        {
          ...rider,
          status: 'AVAILABLE',
          partyType: 'FRANCHISE',
          franchiseId: 'fr_001',
          isActive: true,
          pendingCodDebt: 0,
          maxDailyCodLimit: 1000000,
          performanceScore: 80,
          totalDeliveries: 0,
          successfulDeliveries: 0,
          averageDeliveryMinutes: null,
          customerRating: null,
          firstAttemptSuccessRate: null,
          lastLatitude: null,
          lastLongitude: null,
          lastLocationAt: null,
          activeParcelCount: 0,
          createdAt: new Date().toISOString(),
        },
        ...demoRiders,
      ]
      return { createRider: { message: 'Rider created', rider } }
    }
    case 'GetCodPendingRiders':
      return { getCodPendingRiders: demoCodPending }
    case 'GetPendingCodHandovers': {
      const franchiseId = getFranchiseId(variables)
      return {
        getPendingCodHandovers: demoCodPending.map((entry) => ({
          id: `cod_${entry.riderId}`,
          riderId: entry.riderId,
          franchiseId,
          totalAmount: entry.pendingAmount,
          status: 'PENDING',
          handedOverAt: null,
        })),
      }
    }
    case 'ProcessCodHandover': {
      const riderId = typeof variables.riderId === 'string' ? variables.riderId : ''
      const orderIds = Array.isArray(variables.orderIds) ? variables.orderIds as string[] : []
      const rider = demoCodPending.find((r) => r.riderId === riderId)
      const totalAmount = rider?.orders.filter((o) => orderIds.includes(o.orderId)).reduce((sum, o) => sum + o.codAmount, 0) ?? 0
      if (rider) {
        rider.orders = rider.orders.filter((o) => !orderIds.includes(o.orderId))
        rider.pendingAmount = rider.orders.reduce((sum, o) => sum + o.codAmount, 0)
        rider.orderCount = rider.orders.length
      }
      return {
        processCodHandover: {
          id: `handover_${Date.now()}`,
          riderId,
          franchiseId: variables.franchiseId,
          totalAmount,
          status: 'COMPLETED',
          handedOverAt: new Date().toISOString(),
        },
      }
    }
    case 'GetWalletSummary':
      return { getWalletSummary: demoWalletSummary }
    case 'GetWalletTransactions':
      return { getWalletTransactions: demoWalletTransactions }
    case 'GetCommissionSummary':
      return { getCommissionSummary: demoCommission }
    case 'GetSettlementPayouts':
      return { getSettlementPayouts: demoSettlementPayouts }
    case 'CalculateNetPayout': {
      const franchiseId = typeof variables.franchiseId === 'string' ? variables.franchiseId : 'fr_001'
      return { calculateNetPayout: { franchiseId, ...demoWalletSummary } }
    }
    case 'GetSlaBreaches': {
      const includeResolved = variables.includeResolved === true
      const filtered = includeResolved ? demoSlaBreaches : demoSlaBreaches.filter((b) => !b.resolvedAt)
      return { getSlaBreaches: filtered }
    }
    case 'ResolveSlaBreach': {
      const breachId = typeof variables.breachId === 'string' ? variables.breachId : ''
      const now = new Date().toISOString()
      demoSlaBreaches = demoSlaBreaches.map((b) => (b.id === breachId ? { ...b, resolvedAt: now } : b))
      const updated = demoSlaBreaches.find((b) => b.id === breachId)
      return {
        resolveSlaBreach: {
          id: updated?.id ?? breachId,
          orderId: updated?.orderId ?? '',
          resolvedAt: updated?.resolvedAt ?? now,
        },
      }
    }
    case 'GetFranchiseHolidays': {
      const franchiseId = getFranchiseId(variables)
      return { getFranchiseHolidays: demoHolidays.filter((h) => h.franchiseId === franchiseId) }
    }
    case 'AddFranchiseHoliday': {
      const request = (variables.request as { franchiseId?: string; date?: string; reason?: string } | undefined) ?? {}
      const holiday = {
        id: `h_${Date.now()}`,
        franchiseId: request.franchiseId || 'fr_001',
        date: request.date || new Date().toISOString().slice(0, 10),
        reason: request.reason || 'Holiday',
        createdAt: new Date().toISOString(),
      }
      demoHolidays = [...demoHolidays, holiday]
      return { addFranchiseHoliday: holiday }
    }
    case 'RemoveFranchiseHoliday': {
      const request = variables.request as { id?: string } | undefined
      demoHolidays = demoHolidays.filter((h) => h.id !== request?.id)
      return { removeFranchiseHoliday: true }
    }
    default:
      return null
  }
}
