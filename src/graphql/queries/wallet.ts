import { gql } from '@apollo/client'

export const GET_WALLET_SUMMARY = gql`
  query GetWalletSummary {
    getWalletSummary {
      balance
      securityDeposit
      pendingCodLiability
      netPayout
    }
  }
`

export const GET_WALLET_TRANSACTIONS = gql`
  query GetWalletTransactions {
    getWalletTransactions {
      id
      date
      type
      amount
      balanceAfter
      description
      referenceId
      referenceType
      reasonCode
      createdAt
    }
  }
`

export const GET_COMMISSION_SUMMARY = gql`
  query GetCommissionSummary {
    getCommissionSummary {
      month
      pickupCommission
      deliveryCommission
      rtoHandlingFee
      total
    }
  }
`

export const GET_SETTLEMENT_PAYOUTS = gql`
  query GetSettlementPayouts {
    getSettlementPayouts {
      id
      date
      amount
      status
      reference
      method
    }
  }
`

export const CALCULATE_NET_PAYOUT = gql`
  query CalculateNetPayout($franchiseId: String!) {
    calculateNetPayout(franchiseId: $franchiseId) {
      franchiseId
      walletBalance
      securityDeposit
      pendingCodLiability
      netPayout
    }
  }
`

export const PROCESS_ORDER_SETTLEMENT = gql`
  mutation ProcessOrderSettlement($orderId: String!) {
    processOrderSettlement(orderId: $orderId) {
      message
    }
  }
`

// Note: getWalletTransactions API is not yet built per Appendix A.
// Using mock data until the API is available.

export interface WalletTransaction {
  id: string
  date: string
  type: 'FRANCHISE_CREDIT' | 'FRANCHISE_DEBIT' | 'FRANCHISE_CREDIT_WITHHELD'
  amount: number
  balanceAfter: number
  description: string
  referenceId: string | null
  referenceType: string | null
  reasonCode: string | null
  createdAt: string
}

export interface WalletSummary {
  balance: number
  securityDeposit: number
  pendingCodLiability: number
  netPayout: number
}

export interface CommissionSummary {
  month: string
  pickupCommission: number
  deliveryCommission: number
  rtoHandlingFee: number
  total: number
}

export interface SettlementPayout {
  id: string
  date: string
  amount: number
  status: string
  reference: string
  method: string
}

// All amounts in paise
export const MOCK_WALLET = {
  balance: 45000000,
  securityDeposit: 5000000,
  pendingCodLiability: 2500000,
  netPayout: 37500000,
}

export const MOCK_TRANSACTIONS: WalletTransaction[] = [
  { id: 't1', date: '2026-02-27T12:00:00Z', type: 'FRANCHISE_CREDIT', amount: 1500000, balanceAfter: 45000000, description: 'Delivery commission - 30 parcels', referenceId: 'COM-20260227-001', referenceType: 'order', reasonCode: 'DELIVERY_COMMISSION', createdAt: '2026-02-27T12:00:00Z' },
  { id: 't2', date: '2026-02-27T10:00:00Z', type: 'FRANCHISE_DEBIT', amount: 850000, balanceAfter: 43500000, description: 'COD handover - Suresh Yadav', referenceId: 'COD-20260227-001', referenceType: 'cod_handover', reasonCode: 'COD_HANDOVER', createdAt: '2026-02-27T10:00:00Z' },
  { id: 't3', date: '2026-02-26T18:00:00Z', type: 'FRANCHISE_CREDIT', amount: 1200000, balanceAfter: 44350000, description: 'Pickup commission - 25 parcels', referenceId: 'COM-20260226-001', referenceType: 'order', reasonCode: 'PICKUP_COMMISSION', createdAt: '2026-02-26T18:00:00Z' },
  { id: 't4', date: '2026-02-26T14:00:00Z', type: 'FRANCHISE_CREDIT_WITHHELD', amount: 500000, balanceAfter: 43150000, description: 'SLA penalty - 2 breaches', referenceId: 'PEN-20260226-001', referenceType: 'sla_breach', reasonCode: 'SLA_PENALTY', createdAt: '2026-02-26T14:00:00Z' },
  { id: 't5', date: '2026-02-25T16:00:00Z', type: 'FRANCHISE_CREDIT', amount: 2200000, balanceAfter: 43650000, description: 'Weekly payout', referenceId: 'PAY-20260225-001', referenceType: 'payout', reasonCode: 'PAYOUT', createdAt: '2026-02-25T16:00:00Z' },
  { id: 't6', date: '2026-02-25T10:00:00Z', type: 'FRANCHISE_DEBIT', amount: 1200000, balanceAfter: 41450000, description: 'COD handover - Deepak Verma', referenceId: 'COD-20260225-001', referenceType: 'cod_handover', reasonCode: 'COD_HANDOVER', createdAt: '2026-02-25T10:00:00Z' },
  { id: 't7', date: '2026-02-24T15:00:00Z', type: 'FRANCHISE_CREDIT', amount: 1800000, balanceAfter: 42650000, description: 'Delivery commission - 36 parcels', referenceId: 'COM-20260224-001', referenceType: 'order', reasonCode: 'DELIVERY_COMMISSION', createdAt: '2026-02-24T15:00:00Z' },
]

// Commission amounts in paise
export const MOCK_COMMISSION = {
  month: 'February 2026',
  pickupCommission: 4500000,
  deliveryCommission: 7800000,
  rtoHandlingFee: 500000,
  total: 12800000,
}

export const MOCK_SETTLEMENT_PAYOUTS: SettlementPayout[] = [
  { id: 'p1', date: '2026-02-25', amount: 2200000, status: 'COMPLETED', reference: 'PAY-20260225-001', method: 'NEFT' },
  { id: 'p2', date: '2026-02-18', amount: 2800000, status: 'COMPLETED', reference: 'PAY-20260218-001', method: 'NEFT' },
  { id: 'p3', date: '2026-02-11', amount: 1900000, status: 'COMPLETED', reference: 'PAY-20260211-001', method: 'NEFT' },
  { id: 'p4', date: '2026-02-04', amount: 3100000, status: 'COMPLETED', reference: 'PAY-20260204-001', method: 'NEFT' },
]
