// --- ShipmentStatus (19 values from API) ---
export const SHIPMENT_STATUS_COLORS: Record<string, string> = {
  BOOKED: 'bg-gray-100 text-gray-700',
  PICKUP_ASSIGNED: 'bg-blue-100 text-blue-700',
  PICKUP_IN_PROGRESS: 'bg-indigo-100 text-indigo-700',
  PICKED_UP: 'bg-violet-100 text-violet-700',
  AT_ORIGIN_HUB: 'bg-purple-100 text-purple-700',
  LINEHAUL_ASSIGNED: 'bg-sky-100 text-sky-700',
  IN_LINEHAUL: 'bg-sky-100 text-sky-700',
  AT_TRANSIT_HUB: 'bg-cyan-100 text-cyan-700',
  AT_DESTINATION_HUB: 'bg-cyan-100 text-cyan-700',
  LAST_MILE_ASSIGNED: 'bg-amber-100 text-amber-700',
  OUT_FOR_DELIVERY: 'bg-amber-100 text-amber-700',
  SHIPMENT_DELIVERED: 'bg-green-100 text-green-700',
  DELIVERY_FAILED: 'bg-red-100 text-red-700',
  NDR_OPEN: 'bg-red-100 text-red-700',
  RTO_IN_PROGRESS: 'bg-orange-100 text-orange-700',
  RTO_SHIPMENT_DELIVERED: 'bg-emerald-100 text-emerald-700',
  SHIPMENT_CANCELLED: 'bg-gray-100 text-gray-500',
  SHIPMENT_LOST: 'bg-red-100 text-red-800',
  SHIPMENT_DAMAGED: 'bg-red-100 text-red-800',
}

// --- DakiyaRiderStatus ---
export const RIDER_STATUS_COLORS: Record<string, string> = {
  AVAILABLE: 'bg-green-100 text-green-700',
  ON_TRIP: 'bg-blue-100 text-blue-700',
  OFFLINE: 'bg-gray-100 text-gray-500',
  BLOCKED: 'bg-red-100 text-red-700',
}

// --- Transit Bag Status ---
export const BAG_STATUS_COLORS: Record<string, string> = {
  OPEN: 'bg-blue-100 text-blue-700',
  SEALED: 'bg-yellow-100 text-yellow-700',
  DISPATCHED: 'bg-indigo-100 text-indigo-700',
  RECEIVED: 'bg-green-100 text-green-700',
  EMPTY: 'bg-gray-100 text-gray-500',
}

// --- FranchiseTransaction types ---
export const TRANSACTION_TYPE_COLORS: Record<string, string> = {
  FRANCHISE_CREDIT: 'bg-green-100 text-green-700',
  FRANCHISE_DEBIT: 'bg-red-100 text-red-700',
  FRANCHISE_CREDIT_WITHHELD: 'bg-yellow-100 text-yellow-700',
}

// --- Scan Code → User-Facing OrderStatus mapping ---
export const SCAN_TO_ORDER_STATUS: Record<string, string> = {
  BKG_CREATED: 'Created',
  FM_ASSIGNED: 'Manifested',
  FM_RIDER_ARRIVED: 'Manifested',
  FM_PICKED_UP: 'PickedUp',
  ORG_HUB_IN: 'InTransit',
  ORG_HUB_BAGGED: 'InTransit',
  LH_ASSIGNED: 'InTransit',
  LH_DEPARTED: 'InTransit',
  TRANSIT_HUB_IN: 'InTransit',
  TRANSIT_HUB_OUT: 'InTransit',
  DEST_HUB_IN: 'InTransit',
  LM_ASSIGNED: 'InTransit',
  LM_OUT_FOR_DELIVERY: 'OutForDelivery',
  LM_ATTEMPT_FAILED: 'OutForDelivery',
  NDR_OPENED: 'OutForDelivery',
  LM_DELIVERED: 'Delivered',
  NDR_RESCHEDULED: 'OutForDelivery',
  RTO_INITIATED: 'RTO',
  RTO_DELIVERED: 'Returned',
  EXCEPTION_LOST: 'Lost',
  EXCEPTION_DAMAGED: 'Lost',
  SCAN_CANCELLED: 'Cancelled',
  OVERRIDE_PARTY_SWITCH: 'InTransit',
}

// --- LegType ---
export const LEG_TYPES = ['FIRST_MILE', 'LINE_HAUL', 'LAST_MILE', 'RETURN'] as const

// --- LegStatus ---
export const LEG_STATUSES = ['PLANNED', 'ASSIGNED', 'IN_PROGRESS', 'COMPLETED', 'FAILED', 'SKIPPED', 'CANCELLED'] as const

export const PAYMENT_MODES = ['PREPAID', 'COD'] as const

// --- DakiyaScanCode (23 codes from API) ---
export const SCAN_CODES = [
  'BKG_CREATED',
  'FM_ASSIGNED',
  'FM_RIDER_ARRIVED',
  'FM_PICKED_UP',
  'ORG_HUB_IN',
  'ORG_HUB_BAGGED',
  'LH_ASSIGNED',
  'LH_DEPARTED',
  'TRANSIT_HUB_IN',
  'TRANSIT_HUB_OUT',
  'DEST_HUB_IN',
  'LM_ASSIGNED',
  'LM_OUT_FOR_DELIVERY',
  'LM_DELIVERED',
  'LM_ATTEMPT_FAILED',
  'NDR_OPENED',
  'NDR_RESCHEDULED',
  'RTO_INITIATED',
  'RTO_DELIVERED',
  'OVERRIDE_PARTY_SWITCH',
  'EXCEPTION_LOST',
  'EXCEPTION_DAMAGED',
  'SCAN_CANCELLED',
] as const

// --- OverrideReason ---
export const OVERRIDE_REASONS = [
  'HIGH_LOAD',
  'SLA_RISK',
  'CAPACITY_SHORTAGE',
  'MANUAL_OVERRIDE',
  'WEATHER',
  'NO_SHOW',
  'OVERRIDE_OTHER',
] as const

// --- ActorType ---
export const ACTOR_TYPES = ['SYSTEM', 'OPS_USER', 'FRANCHISE_USER', 'RIDER_APP', 'HUB_SCANNER', 'DRIVER_APP'] as const

// --- PartyType ---
export const PARTY_TYPES = ['COMPANY', 'FRANCHISE'] as const

// --- HubType ---
export const HUB_TYPES = ['FRANCHISE_HUB', 'COMPANY_HUB', 'TRANSIT_HUB', 'AIRPORT_GATEWAY'] as const

// --- TransportMode ---
export const TRANSPORT_MODES = ['BIKE', 'VAN', 'TRUCK', 'AIR'] as const

// --- FranchiseStatus ---
export const FRANCHISE_STATUSES = ['ACTIVE', 'INACTIVE', 'SUSPENDED'] as const

// --- Polling intervals ---
export const POLLING_INTERVALS = {
  DASHBOARD: 30000,
  PARCEL_LIST: 15000,
  DISPATCH: 10000,
  BAG_SCAN: 5000,
  NET_PAYOUT: 60000,
} as const

export const API_URL = import.meta.env.VITE_API_URL || 'https://api.dakiya.net'
export const GRAPHQL_ENDPOINT = import.meta.env.VITE_GRAPHQL_ENDPOINT || '/graphql'
