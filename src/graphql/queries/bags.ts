import { gql } from '@apollo/client'

export const LIST_TRANSIT_BAGS = gql`
  query ListTransitBags($status: String) {
    listTransitBags(status: $status) {
      id
      barcode
      originFranchiseId
      destinationFranchiseId
      status
      parcelCount
      sealedAt
      dispatchedAt
      receivedAt
      emptiedAt
      createdAt
    }
  }
`

export const LIST_HUBS = gql`
  query ListHubs($request: HubAdvanceFilterInput) {
    listHubs(request: $request) {
      id
      code
      name
      type
      partyType
      franchiseId
      city
      state
      pincode
      geo { lat lng }
      supportedModes
      isActive
      createdAt
    }
  }
`

export const GET_BAG_PARCELS = gql`
  query GetBagParcels($bagId: String!) {
    getBagParcels(bagId: $bagId) {
      orderId
      awb
      status
    }
  }
`

export interface TransitBag {
  id: string
  barcode: string
  originFranchiseId: string
  destinationFranchiseId: string
  status: string
  parcelCount: number
  createdAt: string
  sealedAt: string | null
  dispatchedAt: string | null
  receivedAt: string | null
  emptiedAt: string | null
}

export interface Hub {
  id: string
  code: string
  name: string
  type: string
  partyType: string
  franchiseId: string | null
  city: string
  state: string
  pincode: string
  isActive: boolean
}

export const MOCK_BAGS: TransitBag[] = [
  { id: 'bag1', barcode: 'BAG-DEL-MUM-001', originFranchiseId: 'fr_001', destinationFranchiseId: 'fr_002', status: 'OPEN', parcelCount: 3, createdAt: '2026-02-27T08:00:00Z', sealedAt: null, dispatchedAt: null, receivedAt: null, emptiedAt: null },
  { id: 'bag2', barcode: 'BAG-DEL-BLR-002', originFranchiseId: 'fr_001', destinationFranchiseId: 'fr_003', status: 'SEALED', parcelCount: 8, createdAt: '2026-02-26T14:00:00Z', sealedAt: '2026-02-26T16:00:00Z', dispatchedAt: null, receivedAt: null, emptiedAt: null },
  { id: 'bag3', barcode: 'BAG-DEL-CHN-003', originFranchiseId: 'fr_001', destinationFranchiseId: 'fr_004', status: 'DISPATCHED', parcelCount: 12, createdAt: '2026-02-25T10:00:00Z', sealedAt: '2026-02-25T12:00:00Z', dispatchedAt: '2026-02-25T14:00:00Z', receivedAt: null, emptiedAt: null },
  { id: 'bag4', barcode: 'BAG-MUM-DEL-004', originFranchiseId: 'fr_002', destinationFranchiseId: 'fr_001', status: 'RECEIVED', parcelCount: 6, createdAt: '2026-02-24T09:00:00Z', sealedAt: '2026-02-24T11:00:00Z', dispatchedAt: '2026-02-24T13:00:00Z', receivedAt: '2026-02-26T10:00:00Z', emptiedAt: null },
  { id: 'bag5', barcode: 'BAG-DEL-HYD-005', originFranchiseId: 'fr_001', destinationFranchiseId: 'fr_005', status: 'EMPTY', parcelCount: 0, createdAt: '2026-02-23T08:00:00Z', sealedAt: '2026-02-23T10:00:00Z', dispatchedAt: '2026-02-23T12:00:00Z', receivedAt: '2026-02-25T09:00:00Z', emptiedAt: '2026-02-25T11:00:00Z' },
]

export const MOCK_HUBS: Hub[] = [
  { id: 'hub1', name: 'Delhi North SC', code: 'DEL-N', type: 'FRANCHISE_HUB', partyType: 'FRANCHISE', franchiseId: 'fr_001', city: 'New Delhi', state: 'Delhi', pincode: '110001', isActive: true },
  { id: 'hub2', name: 'Mumbai Central SC', code: 'MUM-C', type: 'FRANCHISE_HUB', partyType: 'FRANCHISE', franchiseId: 'fr_002', city: 'Mumbai', state: 'Maharashtra', pincode: '400001', isActive: true },
  { id: 'hub3', name: 'Bangalore East SC', code: 'BLR-E', type: 'FRANCHISE_HUB', partyType: 'FRANCHISE', franchiseId: 'fr_003', city: 'Bangalore', state: 'Karnataka', pincode: '560001', isActive: true },
  { id: 'hub4', name: 'Chennai South SC', code: 'CHN-S', type: 'COMPANY_HUB', partyType: 'COMPANY', franchiseId: null, city: 'Chennai', state: 'Tamil Nadu', pincode: '600001', isActive: true },
  { id: 'hub5', name: 'Hyderabad SC', code: 'HYD', type: 'TRANSIT_HUB', partyType: 'COMPANY', franchiseId: null, city: 'Hyderabad', state: 'Telangana', pincode: '500001', isActive: true },
  { id: 'hub6', name: 'Kolkata SC', code: 'KOL', type: 'FRANCHISE_HUB', partyType: 'FRANCHISE', franchiseId: 'fr_006', city: 'Kolkata', state: 'West Bengal', pincode: '700001', isActive: true },
]
