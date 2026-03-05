import { gql } from '@apollo/client'

export const GET_SLA_BREACHES = gql`
  query GetSlaBreaches($franchiseId: String, $includeResolved: Boolean) {
    getSlaBreaches(franchiseId: $franchiseId, includeResolved: $includeResolved) {
      id
      orderId
      breachType
      serviceLevel
      expectedBy
      detectedAt
      resolvedAt
    }
  }
`

export const RESOLVE_SLA_BREACH = gql`
  mutation ResolveSlaBreach($breachId: String!) {
    resolveSlaBreach(breachId: $breachId) {
      id
      orderId
      resolvedAt
    }
  }
`

export interface SlaBreach {
  id: string
  orderId: string
  breachType: string
  serviceLevel: string
  expectedBy: string
  detectedAt: string
  resolvedAt: string | null
}

export const MOCK_SLA_BREACHES: SlaBreach[] = [
  { id: 'sla1', orderId: 'ORD005', breachType: 'DELIVERY_SLA', serviceLevel: 'STANDARD', expectedBy: '2026-02-25T18:00:00Z', detectedAt: '2026-02-25T18:30:00Z', resolvedAt: null },
  { id: 'sla2', orderId: 'ORD008', breachType: 'PICKUP_SLA', serviceLevel: 'EXPRESS', expectedBy: '2026-02-24T14:00:00Z', detectedAt: '2026-02-24T14:15:00Z', resolvedAt: null },
  { id: 'sla3', orderId: 'ORD019', breachType: 'DELIVERY_SLA', serviceLevel: 'STANDARD', expectedBy: '2026-02-26T18:00:00Z', detectedAt: '2026-02-26T18:45:00Z', resolvedAt: '2026-02-27T10:00:00Z' },
]
