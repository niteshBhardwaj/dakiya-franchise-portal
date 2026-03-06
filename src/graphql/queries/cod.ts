import { gql } from '@apollo/client'

export const GET_COD_PENDING_RIDERS = gql`
  query GetCodPendingRiders {
    getCodPendingRiders {
      riderId
      riderName
      riderCode
      pendingAmount
      orderCount
      dailyLimit
      orders {
        orderId
        awb
        codAmount
        deliveredAt
      }
    }
  }
`

export const GET_PENDING_COD_HANDOVERS = gql`
  query GetPendingCodHandovers($franchiseId: String!) {
    getPendingCodHandovers(franchiseId: $franchiseId) {
      id
      riderId
      franchiseId
      totalAmount
      status
      handedOverAt
    }
  }
`

export const PROCESS_COD_HANDOVER = gql`
  mutation ProcessCodHandover($riderId: String!, $franchiseId: String!, $orderIds: [String!]!, $verifiedBy: String) {
    processCodHandover(riderId: $riderId, franchiseId: $franchiseId, orderIds: $orderIds, verifiedBy: $verifiedBy) {
      id
      riderId
      franchiseId
      totalAmount
      status
      handedOverAt
    }
  }
`

export interface CodHandover {
  id: string
  riderId: string
  franchiseId: string
  totalAmount: number
  status: string
  handedOverAt: string | null
}

export interface CodRiderPending {
  riderId: string
  riderName: string
  riderCode: string
  pendingAmount: number
  orderCount: number
  dailyLimit: number
  orders: { orderId: string; awb: string; codAmount: number; deliveredAt: string }[]
}

// Mock data (all amounts in paise)
export const MOCK_COD_PENDING: CodRiderPending[] = [
  {
    riderId: 'r2', riderName: 'Suresh Yadav', riderCode: 'RDR-002', pendingAmount: 850000, orderCount: 3, dailyLimit: 1000000,
    orders: [
      { orderId: 'ORD010', awb: 'DKY100010', codAmount: 350000, deliveredAt: '2026-02-27T10:00:00Z' },
      { orderId: 'ORD011', awb: 'DKY100011', codAmount: 250000, deliveredAt: '2026-02-27T11:00:00Z' },
      { orderId: 'ORD012', awb: 'DKY100012', codAmount: 250000, deliveredAt: '2026-02-27T12:00:00Z' },
    ],
  },
  {
    riderId: 'r3', riderName: 'Priya Sharma', riderCode: 'RDR-003', pendingAmount: 520000, orderCount: 2, dailyLimit: 1000000,
    orders: [
      { orderId: 'ORD013', awb: 'DKY100013', codAmount: 270000, deliveredAt: '2026-02-27T09:30:00Z' },
      { orderId: 'ORD014', awb: 'DKY100014', codAmount: 250000, deliveredAt: '2026-02-27T11:30:00Z' },
    ],
  },
  {
    riderId: 'r7', riderName: 'Deepak Verma', riderCode: 'RDR-007', pendingAmount: 1200000, orderCount: 4, dailyLimit: 1000000,
    orders: [
      { orderId: 'ORD015', awb: 'DKY100015', codAmount: 400000, deliveredAt: '2026-02-27T08:00:00Z' },
      { orderId: 'ORD016', awb: 'DKY100016', codAmount: 300000, deliveredAt: '2026-02-27T09:00:00Z' },
      { orderId: 'ORD017', awb: 'DKY100017', codAmount: 250000, deliveredAt: '2026-02-27T10:30:00Z' },
      { orderId: 'ORD018', awb: 'DKY100018', codAmount: 250000, deliveredAt: '2026-02-27T11:00:00Z' },
    ],
  },
]
