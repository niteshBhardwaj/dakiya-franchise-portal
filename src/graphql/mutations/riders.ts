import { gql } from '@apollo/client'

export const CREATE_RIDER = gql`
  mutation CreateRider($request: CreateDakiyaRiderInput!) {
    createRider(request: $request) {
      message
      rider {
        id
        code
        name
        phone
      }
    }
  }
`

export const UPDATE_RIDER = gql`
  mutation UpdateRider($request: UpdateDakiyaRiderInput!) {
    updateRider(request: $request) {
      message
      rider {
        id
        name
        status
        isActive
      }
    }
  }
`

export const DELETE_RIDER = gql`
  mutation DeleteRider($request: IdInput!) {
    deleteRider(request: $request)
  }
`

export const UPDATE_RIDER_STATUS = gql`
  mutation UpdateRiderStatus($request: RiderStatusUpdateInput!) {
    updateRiderStatus(request: $request) {
      message
      rider {
        id
        status
      }
    }
  }
`
