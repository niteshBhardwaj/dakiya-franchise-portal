import { gql } from '@apollo/client'

export const LIST_RIDERS = gql`
  query ListRiders($request: DakiyaRiderAdvanceFilterInput) {
    listRiders(request: $request) {
      id
      code
      name
      phone
      email
      photoUrl
      status
      partyType
      franchiseId
      vehicleId
      isActive
      pendingCodDebt
      maxDailyCodLimit
      performanceScore
      totalDeliveries
      successfulDeliveries
      averageDeliveryMinutes
      customerRating
      firstAttemptSuccessRate
      lastLatitude
      lastLongitude
      lastLocationAt
      activeParcelCount
      createdAt
      updatedAt
    }
  }
`

export const GET_RIDER_BY_ID = gql`
  query GetRiderById($request: IdInput!) {
    getRiderById(request: $request) {
      id
      code
      name
      phone
      email
      photoUrl
      status
      partyType
      franchiseId
      vehicleId
      isActive
      pendingCodDebt
      maxDailyCodLimit
      performanceScore
      totalDeliveries
      successfulDeliveries
      averageDeliveryMinutes
      customerRating
      firstAttemptSuccessRate
      lastLatitude
      lastLongitude
      lastLocationAt
      activeParcelCount
      createdAt
      updatedAt
    }
  }
`

export const GET_RIDER_ASSIGNMENTS = gql`
  query GetRiderAssignments($riderId: String!) {
    getRiderAssignments(riderId: $riderId) {
      legId
      orderId
      seq
      type
      mode
      status
      scheduledAt
    }
  }
`

export interface Rider {
  id: string
  code: string
  name: string
  phone: string
  email: string | null
  status: string
  partyType: string
  franchiseId: string | null
  isActive: boolean
  pendingCodDebt: number
  maxDailyCodLimit: number
  performanceScore: number
  totalDeliveries: number
  successfulDeliveries: number
  averageDeliveryMinutes: number | null
  customerRating: number | null
  firstAttemptSuccessRate: number | null
  lastLatitude: number | null
  lastLongitude: number | null
  lastLocationAt: string | null
  activeParcelCount: number
  createdAt: string
}

export interface RiderAssignment {
  legId: string
  orderId: string
  seq: number
  type: string
  mode: string
  status: string
  scheduledAt: string | null
}

// Mock riders (pendingCodDebt and maxDailyCodLimit in paise)
export const MOCK_RIDERS: Rider[] = [
  { id: 'r1', code: 'RDR-001', name: 'Amit Kumar', phone: '9876543210', email: 'amit@rider.dakiya.com', status: 'AVAILABLE', partyType: 'FRANCHISE', franchiseId: 'fr_001', isActive: true, pendingCodDebt: 250000, maxDailyCodLimit: 1000000, performanceScore: 92, totalDeliveries: 1240, successfulDeliveries: 1180, averageDeliveryMinutes: 28, customerRating: 4.8, firstAttemptSuccessRate: 95.2, lastLatitude: 28.7041, lastLongitude: 77.1025, lastLocationAt: '2026-02-27T12:25:00Z', activeParcelCount: 0, createdAt: '2025-06-15T10:00:00Z' },
  { id: 'r2', code: 'RDR-002', name: 'Suresh Yadav', phone: '9876543211', email: null, status: 'ON_TRIP', partyType: 'FRANCHISE', franchiseId: 'fr_001', isActive: true, pendingCodDebt: 850000, maxDailyCodLimit: 1000000, performanceScore: 88, totalDeliveries: 980, successfulDeliveries: 900, averageDeliveryMinutes: 32, customerRating: 4.5, firstAttemptSuccessRate: 91.8, lastLatitude: 28.6892, lastLongitude: 77.0945, lastLocationAt: '2026-02-27T12:28:00Z', activeParcelCount: 4, createdAt: '2025-07-01T10:00:00Z' },
  { id: 'r3', code: 'RDR-003', name: 'Priya Sharma', phone: '9876543212', email: null, status: 'ON_TRIP', partyType: 'FRANCHISE', franchiseId: 'fr_001', isActive: true, pendingCodDebt: 520000, maxDailyCodLimit: 1000000, performanceScore: 85, totalDeliveries: 750, successfulDeliveries: 680, averageDeliveryMinutes: 30, customerRating: 4.7, firstAttemptSuccessRate: 90.7, lastLatitude: 28.7120, lastLongitude: 77.1200, lastLocationAt: '2026-02-27T12:30:00Z', activeParcelCount: 3, createdAt: '2025-08-10T10:00:00Z' },
  { id: 'r4', code: 'RDR-004', name: 'Ravi Patel', phone: '9876543213', email: null, status: 'AVAILABLE', partyType: 'FRANCHISE', franchiseId: 'fr_001', isActive: true, pendingCodDebt: 120000, maxDailyCodLimit: 1000000, performanceScore: 82, totalDeliveries: 620, successfulDeliveries: 550, averageDeliveryMinutes: 35, customerRating: 4.3, firstAttemptSuccessRate: 88.7, lastLatitude: 28.6950, lastLongitude: 77.0880, lastLocationAt: '2026-02-27T12:20:00Z', activeParcelCount: 0, createdAt: '2025-09-01T10:00:00Z' },
  { id: 'r5', code: 'RDR-005', name: 'Vikram Singh', phone: '9876543214', email: null, status: 'OFFLINE', partyType: 'FRANCHISE', franchiseId: 'fr_001', isActive: true, pendingCodDebt: 0, maxDailyCodLimit: 1000000, performanceScore: 78, totalDeliveries: 430, successfulDeliveries: 370, averageDeliveryMinutes: 38, customerRating: 4.1, firstAttemptSuccessRate: 86.0, lastLatitude: null, lastLongitude: null, lastLocationAt: '2026-02-27T08:00:00Z', activeParcelCount: 0, createdAt: '2025-10-15T10:00:00Z' },
  { id: 'r6', code: 'RDR-006', name: 'Neha Gupta', phone: '9876543215', email: null, status: 'AVAILABLE', partyType: 'FRANCHISE', franchiseId: 'fr_001', isActive: true, pendingCodDebt: 0, maxDailyCodLimit: 1000000, performanceScore: 90, totalDeliveries: 890, successfulDeliveries: 840, averageDeliveryMinutes: 26, customerRating: 4.9, firstAttemptSuccessRate: 94.4, lastLatitude: 28.7080, lastLongitude: 77.1150, lastLocationAt: '2026-02-27T12:29:00Z', activeParcelCount: 0, createdAt: '2025-07-20T10:00:00Z' },
  { id: 'r7', code: 'RDR-007', name: 'Deepak Verma', phone: '9876543216', email: null, status: 'ON_TRIP', partyType: 'FRANCHISE', franchiseId: 'fr_001', isActive: true, pendingCodDebt: 1200000, maxDailyCodLimit: 1000000, performanceScore: 75, totalDeliveries: 510, successfulDeliveries: 420, averageDeliveryMinutes: 40, customerRating: 4.0, firstAttemptSuccessRate: 82.4, lastLatitude: 28.6800, lastLongitude: 77.0700, lastLocationAt: '2026-02-27T12:27:00Z', activeParcelCount: 6, createdAt: '2025-11-01T10:00:00Z' },
  { id: 'r8', code: 'RDR-008', name: 'Anita Das', phone: '9876543217', email: null, status: 'BLOCKED', partyType: 'FRANCHISE', franchiseId: 'fr_001', isActive: false, pendingCodDebt: 2500000, maxDailyCodLimit: 1000000, performanceScore: 60, totalDeliveries: 290, successfulDeliveries: 210, averageDeliveryMinutes: 45, customerRating: 3.5, firstAttemptSuccessRate: 72.4, lastLatitude: null, lastLongitude: null, lastLocationAt: '2026-02-26T18:00:00Z', activeParcelCount: 0, createdAt: '2025-12-01T10:00:00Z' },
]
