import { gql } from '@apollo/client'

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

export const UPDATE_FRANCHISE = gql`
  mutation UpdateFranchise($request: UpdateFranchiseInput!) {
    updateFranchise(request: $request) {
      message
      franchise {
        id
        name
        status
      }
    }
  }
`

export const GET_FRANCHISE_HOLIDAYS = gql`
  query GetFranchiseHolidays($franchiseId: String!) {
    getFranchiseHolidays(franchiseId: $franchiseId) {
      id
      franchiseId
      date
      reason
      createdAt
    }
  }
`

export const ADD_FRANCHISE_HOLIDAY = gql`
  mutation AddFranchiseHoliday($request: AddFranchiseHolidayInput!) {
    addFranchiseHoliday(request: $request) {
      id
      franchiseId
      date
      reason
      createdAt
    }
  }
`

export const REMOVE_FRANCHISE_HOLIDAY = gql`
  mutation RemoveFranchiseHoliday($request: IdInput!) {
    removeFranchiseHoliday(request: $request)
  }
`

export const GENERATE_TRACKING_TOKEN = gql`
  mutation GenerateTrackingToken($orderId: String!, $awb: String!) {
    generateTrackingToken(orderId: $orderId, awb: $awb) {
      token
      trackingUrl
    }
  }
`
