import { gql } from '@apollo/client'

export const GET_UNASSIGNED_LEGS = gql`
  query GetUnassignedLegs {
    getUnassignedLegs {
      legId
      orderId
      awb
      legType
      fromNode
      toNode
      plannedParty
      slaDeadline
      createdAt
    }
  }
`

export const GET_RIDER_SCORES = gql`
  query GetRiderScores($legId: String!) {
    getRiderScores(legId: $legId) {
      riderId
      name
      distanceScore
      loadScore
      performanceScore
      totalScore
      currentLoad
    }
  }
`

export interface UnassignedLeg {
  legId: string
  orderId: string
  awb: string
  legType: string
  fromNode: string
  toNode: string
  plannedParty: string
  slaDeadline: string
  createdAt: string
}

export interface RiderScore {
  riderId: string
  name: string
  distanceScore: number
  loadScore: number
  performanceScore: number
  totalScore: number
  currentLoad: number
}

export const MOCK_UNASSIGNED_LEGS: UnassignedLeg[] = [
  { legId: 'leg1', orderId: 'ORD001', awb: 'DKY100001', legType: 'LAST_MILE', fromNode: 'Delhi North SC', toNode: 'Customer - Rohini', plannedParty: 'FRANCHISE', slaDeadline: '2026-02-27T18:00:00Z', createdAt: '2026-02-27T06:00:00Z' },
  { legId: 'leg2', orderId: 'ORD006', awb: 'DKY100006', legType: 'LAST_MILE', fromNode: 'Delhi North SC', toNode: 'Customer - Pitampura', plannedParty: 'FRANCHISE', slaDeadline: '2026-02-27T16:00:00Z', createdAt: '2026-02-27T07:00:00Z' },
  { legId: 'leg3', orderId: 'ORD007', awb: 'DKY100007', legType: 'FIRST_MILE', fromNode: 'Seller - Karol Bagh', toNode: 'Delhi North SC', plannedParty: 'FRANCHISE', slaDeadline: '2026-02-27T14:00:00Z', createdAt: '2026-02-27T05:00:00Z' },
  { legId: 'leg4', orderId: 'ORD009', awb: 'DKY100009', legType: 'LAST_MILE', fromNode: 'Delhi North SC', toNode: 'Customer - Model Town', plannedParty: 'FRANCHISE', slaDeadline: '2026-02-28T18:00:00Z', createdAt: '2026-02-27T08:00:00Z' },
]

export const MOCK_RIDER_SCORES: RiderScore[] = [
  { riderId: 'r1', name: 'Amit Kumar', distanceScore: 90, loadScore: 95, performanceScore: 92, totalScore: 92, currentLoad: 0 },
  { riderId: 'r4', name: 'Ravi Patel', distanceScore: 85, loadScore: 90, performanceScore: 82, totalScore: 86, currentLoad: 0 },
  { riderId: 'r6', name: 'Neha Gupta', distanceScore: 80, loadScore: 88, performanceScore: 90, totalScore: 86, currentLoad: 0 },
]
