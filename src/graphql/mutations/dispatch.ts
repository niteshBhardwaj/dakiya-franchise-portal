import { gql } from '@apollo/client'

export const ASSIGN_RIDER_TO_LEG = gql`
  mutation AssignRiderToLeg($legId: String!) {
    assignRiderToLeg(legId: $legId) {
      scanEventId
      previousShipmentStatus
      newShipmentStatus
      previousOrderStatus
      newOrderStatus
      isDuplicate
    }
  }
`

export const SWITCH_LEG_PARTY = gql`
  mutation SwitchLegParty($orderId: String!, $legId: String!, $toParty: String!, $reason: String!, $note: String, $triggeredById: String) {
    switchLegParty(orderId: $orderId, legId: $legId, toParty: $toParty, reason: $reason, note: $note, triggeredById: $triggeredById) {
      orderId
      legId
      fromParty
      toParty
      message
    }
  }
`
