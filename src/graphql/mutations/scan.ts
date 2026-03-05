import { gql } from '@apollo/client'

export const INGEST_SCAN = gql`
  mutation IngestScan($request: IngestScanInput!) {
    ingestScan(request: $request) {
      scanEventId
      previousShipmentStatus
      newShipmentStatus
      previousOrderStatus
      newOrderStatus
      isDuplicate
    }
  }
`

export const WEIGHT_CHECK = gql`
  mutation WeightCheck($request: WeightCheckInput!) {
    weightCheck(request: $request) {
      orderId
      declaredWeight
      measuredWeight
      weightDifference
      needsAdjustment
    }
  }
`
