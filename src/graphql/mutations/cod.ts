import { gql } from '@apollo/client'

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
