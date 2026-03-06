import { gql } from '@apollo/client'

export const GET_DASHBOARD_OVERVIEW = gql`
  query GetDashboardOverview {
    getDashboardOverview {
      capacity {
        assigned
        max
      }
      riders {
        available
        onTrip
        offline
        total
      }
      parcelsAtHub
      activeBags
      pendingCod
      slaBreaches
      walletBalance
      weeklyDeliveries {
        date
        delivered
        failed
      }
      riderPerformance {
        riderId
        name
        score
      }
      capacityTrend {
        hour
        utilization
      }
      recentScans {
        id
        orderId
        awb
        scanCode
        eventTime
        actorType
        actorId
      }
    }
  }
`

// Real API queries used on Dashboard page
export const GET_FRANCHISE_BY_ID = gql`
  query GetFranchiseById($request: IdInput!) {
    getFranchiseById(request: $request) {
      id
      code
      name
      status
      maxDailyCapacity
      alertThresholdPct
      bypassThresholdPct
      managerName
      managerPhone
      managerEmail
      serviceablePickupPincodes
      serviceableDeliveryPincodes
      kycStatus
      securityDeposit
      commissionConfig {
        originPickupPct
        destinationDelivPct
        rtoHandlingFee
      }
      bankDetails {
        accountHolderName
        accountNumber
        bankName
        ifscCode
        upiId
      }
      createdAt
      updatedAt
    }
  }
`

export const GET_CAPACITY_DASHBOARD = gql`
  query GetCapacityDashboard {
    getCapacityDashboard {
      message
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

// Mock data for development (all monetary values in paise)
export const MOCK_DASHBOARD = {
  capacity: { assigned: 320, max: 500 },
  riders: { available: 12, onTrip: 8, offline: 5, total: 25 },
  parcelsAtHub: 47,
  activeBags: 6,
  pendingCod: 12500000,       // 1,25,000 paise = ₹1,250
  slaBreaches: 3,
  walletBalance: 45000000,    // paise = ₹4,500
  weeklyDeliveries: [
    { date: '2026-02-21', delivered: 42, failed: 3 },
    { date: '2026-02-22', delivered: 55, failed: 5 },
    { date: '2026-02-23', delivered: 48, failed: 2 },
    { date: '2026-02-24', delivered: 61, failed: 4 },
    { date: '2026-02-25', delivered: 38, failed: 6 },
    { date: '2026-02-26', delivered: 72, failed: 3 },
    { date: '2026-02-27', delivered: 58, failed: 2 },
  ],
  riderPerformance: [
    { riderId: 'r1', name: 'Amit Kumar', score: 92 },
    { riderId: 'r2', name: 'Suresh Yadav', score: 88 },
    { riderId: 'r3', name: 'Priya Sharma', score: 85 },
    { riderId: 'r4', name: 'Ravi Patel', score: 82 },
    { riderId: 'r5', name: 'Vikram Singh', score: 78 },
  ],
  capacityTrend: Array.from({ length: 24 }, (_, i) => ({
    hour: `${i}:00`,
    utilization: Math.floor(20 + Math.random() * 60),
  })),
  recentScans: [
    { id: '1', orderId: 'ORD001', awb: 'DKY100001', scanCode: 'LM_DELIVERED', eventTime: '2026-02-27T12:30:00Z', actorType: 'RIDER_APP', actorId: 'r1' },
    { id: '2', orderId: 'ORD002', awb: 'DKY100002', scanCode: 'LM_OUT_FOR_DELIVERY', eventTime: '2026-02-27T12:25:00Z', actorType: 'RIDER_APP', actorId: 'r2' },
    { id: '3', orderId: 'ORD003', awb: 'DKY100003', scanCode: 'DEST_HUB_IN', eventTime: '2026-02-27T12:20:00Z', actorType: 'HUB_SCANNER', actorId: 'hub1' },
    { id: '4', orderId: 'ORD004', awb: 'DKY100004', scanCode: 'ORG_HUB_BAGGED', eventTime: '2026-02-27T12:15:00Z', actorType: 'HUB_SCANNER', actorId: 'hub1' },
    { id: '5', orderId: 'ORD005', awb: 'DKY100005', scanCode: 'LM_ATTEMPT_FAILED', eventTime: '2026-02-27T12:10:00Z', actorType: 'RIDER_APP', actorId: 'r3' },
  ],
}
