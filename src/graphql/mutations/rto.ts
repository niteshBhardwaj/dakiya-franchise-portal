import { gql } from '@apollo/client'

export const INITIATE_RTO = gql`
  mutation InitiateRto($orderId: String!, $reason: String!, $triggeredBy: String) {
    initiateRto(orderId: $orderId, reason: $reason, triggeredBy: $triggeredBy) {
      orderId
      returnLegCount
      message
    }
  }
`

export const COMPLETE_RTO_DELIVERY = gql`
  mutation CompleteRtoDelivery($orderId: String!, $riderId: String!) {
    completeRtoDelivery(orderId: $orderId, riderId: $riderId) {
      message
    }
  }
`
