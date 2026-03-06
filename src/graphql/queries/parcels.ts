import { gql } from '@apollo/client'

export const LIST_FRANCHISE_PARCELS = gql`
  query ListFranchiseParcels {
    listFranchiseParcels {
      id
      orderId
      awb
      shipmentStatus
      orderStatus
      legType
      riderName
      riderId
      paymentMode
      codAmount
      weight
      chargeWeight
      createdAt
      slaAt
    }
  }
`

// Note: listFranchiseParcels is a recommended-but-not-yet-built API.
// For now, parcel data is accessed through scan history and ShipmentLeg relationships.
// This query is a placeholder that pages will use once the API is available.

export const GET_SCAN_HISTORY = gql`
  query GetScanHistory($orderId: String!) {
    getScanHistory(orderId: $orderId) {
      id
      orderId
      legId
      runId
      scanCode
      statusAfter
      nodeType
      nodeId
      actorType
      actorId
      partyType
      eventTime
      remarks
      idempotencyKey
      createdAt
    }
  }
`

export const GET_PARCEL_LEGS = gql`
  query GetParcelLegs($orderId: String!) {
    getParcelLegs(orderId: $orderId) {
      id
      seq
      type
      mode
      fromNode
      toNode
      party
      rider
      status
    }
  }
`

export const GET_PROOF_OF_DELIVERY = gql`
  query GetProofOfDelivery($orderId: String!) {
    getProofOfDelivery(orderId: $orderId) {
      id
      orderId
      riderId
      type
      signatureUrl
      photoUrl
      otpVerified
      capturedAt
    }
  }
`

export const GET_OVERRIDE_HISTORY = gql`
  query GetOverrideHistory($orderId: String!) {
    getOverrideHistory(orderId: $orderId) {
      id
      orderId
      legId
      fromParty
      toParty
      reason
      triggeredBy
      note
      createdAt
    }
  }
`

export interface ScanEvent {
  id: string
  orderId: string
  legId: string | null
  runId: string | null
  scanCode: string
  statusAfter: string
  nodeType: string | null
  nodeId: string | null
  actorType: string
  actorId: string | null
  partyType: string
  eventTime: string
  remarks: string | null
  idempotencyKey: string
  createdAt: string
}

export interface Parcel {
  id: string
  orderId: string
  awb: string
  shipmentStatus: string
  orderStatus: string
  legType: string
  riderName: string | null
  riderId: string | null
  paymentMode: string
  codAmount: number
  weight: number
  chargeWeight: number
  createdAt: string
  slaAt: string
}

// Mock parcels (codAmount in paise)
export const MOCK_PARCELS: Parcel[] = [
  { id: '1', orderId: 'ORD001', awb: 'DKY100001', shipmentStatus: 'AT_DESTINATION_HUB', orderStatus: 'InTransit', legType: 'LAST_MILE', riderName: null, riderId: null, paymentMode: 'COD', codAmount: 129900, weight: 500, chargeWeight: 500, createdAt: '2026-02-25T10:00:00Z', slaAt: '2026-02-28T18:00:00Z' },
  { id: '2', orderId: 'ORD002', awb: 'DKY100002', shipmentStatus: 'OUT_FOR_DELIVERY', orderStatus: 'OutForDelivery', legType: 'LAST_MILE', riderName: 'Amit Kumar', riderId: 'r1', paymentMode: 'PREPAID', codAmount: 0, weight: 1200, chargeWeight: 1500, createdAt: '2026-02-24T08:00:00Z', slaAt: '2026-02-27T18:00:00Z' },
  { id: '3', orderId: 'ORD003', awb: 'DKY100003', shipmentStatus: 'SHIPMENT_DELIVERED', orderStatus: 'Delivered', legType: 'LAST_MILE', riderName: 'Suresh Yadav', riderId: 'r2', paymentMode: 'COD', codAmount: 249900, weight: 800, chargeWeight: 800, createdAt: '2026-02-23T12:00:00Z', slaAt: '2026-02-26T18:00:00Z' },
  { id: '4', orderId: 'ORD004', awb: 'DKY100004', shipmentStatus: 'PICKED_UP', orderStatus: 'PickedUp', legType: 'FIRST_MILE', riderName: 'Priya Sharma', riderId: 'r3', paymentMode: 'PREPAID', codAmount: 0, weight: 300, chargeWeight: 500, createdAt: '2026-02-27T06:00:00Z', slaAt: '2026-03-01T18:00:00Z' },
  { id: '5', orderId: 'ORD005', awb: 'DKY100005', shipmentStatus: 'DELIVERY_FAILED', orderStatus: 'OutForDelivery', legType: 'LAST_MILE', riderName: 'Vikram Singh', riderId: 'r5', paymentMode: 'COD', codAmount: 89900, weight: 200, chargeWeight: 200, createdAt: '2026-02-22T14:00:00Z', slaAt: '2026-02-25T18:00:00Z' },
  { id: '6', orderId: 'ORD006', awb: 'DKY100006', shipmentStatus: 'IN_LINEHAUL', orderStatus: 'InTransit', legType: 'LAST_MILE', riderName: null, riderId: null, paymentMode: 'PREPAID', codAmount: 0, weight: 1500, chargeWeight: 2000, createdAt: '2026-02-26T09:00:00Z', slaAt: '2026-02-28T18:00:00Z' },
  { id: '7', orderId: 'ORD007', awb: 'DKY100007', shipmentStatus: 'AT_ORIGIN_HUB', orderStatus: 'InTransit', legType: 'FIRST_MILE', riderName: null, riderId: null, paymentMode: 'COD', codAmount: 359900, weight: 2000, chargeWeight: 2500, createdAt: '2026-02-27T07:00:00Z', slaAt: '2026-03-02T18:00:00Z' },
  { id: '8', orderId: 'ORD008', awb: 'DKY100008', shipmentStatus: 'RTO_IN_PROGRESS', orderStatus: 'RTO', legType: 'LAST_MILE', riderName: 'Ravi Patel', riderId: 'r4', paymentMode: 'PREPAID', codAmount: 0, weight: 450, chargeWeight: 500, createdAt: '2026-02-21T11:00:00Z', slaAt: '2026-02-24T18:00:00Z' },
]
